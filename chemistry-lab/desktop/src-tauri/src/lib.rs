// Chemistry Lab is a web app; this shell only shows it. Links go to the system browser and mail app; lab-shell does the updates.
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    // lessons and screens can be updated from inside the app (docs/UPDATES.md)
    let (builder, context) = lab_shell::attach(tauri::Builder::default(), tauri::generate_context!(), &[("chemistry", "")]);
    builder
        .invoke_handler(lab_shell::handler![])
        .run(context)
        .expect("error while running Chemistry Lab");
}
