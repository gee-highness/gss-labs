# Accessibility

Target: WCAG 2.1 AA for every tab and lab, in light and dark.

- **Checked automatically:** axe-core on every lab, Settings, Learn, Family and the parent view, light and dark: 0 violations at the time of release. Re-run with the scripts in `scripts/` after any UI change.
- **Keyboard:** every control is a native button, select, input or details element; tabs use real buttons; charts have text alternatives (an `aria-label` and the numbers repeated in text under each chart).
- **Screen readers:** results and quiz feedback use `role="status"`; canvases carry a label describing what they show. Map clicks are also reachable by typing coordinates in the Coordinates and My place labs.
- **Mobile:** checked at 400 px with no horizontal page scroll; wide tables scroll inside their own box.
- **Colour:** meaning is never carried by colour alone (values and labels are always printed).
- **Language:** plain English at about reading age 12, no jargon without a definition. No translations are bundled.
- **Known limits:** click-on-the-map practice (grid references, contours, GIS) needs a pointer or touch; a keyboard route is to read the numbers printed under each map. Report problems to the school or maintainer.
