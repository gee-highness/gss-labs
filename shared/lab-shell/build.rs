use std::time::{SystemTime, UNIX_EPOCH};

/// UTC `yyyymmddHHMM`, the same numbering updates use (days-to-date after Howard Hinnant).
fn now() -> u64 {
    let secs = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map_or(0, |d| d.as_secs()) as i64;
    let z = secs / 86_400 + 719_468;
    let era = z / 146_097;
    let doe = z - era * 146_097;
    let yoe = (doe - doe / 1460 + doe / 36_524 - doe / 146_096) / 365;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let (d, m) = (
        doy - (153 * mp + 2) / 5 + 1,
        if mp < 10 { mp + 3 } else { mp - 9 },
    );
    let y = yoe + era * 400 + i64::from(m <= 2);
    (y * 100_000_000 + m * 1_000_000 + d * 10_000 + secs % 86_400 / 3600 * 100 + secs % 3600 / 60)
        as u64
}

fn main() {
    for var in ["LAB_BUILD_NUMBER", "LAB_UPDATE_URL", "LAB_UPDATE_KEYS"] {
        println!("cargo:rerun-if-env-changed={var}");
    }
    println!("cargo:rerun-if-changed=keys.txt");
    println!("cargo:rerun-if-changed=build.rs");
    let number = std::env::var("LAB_BUILD_NUMBER")
        .ok()
        .and_then(|n| n.parse().ok())
        .unwrap_or_else(now);
    println!("cargo:rustc-env=LAB_BUILT={number}");
}
