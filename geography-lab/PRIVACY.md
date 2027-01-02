# Privacy

Geography Lab collects nothing. No accounts, no analytics, no ads, no telemetry.
- **Stays on your device:** settings, curriculum choice, marks, active minutes per lab, weekly goal and nickname (browser/app local storage). Nothing is uploaded. Delete it in the Family tab (Parent view, Settings).
- **Family mode:** records active minutes per lab, how often a lab is opened, and checkpoint, lesson and game scores so a learner and a parent can see progress. The learner sees the same report. A parent on another device sees it only if someone exports a report file and sends it. Nothing typed into a lab is recorded.
- **Inside a school LMS:** when the lab runs as a SCORM package, the LMS receives only the checkpoint score and completion status for that lab.
- **No internet needed:** all map, climate, population and earthquake data are bundled at build time. The app makes no data requests while you use it, apart from updates you ask for and one optional step: in the lab "My own place" the button "Ask NASA POWER" sends only the latitude and longitude you typed to NASA's public API, when you press it. Nothing else is ever sent, and the lab works without it.
- **Updates and sharing (installed apps):** nothing is checked or downloaded until you tap. A check sends only what any web download sends, including your IP address, to the update site. Shared lesson files and "Share with my class" carry lessons only, never names or marks; class sharing works on your own network and stops when you close the page. A "Suggest a fix" file holds the sentence, your correction and your reason, no name, and goes nowhere until you send it.
- **Teacher files:** assignment, results and xAPI files are saved on your device and move only if you send them. A results file holds a nickname, checkpoint scores and game best scores; an xAPI file holds the same and uses an example-domain identifier.
- **Reporting a problem:** only when you press Send under "Report a mistake", your words, the page name and the app version go to our server and are filed privately for fixing. No name is asked for. Your address is used only to limit spam and is not kept. Without internet the report waits on your device and is sent later.
- **Not for navigation or safety decisions:** reference data and teaching models only.

## GSS LMS note
A small footer line and a Family-tab card mention GSS LMS (https://gss-lms.vercel.app/demo). They are plain links: nothing is sent unless you tap one, and the app records nothing about it. The link carries only a source tag (`src=geolab`) and a role. Inside an LMS (`?scorm=1`) the note is hidden.
