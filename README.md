<img src="icons/logo.svg" alt="Protractor Protector logo" width="96" height="96">

# Protractor Protector: On-Screen Protractor and Angle Measurer

Measure angles on any web page with a protractor you can move, resize and rotate, in full (360°) or half (0 to 180°). Students can screenshot their measurement, with their name, the angle and the time, as evidence of their work.

First published in 2021 (version 1.3, about 2,800 users), Protractor Protector is rebuilt here for Chrome’s current extension format (Manifest V3) as version 2.

## Features
### The protractor
- **Show it** by clicking the toolbar button, pressing **Alt+Shift+P**, right-clicking a page, or typing `angle` in the address bar.
- **Full or half:** a 360° protractor, or a 0 to 180° one with two scales, clockwise (outer) and anticlockwise (inner, in red), as on a real protractor.
- **Drawn as vector graphics,** with 1° ticks and labels every 10°, so it stays sharp at any size.
- **Move** it by dragging, **resize** it with the corner dot, and **rotate** it with the knob on top (hold Shift for 15° steps), the ±15° buttons or an exact angle.
- **Pin centre:** keeps the middle of the protractor on the same point of the page while you scroll, pan or zoom, so it stays on your reference point on a map, and rescales with the page. Dragging while pinned moves the pin. (Added in 2.1.0, after a reviewer's request.)
- **Bearing mode** (checkbox, off by default): relabels the dial for map work, 0° at the top (north) counting clockwise, with N/E/S/W letters and three-figure readings (045°). The big reading is arm 2's bearing, with its back bearing; rotate the protractor so its N lines up with the map's north. Also `angle bearing` in the address bar. (Added in 2.1.0.)
- **See-through** level, five **colours**, and **Lock in place**, which lets clicks go through to the page underneath.

### Measuring
- **Two measuring arms:** drag the yellow dots and read the angle between them at the centre. In full mode the reflex angle is shown too.
- **Precision of 1°, 0.5° or 0.1°,** so measurements are as exact as the task needs.

### Screenshots for assessment
- **Screenshot my measurement** captures the page with the protractor and the reading (the toolbar is left out).
- **An evidence page** adds a strip with the student’s name, the task, the angle, the website and the date and time. Download it as a PNG, or copy it into a document or Google Classroom.

### Address bar
| Type | What happens |
| --- | --- |
| `angle` | Show the protractor |
| `angle half` / `angle full` | Switch to the half or full protractor |
| `angle 45` | Set the arms 45° apart |
| `angle rotate 30` | Rotate the protractor by 30° |
| `angle bearing` | Bearing mode for maps (0° is north, clockwise) |
| `angle shot` | Screenshot the measurement |
| `angle off` | Hide it |

### Keyboard
With the protractor focused: arrows move it (Shift: 10 pixels), `[` and `]` rotate it (Shift: 15°), `+` and `−` resize it, `P` pins or unpins the centre, `B` toggles bearing mode. With an arm focused, the arrows change its angle by the chosen precision (Shift: ten times). Screen readers hear the reading and each change.

## Privacy
Protractor Protector runs only on the tab where you open it, and only after you click it, use its shortcut or type `angle`. It sends nothing anywhere. Screenshots are kept in this browser until you download or copy them. Display settings are saved on this device. See `PRIVACY.md`.

## Permissions
`activeTab` and `scripting` (show the protractor on the page you choose, and take its screenshot), `storage` (remember your settings) and `contextMenus` (the right-click menu). No access to other sites.

## Files
`manifest.json`, `background.js`, `overlay.js` (the protractor), `shot.html` and `shot.js` (the evidence page) and `icons/`.

## Licence

MIT — see [LICENSE](LICENSE).
