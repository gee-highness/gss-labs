//! "Share with my class": a teacher's computer hands its signed lessons to learners on the same network.
//! Only the files of live updates are served, under a short code. The learner checks the signature as for any
//! download, so the network does not have to be trusted.
use lab_update::{verify_file, Store};
use std::collections::{HashMap, HashSet};
use std::io::{Read, Write};
use std::net::{IpAddr, SocketAddr, TcpListener, TcpStream, UdpSocket};
use std::sync::atomic::{AtomicBool, AtomicU32, Ordering};
use std::sync::{Arc, Mutex};
use std::time::Duration;

/// Letters and figures that are not easily mistaken for each other.
const LETTERS: &[u8] = b"ABCDEFGHJKMNPQRSTUVWXYZ23456789";
/// After this many wrong codes the room closes.
const WRONG_LIMIT: u32 = 500;

/// Sharing stops when this is dropped.
pub struct Class {
    /// What the learner types, such as `192.168.1.5:41234`.
    pub address: String,
    pub code: String,
    stop: Arc<AtomicBool>,
    learners: Arc<Mutex<HashSet<IpAddr>>>,
    thread: Option<std::thread::JoinHandle<()>>,
}

impl Class {
    /// How many devices have asked for lessons with the right code.
    pub fn learners(&self) -> usize {
        self.learners.lock().map_or(0, |l| l.len())
    }
}

impl Drop for Class {
    fn drop(&mut self) {
        self.stop.store(true, Ordering::SeqCst);
        if let Some(t) = self.thread.take() {
            let _ = t.join();
        }
    }
}

/// This computer's address on the local network. Nothing is sent to find it.
pub fn local_ip() -> Option<IpAddr> {
    [
        "192.168.255.255:9",
        "10.255.255.255:9",
        "172.31.255.255:9",
        "8.8.8.8:9",
    ]
    .iter()
    .find_map(|to| {
        let socket = UdpSocket::bind("0.0.0.0:0").ok()?;
        socket.set_broadcast(true).ok()?;
        socket.connect(to).ok()?;
        let ip = socket.local_addr().ok()?.ip();
        is_local(ip).then_some(ip).filter(|ip| !ip.is_loopback())
    })
}

fn is_local(ip: IpAddr) -> bool {
    matches!(ip, IpAddr::V4(v4) if v4.is_private() || v4.is_link_local() || v4.is_loopback())
}

/// Turns what a learner typed into the address to fetch from. Only the local network is followed.
pub fn local_base(address: &str, code: &str) -> Result<String, String> {
    let address: SocketAddr = address
        .trim()
        .parse()
        .map_err(|_| "Type the address just as your teacher shows it.".to_string())?;
    let code = code.trim().to_ascii_uppercase();
    if !is_local(address.ip())
        || code.is_empty()
        || !code.bytes().all(|b| b.is_ascii_alphanumeric())
    {
        return Err("Type the address and code just as your teacher shows them.".into());
    }
    Ok(format!("http://{address}/{code}"))
}

/// The files to hand out, by the path they are asked for.
fn snapshot(stores: &[&Store]) -> HashMap<String, Vec<u8>> {
    let mut all = HashMap::new();
    'stores: for store in stores {
        let Some((m, json, sig)) = store.installed().filter(|(m, ..)| m.channel == "live") else {
            continue;
        };
        let mut files = Vec::new();
        for f in &m.files {
            let Some(data) = store.read(&f.path).filter(|d| verify_file(f, d).is_ok()) else {
                continue 'stores;
            };
            files.push((format!("files/{}", f.sha256), data));
        }
        all.extend(files);
        all.insert(format!("{}/live/manifest.json", store.subject()), json);
        all.insert(
            format!("{}/live/manifest.json.sig", store.subject()),
            sig.into_bytes(),
        );
    }
    all
}

fn answer(
    mut stream: TcpStream,
    code: &str,
    files: &HashMap<String, Vec<u8>>,
    wrong: &AtomicU32,
    learners: &Mutex<HashSet<IpAddr>>,
) -> std::io::Result<()> {
    stream.set_nonblocking(false)?;
    stream.set_read_timeout(Some(Duration::from_secs(5)))?;
    stream.set_write_timeout(Some(Duration::from_secs(30)))?;
    let mut request = Vec::new();
    let mut chunk = [0u8; 1024];
    while !request.windows(4).any(|w| w == b"\r\n\r\n") && request.len() < 8192 {
        let n = stream.read(&mut chunk)?;
        if n == 0 {
            break;
        }
        request.extend_from_slice(&chunk[..n]);
    }
    let line = String::from_utf8_lossy(&request);
    let path = line
        .strip_prefix("GET /")
        .and_then(|r| r.split_whitespace().next())
        .unwrap_or("");
    let (given, rest) = path.split_once('/').unwrap_or((path, ""));
    let (status, body): (&str, &[u8]) = if given != code {
        wrong.fetch_add(1, Ordering::SeqCst);
        ("403 Forbidden", b"")
    } else if let Some(body) = files
        .get(rest)
        .filter(|_| wrong.load(Ordering::SeqCst) < WRONG_LIMIT)
    {
        if let (Ok(peer), Ok(mut all)) = (stream.peer_addr(), learners.lock()) {
            all.insert(peer.ip());
        }
        ("200 OK", body)
    } else {
        ("404 Not Found", b"")
    };
    write!(stream, "HTTP/1.1 {status}\r\nContent-Length: {}\r\nContent-Type: application/octet-stream\r\nConnection: close\r\n\r\n", body.len())?;
    stream.write_all(body)
}

/// Starts sharing on `ip`.
pub fn start(stores: &[&Store], ip: IpAddr) -> Result<Class, String> {
    let files = Arc::new(snapshot(stores));
    if files.is_empty() {
        return Err("There is nothing to share yet. Update first.".into());
    }
    let failed = |e: std::io::Error| {
        format!("Could not start sharing. Check the network and try again. ({e})")
    };
    let listener = TcpListener::bind((ip, 0)).map_err(failed)?;
    listener.set_nonblocking(true).map_err(failed)?;
    let address = listener.local_addr().map_err(failed)?.to_string();
    let mut random = [0u8; 5];
    getrandom::fill(&mut random).map_err(|_| "Could not start sharing.".to_string())?;
    let code: String = random
        .iter()
        .map(|b| LETTERS[*b as usize % LETTERS.len()] as char)
        .collect();
    let stop = Arc::new(AtomicBool::new(false));
    let (stopped, wanted, wrong) = (stop.clone(), code.clone(), Arc::new(AtomicU32::new(0)));
    let learners = Arc::new(Mutex::new(HashSet::new()));
    let seen = learners.clone();
    let thread = std::thread::spawn(move || {
        while !stopped.load(Ordering::SeqCst) {
            match listener.accept() {
                Ok((stream, _)) => {
                    let (code, files, wrong, seen) =
                        (wanted.clone(), files.clone(), wrong.clone(), seen.clone());
                    std::thread::spawn(move || drop(answer(stream, &code, &files, &wrong, &seen)));
                }
                Err(_) => std::thread::sleep(Duration::from_millis(50)),
            }
        }
    });
    Ok(Class {
        address,
        code,
        stop,
        learners,
        thread: Some(thread),
    })
}
