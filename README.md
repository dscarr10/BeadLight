# BeadLight

A pattern app for smart LED fuse bead boards whose Bluetooth name starts with `PDD_`. It works with 5mm and 2.6mm beads and any brand's color codes.

BeadLight is unofficial. It isn't affiliated with GeniusGift or any bead brand.

## What it does

- Turns photos, pixel art and pictures of bead patterns into patterns, from a file or the clipboard
- Edits the whole pattern: paint, fill, erase, replace one color with another, pan and zoom
- Shows your painting on the board as you go
- Matches 5mm beads (Artkal S, Perler, Hama Midi, MARD, Nabbi), 2.6mm beads (Artkal A, C and M, Perler Mini, Hama Mini, MARD) or your own color list
- Mixes several brands in one pattern for closer colors, and lists each color with its brand and that brand's code
- Fits common board sizes, or any size from 8 to 130 pegs a side. No smart board is needed to plan a pattern
- Lights each color on the board from your phone
- Saves patterns to the board, so its screen and buttons work without the phone
- Splits large designs into sections, up to 640 pegs a side
- Resizes a design to use fewer or more boards, always working from the original so no detail is lost by going back
- Keeps a gallery, and counts beads down when you finish a pattern
- Loads patterns other people have shared

## Use it

Open the site in Chrome on Android, or on a computer with Bluetooth. Close the board's original app first, then tap **Connect board**. Chrome only allows Bluetooth on `https://` pages.

Your gallery and bead counts stay on your device. Use **Back up**, or choose a folder, to keep a file copy.

The **Make** tab has three steps: **Set up** the image, colors and size, **Edit** the beads, then **Build** it on the board. When a known board connects, BeadLight sets its size and locks that choice. Test lights and board messages are in **Settings**.

### Buttons on the 29 × 29 GeniusGift board

| Button | What it does |
|---|---|
| Left, twice | Start bead mode |
| Right, twice | Leave bead mode |
| Left or right, once | Previous or next color in bead mode, or pattern outside it |
| Up | Brightness (hold for power) |
| Bottom, twice | Set the timer, in hours |
| Bottom, once | Start the timer |

### Sprite sheets

Open **Sprites** and load a sheet. BeadLight finds the background, splits the rest into objects, and undoes any enlargement so one sprite pixel becomes one bead.

1. Choose objects and add them to the scene. Each one becomes a layer.
2. Drag, resize, flip, turn and reorder the layers. Drag a corner to resize, holding Shift to keep proportions. Ctrl+click or drag a box to choose several, then Ctrl+G to group them and Ctrl+Shift+G to ungroup.
3. Choose **Make bead pattern**.

If objects aren't split correctly, change the joining distance, join pieces by hand, cut out a box, or set the background color. No sprite sheets are included. The sheet and scene stay in your browser.

### On a computer

Windows wider than 1000 pixels get a layout with the pattern and its colors side by side. You can drop an image on the page or paste one with Ctrl+V.

| Keys | What they do |
|---|---|
| V, B, G, E, I | Move, paint, fill, erase, pick |
| + and -, or scroll | Zoom |
| 0 | Fit the pattern to the window |
| Drag with the right button | Move the pattern with any tool |
| Ctrl+Z, Ctrl+Y | Undo, redo |
| ← and → | Previous or next color while building |
| D | Tick the current color while building |

## Boards

| Board | Beads | Status |
|---|---|---|
| GeniusGift, 29 × 29 | 5mm | Tested, firmware 4.6 |
| 32 × 32 | Not known | Template, untested |
| 52 × 52 | 2.6mm | Template, untested |
| 78 × 78 | 2.6mm | Template, untested |
| 104 × 104 | 2.6mm | Template, untested |
| 130 × 130 | Not known | Template, untested |

The untested boards should use the same Bluetooth commands, but nobody has confirmed it. Saving patterns is the part most likely to fail. Boards whose name doesn't start with `PDD_` can't connect, though you can still plan patterns for them.

**Have one of these?** Connect it, try the lights and saving, then use **Settings → Report how it works**.

### Add or correct a board

Edit the `BOARDS` list near the top of the script in `index.html`:

```js
{id:"geniusgift-5mm-29", name:"GeniusGift 5mm, 29 × 29", pegs:29, bead:"5", code:4, holds:30, chunk:12288, tested:true}
```

| Field | Meaning |
|---|---|
| `pegs` | Pegs along one side |
| `bead` | `"5"`, `"2.6"`, or `null` if not known |
| `code` | Size code the board sends when it connects. It's in **Settings**, in the board messages: the fifth byte of the reply starting `09 00 01 80` |
| `holds` | How many saved patterns fit, or `null` if not known |
| `chunk` | Most bytes the board takes in one message when saving |
| `tested` | `true` once someone has used BeadLight on a real one |

## Share a pattern

1. Save the pattern to your gallery.
2. Tap **Share**, then **Submit on GitHub**.
3. Propose the new file. It appears for everyone once it's approved.

Only share designs you made or have permission to share.

## Set up your own copy

1. Put these files in a public repository, on a branch called `main`.
2. In **Settings → Pages**, set the source to **GitHub Actions**.
3. In **Actions**, run **Site and pattern library** if it hasn't already run.

## Notes on the 29 × 29 board

- It reports board size code `4`.
- It holds 30 patterns, even simple ones. BeadLight saves larger designs in parts.
- In the peg drawing command, byte 4 is a mirror setting. `0` is normal, and `2` also draws every peg flipped top to bottom.
- Its screen showed MARD's letters but not `S`, and drew numbers of 100 or more incorrectly. BeadLight gives those colors a short code.

## Credits

- Bluetooth notes: [pixdot-protocol](https://github.com/oxyroid/pixdot-protocol) (Apache-2.0)
- Color data: [beadcolors](https://github.com/maxcleme/beadcolors) (MIT, license included in `index.html`)

If BeadLight helped you, you can [buy me a coffee](https://buymeacoffee.com/dscarr10).
