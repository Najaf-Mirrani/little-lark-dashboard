# Figma node map

File key: **`7LZl511BiE5OcsI7scXkf8`** ("Children's Store Inventory – FE Assignment (Copy)").
The original file is **`JBWpcHefCBRbXHnIM6eMDZ`** ("Children's Store Inventory – FE Assignment"). Node IDs are the same in both; the KPI nodes were compared on 2026-12-17 and match.
Use these IDs with `get_design_context` / `get_screenshot` (MCP) or `GET /v1/files/:key/nodes?ids=…` (REST).

> **Figma access:** the account is on the Starter plan and the MCP call quota ran out during the first session.
> The REST API with a personal access token (saved outside the repo at `C:\Users\Laptop\.figma-token.txt`, never commit it) works as a fallback.
> `scripts/figma_summary.py` and `scripts/screen_dump.py` turn the file JSON into the text specs in `docs/figma/`.
> **Prefer the saved specs and PNGs in `docs/figma/` over new Figma calls.**

## Pages

| Page           | ID    |
| -------------- | ----- |
| 📋 Read me     | `0:1` |
| 🖥️ Screens     | `1:2` |
| 🧩 Components  | `1:3` |
| 🎨 Foundations | `1:4` |
| 📐 Handoff     | `1:5` |

## Screens (page `1:2`)

| Frame                                        | ID                                | Local render                          |
| -------------------------------------------- | --------------------------------- | ------------------------------------- |
| 01 · Inventory dashboard · 1440×1024         | `6:3`                             | `docs/figma/screen-01-dashboard.png`  |
| 02 · Product clicked → side panel open       | `7:565`                           | `docs/figma/screen-02-side-panel.png` |
| 03 · Mobile · Inventory (393, fluid 320–480) | `14:921`                          | `docs/figma/screen-03-mobile.png`     |
| Notes · 01 / 02 / 03                         | `24:1070` / `24:1102` / `24:1121` | Quoted in SPEC.md                     |

### Key sub-frames, desktop (`6:3`)

| Element                     | ID                                                                                                           |
| --------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Sidebar (instance)          | `6:4`                                                                                                        |
| Main                        | `6:182`                                                                                                      |
| Page header                 | `6:183`                                                                                                      |
| KPI row                     | `6:219` (cards `6:220`, `6:242`, `6:263`, `23:953`)                                                          |
| Chart row                   | `42:722`                                                                                                     |
| Chart card                  | `6:300`                                                                                                      |
| Chart (auto layout)         | `18:936` (plot `18:939`, area `18:955`, line `18:959`, average `23:983`, points `18:961`, x labels `18:940`) |
| Chart legend                | `23:969`                                                                                                     |
| Chart tooltip on W48        | `18:978`                                                                                                     |
| Best seller card (instance) | `42:723`                                                                                                     |
| Products table card         | `6:301` (header `6:302`, segmented control `23:986`, table `6:322`, header row `6:323`)                      |
| Rows                        | `6:434` BOK-2210, `6:395` TOY-1042, `63:1726` TOY-2087                                                       |

### Side panel screen (`7:565`)

| Element               | ID      |
| --------------------- | ------- |
| Selected row TOY-1042 | `7:642` |
| Scrim                 | `7:881` |
| Side panel (instance) | `7:882` |

### Mobile (`14:921`)

| Element          | ID                                                                |
| ---------------- | ----------------------------------------------------------------- |
| App bar          | `14:922` (menu `14:923`, logo `14:933`)                           |
| Content          | `14:947`                                                          |
| Title group      | `14:948`                                                          |
| KPI grid         | `14:959` (`14:960`, `14:977`, `14:993`, `23:1138`)                |
| Chart card       | `14:1025` (chart `18:1028`)                                       |
| Best seller card | `42:752`                                                          |
| Products card    | `14:1035` (header `14:1036`, segmented `23:1160`, list `14:1047`) |
| List items       | `14:1048` BOK-2210, `14:1070` TOY-1042, `63:1912` TOY-2087        |

## Components (page `1:3`)

| Component (set)              | ID       | Variants                                                                                                                                                                                                                                                   |
| ---------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Icons frame                  | `2:2`    | see the icon table below                                                                                                                                                                                                                                   |
| Button                       | `3:74`   | Primary `3:2` / `3:8` hover / `3:14` focus / `3:20` disabled · Secondary `3:26` / `3:32` / `3:38` / `3:44` · Ghost `3:50` / `3:56` / `3:62` / `3:68`                                                                                                       |
| Icon button                  | `3:93`   | Default `3:75` · Hover `3:81` · Focus `3:87`                                                                                                                                                                                                               |
| Badge                        | `3:109`  | Success `3:94` · Warning `3:97` · Danger `3:100` · Info `3:103` · Neutral `3:106`                                                                                                                                                                          |
| Avatar                       | `3:110`  | —                                                                                                                                                                                                                                                          |
| Nav item                     | `3:142`  | Default `3:112` · Hover `3:122` · Active `3:132`                                                                                                                                                                                                           |
| Select                       | `4:76`   | Default `4:43` · Hover `4:54` · Focus `4:65`                                                                                                                                                                                                               |
| Segment                      | `4:81`   | Selected `4:77` · Unselected `4:79`                                                                                                                                                                                                                        |
| Input field                  | `4:106`  | Default `4:82` · Focus `4:88` · Error `4:94` · Disabled `4:100`                                                                                                                                                                                            |
| Switch (unused)              | `4:111`  | On `4:107` · Off `4:109`                                                                                                                                                                                                                                   |
| Table header cell            | `4:144`  | Left `4:112` · Left sorted `4:120` · Right `4:128` · Right sorted `4:136`                                                                                                                                                                                  |
| Product thumbnail            | `4:153`  | Blue `4:145` · Teal `4:147` · Amber `4:149` · Green `4:151`                                                                                                                                                                                                |
| Product row                  | `5:148`  | Default `5:63` · Hover `5:91` · Selected `5:119`                                                                                                                                                                                                           |
| KPI card                     | `5:185`  | Accent `5:149` · Warning `5:161` · Danger `5:173`                                                                                                                                                                                                          |
| Chart tooltip                | `5:186`  | —                                                                                                                                                                                                                                                          |
| Sidebar                      | `5:189`  | —                                                                                                                                                                                                                                                          |
| Side panel · Restock product | `7:165`  | —                                                                                                                                                                                                                                                          |
| Product list item (mobile)   | `12:230` | Default `12:201` · Selected `12:215`                                                                                                                                                                                                                       |
| Best seller card             | `42:170` | —                                                                                                                                                                                                                                                          |
| 3D viewer                    | `50:512` | Zoom Fit: 0° `50:280`, 45° `50:309`, 90° `50:338`, 135° `50:367`, 180° `50:396`, 225° `50:425`, 270° `50:454`, 315° `50:483` · Zoom 2x: 0° `63:514`, 45° `63:536`, 90° `63:558`, 135° `63:580`, 180° `63:602`, 225° `63:624`, 270° `63:646`, 315° `63:668` |

### Icons (`2:2`)

| Icon             | ID     | Icon            | ID        |
| ---------------- | ------ | --------------- | --------- |
| layout-dashboard | `2:8`  | check           | `2:83`    |
| package          | `2:14` | download        | `2:88`    |
| shopping-bag     | `2:19` | list-filter     | `2:93`    |
| truck            | `2:26` | tag             | `2:97`    |
| bar-chart        | `2:32` | info            | `2:102`   |
| users            | `2:38` | more-horizontal | `2:107`   |
| settings         | `2:42` | trending-up     | `2:111`   |
| help-circle      | `2:47` | trending-down   | `2:115`   |
| search           | `2:51` | calendar        | `2:121`   |
| bell             | `2:55` | smile           | `2:127`   |
| plus             | `2:59` | menu            | `13:1064` |
| x                | `2:63` | rotate-3d       | `46:170`  |
| chevron-down     | `2:66` | rotate-ccw      | `46:174`  |
| chevron-right    | `2:69` | rotate-cw       | `46:178`  |
| arrow-up-down    | `2:75` | zoom-in         | `63:332`  |
| alert-triangle   | `2:80` | zoom-out        | `63:337`  |

## Foundations (page `1:4`)

| Frame                                        | ID        | Local render                                                 |
| -------------------------------------------- | --------- | ------------------------------------------------------------ |
| Colour tokens                                | `18:1070` | `docs/figma/foundations-colour.png`                          |
| Typography                                   | `9:209`   | `docs/figma/foundations-typography.png`                      |
| Spacing · Radius · Elevation · Motion · Size | `9:244`   | `docs/figma/foundations-spacing-radius-elevation-motion.png` |

## Handoff (page `1:5`)

| Frame             | ID        | Local render             |
| ----------------- | --------- | ------------------------ |
| Developer handoff | `18:1283` | `docs/figma/handoff.png` |
