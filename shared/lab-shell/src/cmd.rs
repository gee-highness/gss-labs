//! What the pages can ask for. Nothing here runs unless a person taps.
use crate::client::{self, AppUpdate, Available, SHELL_API};
use crate::{keys, Lab};
use lab_update::{Item, Outcome, Store};
use serde::Serialize;
use std::io::{Read, Write};
use std::sync::atomic::Ordering;
use tauri::ipc::{InvokeBody, Request, Response};
use tauri::{AppHandle, Emitter, Manager, Runtime, State};
use tauri_plugin_dialog::DialogExt;
use tauri_plugin_fs::{FsExt, OpenOptions};
use tauri_plugin_opener::OpenerExt;

fn base() -> Result<String, String> {
    client::base_url(option_env!("LAB_UPDATE_URL"), cfg!(debug_assertions))
}

fn fetch(url: &str, max: u64) -> Result<Vec<u8>, String> {
    let response = ureq::AgentBuilder::new().timeout(std::time::Duration::from_secs(120)).build().get(url).call().map_err(|_| client::NO_NET.to_string())?;
    let mut data = Vec::new();
    response.into_reader().take(max + 1).read_to_end(&mut data).map_err(|_| client::NO_NET.to_string())?;
    if data.len() as u64 > max {
        return Err(lab_update::Refusal::Damaged.to_string());
    }
    Ok(data)
}

fn one<'a>(lab: &'a Lab, subject: &str) -> Result<&'a Store, String> {
    lab.stores().find(|s| s.subject() == subject).ok_or_else(|| lab_update::Refusal::WrongSubject.to_string())
}

#[derive(Serialize)]
pub struct Status {
    subject: String,
    number: u64,
    /// `yyyy-mm-dd` of the downloaded version; none when the lessons came with the app.
    date: Option<String>,
    shareable: bool,
    /// Bytes a share file would hold.
    size: u64,
}

#[tauri::command]
pub fn update_status(lab: State<Lab>) -> Vec<Status> {
    lab.stores()
        .map(|store| {
            let installed = store.installed();
            let day = |n: u64| format!("{:04}-{:02}-{:02}", n / 100_000_000, n / 1_000_000 % 100, n / 10_000 % 100);
            Status {
                subject: store.subject().into(),
                number: store.number(),
                date: installed.as_ref().map(|_| day(store.number())),
                shareable: installed.as_ref().is_some_and(|(m, ..)| m.channel == "live"),
                size: installed.map_or(0, |(m, ..)| m.files.iter().map(|f| f.size).sum()),
            }
        })
        .collect()
}

fn channel_ok(channel: &str) -> Result<(), String> {
    matches!(channel, "live" | "test").then_some(()).ok_or_else(|| lab_update::Refusal::WrongChannel.to_string())
}

#[tauri::command(async)]
pub fn update_check(lab: State<Lab>, channel: String) -> Result<Vec<Available>, String> {
    channel_ok(&channel)?;
    let base = base()?;
    let mut found = Vec::new();
    for store in lab.stores() {
        found.extend(client::check(&base, &channel, store, &keys(), &fetch)?);
    }
    Ok(found)
}

#[derive(Clone, Serialize)]
struct Progress<'a> {
    subject: &'a str,
    done: u64,
    total: u64,
}

#[tauri::command(async)]
pub fn update_apply<R: Runtime>(app: AppHandle<R>, lab: State<Lab>, subject: String, channel: String) -> Result<(), String> {
    channel_ok(&channel)?;
    let store = one(&lab, &subject)?;
    let _busy = lab.busy.try_lock().map_err(|_| "An update is already running.".to_string())?;
    lab.cancel.store(false, Ordering::SeqCst);
    client::apply(&base()?, &channel, store, &keys(), &fetch, &mut |done, total| {
        let _ = app.emit("lab-update-progress", Progress { subject: &subject, done, total });
        !lab.cancel.load(Ordering::SeqCst)
    })
}

#[tauri::command]
pub fn update_cancel(lab: State<Lab>) {
    lab.cancel.store(true, Ordering::SeqCst);
}

/// Shows what was just installed or undone.
#[tauri::command]
pub fn update_reload<R: Runtime>(app: AppHandle<R>, lab: State<Lab>) {
    crate::watch(&app, &lab);
    crate::reload(&app);
}

/// The first screen is drawn: keep this version.
#[tauri::command]
pub fn update_confirm(lab: State<Lab>, subject: Option<String>) {
    lab.stores().filter(|s| subject.as_deref().is_none_or(|w| w == s.subject())).for_each(Store::confirm);
}

#[tauri::command]
pub fn update_undo(lab: State<Lab>, subject: String) -> Result<bool, String> {
    Ok(one(&lab, &subject)?.undo())
}

/// Asks where to save the share file. Returns its name, or nothing if the person cancelled.
#[tauri::command(async)]
pub fn update_export<R: Runtime>(app: AppHandle<R>, lab: State<Lab>, subjects: Vec<String>) -> Result<Option<String>, String> {
    let stores: Vec<&Store> = lab.stores().filter(|s| subjects.iter().any(|w| w == s.subject())).collect();
    let (name, data) = lab_update::export(&stores).ok_or("There is nothing to share yet. Update first.")?;
    let chosen = match std::env::var("LAB_EXPORT_TO") {
        Ok(path) if cfg!(debug_assertions) => Some(std::path::PathBuf::from(path).into()),
        _ => app.dialog().file().set_file_name(&name).blocking_save_file(),
    };
    let Some(path) = chosen else { return Ok(None) };
    let mut options = OpenOptions::new();
    options.write(true).create(true).truncate(true);
    let failed = |e| format!("Could not save the file. Free some space or pick another place. ({e})");
    app.fs().open(path, options).map_err(failed)?.write_all(&data).map_err(failed)?;
    Ok(Some(name))
}

#[derive(Serialize)]
pub struct Line {
    subject: String,
    outcome: &'static str,
    number: u64,
    changes: String,
    message: String,
}

fn lines(items: Vec<Item>) -> Vec<Line> {
    items
        .into_iter()
        .map(|i| {
            let (outcome, number, changes, message) = match i.outcome {
                Outcome::WillLoad { number, changes } => ("will_load", number, changes, String::new()),
                Outcome::NotInApp => ("not_in_app", 0, String::new(), String::new()),
                Outcome::AlreadyHave => ("already_have", 0, String::new(), String::new()),
                Outcome::Refused(r) => ("refused", 0, String::new(), r.to_string()),
            };
            Line { subject: i.subject, outcome, number, changes, message }
        })
        .collect()
}

/// The file's bytes arrive as the raw request body, not as JSON.
fn body<'a>(request: &'a Request) -> Result<&'a [u8], String> {
    match request.body() {
        InvokeBody::Raw(bytes) => Ok(bytes),
        InvokeBody::Json(_) => Err(lab_update::Refusal::Damaged.to_string()),
    }
}

fn open_file(lab: &Lab, request: &Request, install: bool) -> Result<Vec<Line>, String> {
    let stores: Vec<&Store> = lab.stores().collect();
    let run = if install { lab_update::import } else { lab_update::preview };
    run(body(request)?, &stores, &keys(), SHELL_API).map(lines).map_err(|r| r.to_string())
}

#[tauri::command(async)]
pub fn update_preview(lab: State<Lab>, request: Request) -> Result<Vec<Line>, String> {
    open_file(&lab, &request, false)
}

#[tauri::command(async)]
pub fn update_import(lab: State<Lab>, request: Request) -> Result<Vec<Line>, String> {
    let _busy = lab.busy.try_lock().map_err(|_| "An update is already running.".to_string())?;
    open_file(&lab, &request, true)
}

/// The `.labupdate` file the app was opened with, if any (Windows and Linux).
#[tauri::command(async)]
pub fn update_opened() -> Response {
    let data = std::env::args_os()
        .skip(1)
        .map(std::path::PathBuf::from)
        .find(|p| p.extension().is_some_and(|e| e == "labupdate"))
        .filter(|p| p.metadata().is_ok_and(|m| m.len() <= lab_update::MAX_SHARE as u64))
        .and_then(|p| std::fs::read(p).ok())
        .unwrap_or_default();
    Response::new(data)
}

#[tauri::command(async)]
pub fn free_space_ok<R: Runtime>(app: AppHandle<R>, size: u64) -> bool {
    // room for the download and for the copy that replaces the old one; unknown counts as enough
    app.path().app_data_dir().ok().and_then(|d| d.ancestors().find_map(|a| fs4::available_space(a).ok())).is_none_or(|free| free > size.saturating_mul(2) + (10 << 20))
}

#[tauri::command(async)]
pub fn app_check<R: Runtime>(app: AppHandle<R>) -> Result<Option<AppUpdate>, String> {
    let have = app.package_info().version.to_string();
    client::app_check(&base()?, &app.config().identifier, &have, std::env::consts::OS, &keys(), &fetch)
}

/// Opens the signed download address in the browser. The app never installs itself.
#[tauri::command(async)]
pub fn app_download<R: Runtime>(app: AppHandle<R>) -> Result<(), String> {
    let newer = app_check(app.clone())?.ok_or("You have the newest app.")?;
    app.opener().open_url(newer.url, None::<&str>).map_err(|e| format!("Could not open the browser. ({e})"))
}
