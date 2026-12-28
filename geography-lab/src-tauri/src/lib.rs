#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    // lessons and screens can be updated from inside the app (docs/UPDATES.md)
    let (builder, context) = lab_shell::attach(tauri::Builder::default(), tauri::generate_context!(), &[("geography", "")]);
    builder
        .invoke_handler(lab_shell::handler![])
        .run(context)
        .expect("error while running Geography Lab");
}
