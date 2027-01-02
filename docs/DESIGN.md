---
name: GSS Labs
description: One shared kit for Genome Lab and Geography Lab, with a theme per subject.
colors:
  genome-bar: "#12304f"
  genome-accent: "#1c5fc4"
  genome-bg: "#f4f6fa"
  genome-ink: "#13212d"
  genome-soft: "#e0eaf9"
  geography-bar: "#14492a"
  geography-accent: "#1b6b34"
  geography-bg: "#f4f7f2"
  geography-ink: "#14231a"
  geography-soft: "#e0ecdf"
  focus: "#b35c00"
  plate: "#ffffff"
typography:
  heading: { fontFamily: "Bricolage Grotesque, Atkinson Hyperlegible Next, system-ui, sans-serif", fontWeight: 700, lineHeight: 1.2 }
  body: { fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif", fontSize: "17px", fontWeight: 400, lineHeight: 1.55 }
rounded: { control: "8px", popover: "12px" }
spacing: { tap: "44px", gutter: "20px", section: "28px" }
components:
  button: { backgroundColor: "surface", textColor: "accent", rounded: "control", height: "44px" }
  button-primary: { backgroundColor: "accent", textColor: "on-accent", rounded: "control", height: "44px" }
---
# GSS Labs design

The kit is `kit.css`, `kit.js` and `fonts/`. It must be identical in both repositories: run `scripts/check_kit.sh <other ui folder>`. Each app sets only its theme block in `index.html`.

## Overview

A lab bench, not a dashboard. A learner arrives, picks one experiment, changes something and sees what it does. The controls and the result carry the page; everything else stays quiet.

Each app has one signature: the **progress strip**, with one segment per lab.
- Geography Lab: the scale bar of a printed map, filling from left to right.
- Genome Lab: the start of the HBB gene. Each lab tried adds the partner base.

## Colors

- The header bar carries the subject colour. The rest of the page is a pale tint of it.
- The accent is for things you can press, and for nothing else.
- Red, amber and green mean wrong, take care and right. They always come with words.
- Charts sit on a light plate in both themes, because their ink is dark.
- Topic swatches come from the subject: map-key symbols in Geography, base colours in Genome.
- Text contrast is at least 4.5:1 in light and dark.

## Typography

Bricolage Grotesque for headings, Atkinson Hyperlegible Next for everything else. Atkinson was made for low-vision readers and keeps I, l, 1 and O, 0 apart, which matters for grid references and sequences. Both are self-hosted, about 78 KB in all, and work offline. Lines stop at 70 characters.

## Layout

- **Labs** opens on a catalogue: strip, search, then topics. A lab is one column, with other labs on the topic beside it on wide screens.
- At most five places in the navigation. The rest go under More. On phones the bar moves to the bottom. One menu for all five apps, set by the shared kit (stage 2: Home, Labs, Practise, Me).
- **Grade button** (`who.js`): in the header of every page, in words. Two taps change it; a message offers Undo. No age group is harder to leave than another. The Labs list shows that grade first, then "Show all". Nothing is locked.
- **A lab:** the words of the result, then the picture, then the controls. It reacts while a slider moves. A Run button stays only where chance or time is the point. "Start again" sits beside the title. Safety lines are never folded away; "not yet checked" is said once.
- Nothing scrolls sideways at 320px. Wide tables scroll inside their own box.
- Inside an LMS (`?scorm=1`) there is one lab and no navigation.

## Elevation & Depth

Flat. Only menus have a shadow. Space and thin rules separate sections.

## Shapes

8px on controls and plates, 12px on menus. No pills, no card inside a card.

## Components

- **Buttons.** One primary per section, the one that does the experiment. The kit picks it by its verb.
- **Sliders** (`touch.js`): one beside every number box that has limits. Typing an exact value still works.
- **Number fields** (`KIT.num`). Empty or out-of-range values are replaced by the nearest allowed one, and the field says so.
- **Drawings** (`GLART(name, options)`, files `labs-art*.js`). One library for labs and exam papers. `svg.focus([parts])` lights parts; `letters` swaps names for exam letters. Check a new one with `node scripts/test_ui.cjs drawings`.
- **Charts** (`KIT.lineChart`, `KIT.bars`). Round axis numbers, legend above the plot, no colliding labels, negative bars below zero. Use `KIT.ctx` when a drawing can lay itself out from the width; use `KIT.fit` for fixed scenes. A canvas stays hidden until something is drawn.
- **Answers.** The question stays on screen, the right answer is marked, and the next step is a button.
- **Errors.** Say what is wrong and what to do about it. Never show raw engine text.
- **Landing pages** (`land.css`). Open with a working piece of the lab. The GSS Labs home page also says, near the top and for each lab, that teachers have not checked the content. Its roadmap says Now, Next, Later, with no dates the owner did not give. Run `node scripts/check_site.cjs` after changing it or adding a lab.

- **Report a mistake** (`report.js`). Every learning page ends with it. Send posts the words, page name and app version to our server, and only when pressed. Offline, it is sent later.

## Do's and Don'ts

- Do try a new lab at 320px, in dark mode, with every field blank, before calling it done.
- Do name a button by what it does, and keep that name afterwards.
- Picture cards are allowed on Home and in Labs, nowhere else.
- A lab's main picture may move gently before the first touch; nothing moves in reduced motion or low-end mode.
- Don't add a small label above a heading, a grid of matching cards, a big number with a caption, a progress ring or a coloured side stripe.
- Don't use symbols such as ▲ or ✓ as icons.
- Don't claim more than the lab does. Say when something is a model.

## Reading level

Write for the youngest grade that uses the lab. `node scripts/check_reading.cjs --all` checks the built app.

| Grade | Longest sentence | Reading grade |
|---|---|---|
| 4 to 6 | 15 words | 6 |
| 7 to 9, and pages everyone reads | 20 words | 8 |
| 10 to 12, Form 4 and 5, exam questions | 24 words | 10 |
| Beyond school | 28 words | 12 |

One idea in a sentence. Full stops, not semicolons. Use the syllabus term, and explain it in easy words the first time. A formula says what each sign means. The score cannot tell whether an idea is clear: read it aloud too.

## Little Explorers (ages 5 to 9)

One picture, one question, one touch. The question says what to do ("Touch the nose"), and each screen with choices says "Touch a picture to answer". Every screen has a line for the grown-up. Buttons at least 56px. A sticker for a finished set is allowed; still no scores, timers or sound. No sound, timers, scores or stars. Pictures sit on a light plate in both themes. Check that a child could name each picture.
