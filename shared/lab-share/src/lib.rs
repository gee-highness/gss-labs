//! The Android share menu for one file (WhatsApp, Bluetooth, email and so on). Elsewhere the app uses a Save window.
use std::path::Path;
use tauri::plugin::{Builder, TauriPlugin};
use tauri::{AppHandle, Runtime};

#[cfg(target_os = "android")]
struct Handle<R: Runtime>(tauri::plugin::PluginHandle<R>);

pub fn init<R: Runtime>() -> TauriPlugin<R> {
    Builder::new("lab-share")
        .setup(|_app, _api| {
            #[cfg(target_os = "android")]
            tauri::Manager::manage(
                _app,
                Handle(_api.register_android_plugin("org.gsslabs.labshare", "SharePlugin")?),
            );
            Ok(())
        })
        .build()
}

/// Shows the share menu for a file in the app's cache folder.
#[cfg(target_os = "android")]
pub fn share<R: Runtime>(app: &AppHandle<R>, file: &Path) -> Result<(), String> {
    #[derive(serde::Serialize)]
    struct Args<'a> {
        path: &'a str,
    }
    let path = file.to_str().ok_or("Could not share the file.")?;
    tauri::Manager::state::<Handle<R>>(app)
        .0
        .run_mobile_plugin::<()>("share", Args { path })
        .map_err(|e| format!("Could not open the share menu. ({e})"))
}

#[cfg(not(target_os = "android"))]
pub fn share<R: Runtime>(_app: &AppHandle<R>, _file: &Path) -> Result<(), String> {
    Err("There is no share menu here.".into())
}
