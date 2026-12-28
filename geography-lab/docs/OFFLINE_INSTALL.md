# Installing Geography Lab with no internet
1. **Web app:** on any connected device open the site once and choose Install. It then opens offline and updates itself next time it is online.
2. **School computer lab / USB:** run `./scripts/build_web.sh` and copy the `dist/` folder to a USB stick. On each computer open `dist/index.html` through any local web server, or host it on the school server; browsers need a server (not a double-click) for the offline cache.
3. **GSS-LMS:** `node scripts/make_scorm.mjs --curriculum eswatini` (or `caps`) builds a zip. Upload it under Learning tools; each lab is one activity and reports the checkpoint score. Check the first result in the LMS gradebook.
4. **Teachers:** assignment and results files are plain files you can pass by USB or WhatsApp (coming with F5).
