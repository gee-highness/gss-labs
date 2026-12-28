// Chemistry Lab is a web app; this shell only shows it. The opener plugin sends links to the system browser and mail app.
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .run(tauri::generate_context!())
        .expect("error while running Chemistry Lab");
}
