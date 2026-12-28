//! Lets a Tauri lab app update its own screens. Downloaded files are served in place of the ones in the
//! installer, at the same address, so saved progress is kept.
//!
//! In the app: `let (builder, context) = lab_shell::attach(builder, context, &[("math", "")]);`
//! and `.invoke_handler(lab_shell::handler![own_command, ...])`.
//! The app's `Cargo.toml` must also list `lab-share`, `tauri-plugin-dialog`, `tauri-plugin-fs` and
//! `tauri-plugin-opener` itself, or the Android build leaves their native parts out.
pub mod client;
pub mod cmd;
mod csp;
pub mod serve;

use lab_update::Store;
use std::borrow::Cow;
use std::collections::HashMap;
use std::path::PathBuf;
use std::sync::atomic::AtomicBool;
use std::sync::{Arc, Mutex, OnceLock};
use tauri::utils::assets::{AssetKey, AssetsIter, CspHash};
use tauri::{AppHandle, Assets, Builder, Context, Manager, Runtime};

/// How long new screens have to report that they started. Generous: a slow phone must not lose a good update.
const START_SECONDS: u64 = 60;

/// Test builds may shorten it.
fn start_seconds() -> u64 {
    let test = std::env::var("LAB_START_SECONDS")
        .ok()
        .filter(|_| cfg!(debug_assertions));
    test.and_then(|s| s.parse().ok()).unwrap_or(START_SECONDS)
}

pub(crate) struct Mounted {
    pub store: Store,
    /// Where this subject's files sit in the app: `""` or for example `"math/"`.
    pub mount: &'static str,
}

#[derive(Clone)]
pub struct Lab {
    pub(crate) stores: Arc<OnceLock<Vec<Mounted>>>,
    pub(crate) cancel: Arc<AtomicBool>,
    /// One download or install at a time.
    pub(crate) busy: Arc<Mutex<()>>,
    /// The room, while this computer is sharing with a class.
    pub(crate) class: Arc<Mutex<Option<serve::Class>>>,
}

impl Lab {
    pub(crate) fn stores(&self) -> impl Iterator<Item = &Store> {
        self.stores.get().into_iter().flatten().map(|m| &m.store)
    }

    /// The downloaded file for an app address such as `/math/index.html`, if there is one.
    fn file(&self, key: &str) -> Option<Vec<u8>> {
        let path = key.trim_start_matches('/');
        self.stores
            .get()?
            .iter()
            .find_map(|m| m.store.read(path.strip_prefix(m.mount)?))
    }
}

/// The public keys this build trusts.
pub(crate) fn keys() -> Vec<&'static str> {
    match option_env!("LAB_UPDATE_KEYS") {
        Some(list) => list.split(',').collect(),
        None => include_str!("../keys.txt")
            .lines()
            .filter(|l| !l.is_empty() && !l.starts_with('#'))
            .collect(),
    }
}

/// The number of the files inside this installer: when it was built.
pub(crate) fn built() -> u64 {
    env!("LAB_BUILT").parse().unwrap_or(0)
}

struct Over<R: Runtime> {
    builtin: Arc<Box<dyn Assets<R>>>,
    lab: Lab,
    /// Script hashes seen so far. Tauri wants them borrowed; there are a handful per installed version.
    hashes: Mutex<HashMap<String, &'static str>>,
}

impl<R: Runtime> Assets<R> for Over<R> {
    fn get(&self, key: &AssetKey) -> Option<Cow<'_, [u8]>> {
        self.lab
            .file(key.as_ref())
            .map(Cow::Owned)
            .or_else(|| self.builtin.get(key))
    }
    fn iter(&self) -> Box<AssetsIter<'_>> {
        self.builtin.iter()
    }
    fn csp_hashes(&self, key: &AssetKey) -> Box<dyn Iterator<Item = CspHash<'_>> + '_> {
        // the installer's script hashes are for its own pages: a replaced page gets its own
        let Some(page) = self.lab.file(key.as_ref()) else {
            return self.builtin.csp_hashes(key);
        };
        let mut seen = self.hashes.lock().unwrap_or_else(|e| e.into_inner());
        let list: Vec<&'static str> = csp::inline_script_hashes(&String::from_utf8_lossy(&page))
            .into_iter()
            .map(|h| {
                *seen
                    .entry(h)
                    .or_insert_with_key(|h| Box::leak(h.clone().into_boxed_str()))
            })
            .collect();
        Box::new(list.into_iter().map(CspHash::Script))
    }
}

struct Nothing;
impl<R: Runtime> Assets<R> for Nothing {
    fn get(&self, _: &AssetKey) -> Option<Cow<'_, [u8]>> {
        None
    }
    fn iter(&self) -> Box<AssetsIter<'_>> {
        Box::new(std::iter::empty())
    }
    fn csp_hashes(&self, _: &AssetKey) -> Box<dyn Iterator<Item = CspHash<'_>> + '_> {
        Box::new(std::iter::empty())
    }
}

/// Opens each new version; if the screens do not report in, goes back and reloads. `launch` also rolls back a
/// version that was opened in an earlier run and never reported in.
pub(crate) fn watch<R: Runtime>(app: &AppHandle<R>, lab: &Lab, launch: bool) {
    let waiting: Vec<(usize, u64)> = lab
        .stores()
        .enumerate()
        .filter(|(_, s)| {
            if launch {
                s.start();
            } else {
                s.opening();
            }
            s.unconfirmed()
        })
        .map(|(i, s)| (i, s.number()))
        .collect();
    if waiting.is_empty() {
        return;
    }
    let (app, lab) = (app.clone(), lab.clone());
    std::thread::spawn(move || {
        std::thread::sleep(std::time::Duration::from_secs(start_seconds()));
        let mut went_back = false;
        for (i, number) in waiting {
            if let Some(store) = lab.stores().nth(i) {
                if store.unconfirmed() && store.number() == number {
                    went_back |= store.undo();
                }
            }
        }
        if went_back {
            reload(&app);
        }
    });
}

/// A moment later, so the page gets its answer first: a command cut off by the reload is sent again.
pub(crate) fn reload<R: Runtime>(app: &AppHandle<R>) {
    let app = app.clone();
    std::thread::spawn(move || {
        std::thread::sleep(std::time::Duration::from_millis(300));
        for window in app.webview_windows().values() {
            let _ = window.eval("location.reload()");
        }
    });
}

fn data_dir<R: Runtime>(app: &AppHandle<R>) -> Option<PathBuf> {
    app.path().app_data_dir().ok().map(|d| d.join("updates"))
}

/// `subjects` are `(id, mount)`; a one-subject app mounts at `""`.
pub fn attach<R: Runtime>(
    builder: Builder<R>,
    mut context: Context<R>,
    subjects: &'static [(&'static str, &'static str)],
) -> (Builder<R>, Context<R>) {
    let lab = Lab {
        stores: Default::default(),
        cancel: Arc::new(AtomicBool::new(false)),
        busy: Default::default(),
        class: Default::default(),
    };
    let builtin = Arc::new(context.set_assets(Box::new(Nothing)));
    context.set_assets(Box::new(Over {
        builtin: builtin.clone(),
        lab: lab.clone(),
        hashes: Default::default(),
    }));
    let plugin = tauri::plugin::Builder::<R>::new("lab-shell")
        .setup(move |app, _| {
            let dir = data_dir(app).ok_or("no data folder")?;
            let stores = subjects
                .iter()
                .map(|&(id, mount)| {
                    let builtin = builtin.clone();
                    let store = Store::open(&dir, id, built()).with_builtin(move |p| {
                        builtin
                            .get(&AssetKey::from(format!("{mount}{p}")))
                            .map(Cow::into_owned)
                    });
                    Mounted { store, mount }
                })
                .collect();
            let _ = lab.stores.set(stores);
            app.manage(lab.clone());
            watch(app, &lab, true);
            Ok(())
        })
        .build();
    let builder = builder
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_opener::init())
        .plugin(lab_share::init())
        .plugin(plugin);
    (builder, context)
}

/// The app's command handler with the update commands added.
#[macro_export]
macro_rules! handler {
    ($($own:path),* $(,)?) => {
        ::tauri::generate_handler![
            $crate::cmd::update_status, $crate::cmd::update_check, $crate::cmd::update_apply, $crate::cmd::update_cancel,
            $crate::cmd::update_reload, $crate::cmd::update_confirm, $crate::cmd::update_undo, $crate::cmd::update_export,
            $crate::cmd::update_preview, $crate::cmd::update_import, $crate::cmd::update_opened, $crate::cmd::free_space_ok,
            $crate::cmd::app_check, $crate::cmd::app_download, $crate::cmd::class_start, $crate::cmd::class_stop, $crate::cmd::class_fetch, $crate::cmd::class_count, $crate::cmd::lab_info, $crate::cmd::file_send,
            $($own),*
        ]
    };
}
