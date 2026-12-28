fn main() {
    // no page can call this: only the app's own Rust code does
    tauri_plugin::Builder::new(&[])
        .android_path("android")
        .build();
}
