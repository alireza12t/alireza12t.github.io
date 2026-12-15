# Design system

The look of [alireza12t.github.io](https://alireza12t.github.io), version 2. The live values are the variables at the top of `styles.css`. If a value here and there ever differ, `styles.css` wins and this file needs a fix.

## Idea

Yellow and black, the colours of Sepahan. Yellow opens the page and closes it, black holds the work, white is for reading. A light touch from the team's kits runs through it: a few faint diagonal strokes in the corners and a thin double trim line. No crest and no club logos. Keep it quiet, and never put a stroke behind text.

The top of the home page shows the three things on offer in one picture: a website, an automation and an app, joined by a single line. Everything in it is real. The site is MonFrigo's, the app is Ganjineh, and the steps are what the booking page does.

## Logo

An A whose crossbar is one long diagonal stroke, the same stroke as in the corners. Yellow on a black tile, or black on a yellow tile in dark mode. The files are `images/v2/icon.svg` for the browser tab and `images/v2/apple-touch-icon.png` for the phone home screen. The share picture, `images/og-card-v2.png`, is the dark home page at 1200 by 630.

## Colour

| Name | Variable | Light | Dark | Use |
| --- | --- | --- | --- | --- |
| Yellow | `--yellow` | `#FFCE00` | `#FFCE00` | Main colour, highlights, strokes on black |
| Page top | `--field` | `#FFCE00` | `#0A0A0A` | Page tops and contact |
| Black | `--deep` | `#111111` | `#0A0A0A` | Apps section and footer |
| Button | `--act` | `#111111` | `#FFCE00` | Main buttons, the chosen day |
| Background | `--bg` | `#FFFFFF` | `#161616` | Reading |
| Text | `--text` | `#141414` | `#F4F4F4` | Reading |
| Quiet text | `--muted` | `#595959` | `#B5B5B5` | Dates and small notes |
| Rule | `--line` | `#DEDEDE` | `#383838` | Dividers |
| Panel | `--panel` | `#F2F2F2` | `#242424` | Open days, empty picture frames |
| Link | `--link` | `#141414` | `#FFCE00` | Links, always underlined |
| Error | `--error` | `#B3261E` | `#FF9A90` | Form errors only |

Yellow is never text on white, because it can't be read. On white it's a highlight behind black text.

## Type

- **Archivo** (variable) for everything in English and French. Headings are weight 800 at 112% width, body is 400 at normal width.
- **Vazirmatn** for Persian.
- Both files are in `fonts/` and load from this site. They're free under the SIL Open Font License, and only hold Latin and Arabic letters to stay small.
- Body is 17px. Nothing readable goes under 16px, except the small labels inside the top picture.
- Headings scale with the screen: page title 33 to 52px, section title 30 to 46px, item title 21 to 26px.

## Layout

- Content is at most 1240px wide, with 20px or 5% at the sides.
- Corners are 18px on cards and pictures. Buttons and the menu bar are fully round.
- Everything you can tap is at least 44px tall.
- Lists such as jobs and services are rows with a thin rule, not boxes. Boxes are only for apps.

## A touch of glass

Liquid Glass is used on these parts, and nowhere else:

1. The menu bar
2. The open times and the second button on page tops
3. The automation steps in the top picture
4. The app cards
5. The rows on the links page

Each one has a see-through fill, a blur that makes the colour behind it stronger, a bright top edge and a soft shine from the corner. Glass only shows when something is behind it, so each piece sits over the strokes, the line or the page as it scrolls. Main buttons are solid, so the most important action is always the clearest thing on the screen.

The fill is never weaker than 54% in light or 66% in dark. Under that, text can get lost over the wrong background. Glass turns solid when the visitor asks for less transparency.

## Motion

Small and quick, and off when the visitor asks for less motion. Nothing moves by itself.

## Words

- Short, plain sentences. Say what it does.
- No dashes as punctuation. Use a comma or a full stop.
- Real facts only. No invented numbers, quotes or prices.
- Location is "Canada".

## Languages

English, French and Persian. Persian flips the whole page right to left, so spacing uses `inline-start` and `inline-end`, never left and right. App names and descriptions stay in English and are marked as English for screen readers.

## Checks before shipping

- Text contrast is at least 4.5 to 1 in light and dark.
- Every action works from the keyboard, with a visible focus ring.
- No sideways scrolling at 390, 768 and 1280px.
- Looks right in Persian.
