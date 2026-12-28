// What differs between the five apps, for the shared screens (shared/ui).
window.KIT_APP = {"key": "gl", "ns": "GL", "h": "GLH", "name": "Genome Lab", "file": "genome-lab", "csv": "genome-lab", "note": " Information only, not medical advice."};
// Little Explorers: small models, kept apart from the screen so a test can call them.
window.XM = { waterings: (days, every) => days / every, total: a => a.reduce((x, y) => x + y, 0), steps: (metres, step) => metres / step, drops: (perMinute, minutes) => perMinute * minutes, years: (now, then) => now - then };
