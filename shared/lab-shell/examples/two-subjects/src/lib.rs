//! `LAB_STEPS=<script.js>` runs a script in the real app and `say(line)` prints what it finds.
use tauri::{WebviewUrl, WebviewWindowBuilder};

#[cfg(not(feature = "single"))]
const SUBJECTS: &[(&str, &str)] = &[("math", "math/"), ("physics", "physics/")];
#[cfg(feature = "single")]
const SUBJECTS: &[(&str, &str)] = &[("physics", "physics/")];

#[tauri::command]
fn say(app: tauri::AppHandle, line: String) {
    println!("SAY {line}");
    if line == "done" {
        app.exit(0);
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let (builder, context) = lab_shell::attach(tauri::Builder::default(), tauri::generate_context!(), SUBJECTS);
    let steps = std::env::var("LAB_STEPS").ok().and_then(|p| std::fs::read_to_string(p).ok()).unwrap_or_default();
    builder
        .invoke_handler(lab_shell::handler![say])
        .setup(move |app| {
            // the script runs again after every reload
            WebviewWindowBuilder::new(app, "main", WebviewUrl::App("index.html".into())).initialization_script(format!("addEventListener('load', () => {{ {steps} }})")).build()?;
            Ok(())
        })
        .run(context)
        .expect("run");
}
