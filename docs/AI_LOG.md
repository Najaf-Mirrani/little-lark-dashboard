# AI usage log (Claude Code)

## 2026-12-19 · Text widths that differ from Figma by 1–3px

**Asked:** verify the difference before accepting it. Compare Figma's font data with the fonts Chrome renders, check for missing or substituted weights, and report before changing anything. No hard-coded widths or adjusted padding.

**Result:** no font problem found. The difference was accepted and no code was changed.

### What we measured

The font Chrome renders was read through the DevTools protocol (`CSS.getPlatformFontsForNode`, the data behind Computed > Rendered Fonts), from the production build.

| Text                          | Figma                  | Rendered in Chrome             |
| ----------------------------- | ---------------------- | ------------------------------ |
| Place reorder, Cancel         | Lato Bold 700, 14px    | `Lato-Bold`, web font, 14px    |
| Low stock (tab and KPI label) | Lato Bold 700, 13px    | `Lato-Bold`, web font, 13px    |
| Low stock (badge)             | Lato Bold 700, 12px    | `Lato-Bold`, web font, 12px    |
| Chart axis labels             | Lato Regular 400, 12px | `Lato-Regular`, web font, 12px |
| Chart current week            | Lato Bold 700, 12px    | `Lato-Bold`, web font, 12px    |
| Chart tooltip, title          | Lato Regular 400, 12px | `Lato-Regular`, web font, 12px |
| Chart tooltip, value          | Lato Bold 700, 13px    | `Lato-Bold`, web font, 13px    |

Letter-spacing is 0 in both for all of these. The chart labels were checked at 1440 and 393px wide; they are HTML on top of the SVG, not SVG text.

Width of the drawn letters, measured in Figma's 2x export and a 2x Chrome screenshot:

| Text                    | Figma  | Chrome |
| ----------------------- | ------ | ------ |
| Place reorder (14px)    | 82px   | 84px   |
| Cancel (14px)           | 40.5px | 42px   |
| Low stock tab (13px)    | 57px   | 57px   |
| Out of stock tab (13px) | 71px   | 71px   |

At 13px the letters are equally wide and only Figma's text box is about 1px wider. At 14px Figma draws the letters narrower. Buttons, tabs and badges are sized by their text, so they differ by the same amount.

### What we ruled out

- **Missing or substituted weights.** We load Lato 400 and 700 and Playfair Display 600. These are the only weights in our CSS and on the three Figma screens, and all three files load. No local or fallback font is used for the page's text.
- **A wrong weight.** Figma's text styles are named "Medium", but their font style is Bold (700).
- **Browser text settings.** `text-rendering`, kerning and ligatures don't close the gap, at 1x or 2x.
- **Whole-pixel letter widths in Figma.** Rounding each letter gives Figma's width for only 4 of 11 texts.

### What we don't know

Why Figma draws the 14px labels narrower. A different Lato version or text engine is likely, but the file data doesn't show it.

### Why we left it

The font, weight, size and letter-spacing already match, and the font comes from Google Fonts as the brief asks. Closing the gap would take widths, padding or letter-spacing that aren't in the design, and fixed widths could break with longer labels.
