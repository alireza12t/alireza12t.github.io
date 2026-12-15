# Design system

The look of [alireza12t.github.io](https://alireza12t.github.io), version 2. The live values are the variables at the top of `styles.css`. If a value here and there ever differ, `styles.css` wins and this file needs a fix.

## Idea

The colours come from the Ganjineh app icon, which is drawn like a Persian carpet: carpet red, deep blue, white and a little gold. Red says hello, blue holds the work, white is for reading. The flower from the icon is the logo.

The top of the home page shows the three things on offer in one picture: a website, an automation and an app, joined by a single gold line. Everything in it is real. The site is MonFrigo's, the app is Ganjineh, and the steps are what the booking page does.

## Colour

### Light

| Name | Variable | Value | Use |
| --- | --- | --- | --- |
| Carpet red | `--red`, `--field` | `#B3222E` | Page tops, contact, main accent |
| Deep red | `--red-deep` | `#911823` | Pressed and hover red |
| Carpet blue | `--blue`, `--deep` | `#16224D` | Apps section, footer, outlines |
| Gold | `--gold` | `#F0B440` | The line in the top picture, the flower, focus ring on colour |
| White | `--bg` | `#FFFFFF` | Reading background |
| Ink | `--text` | `#16203F` | Text |
| Quiet ink | `--muted` | `#535B77` | Dates and small notes |
| Rule | `--line` | `#D9DCE8` | Dividers |
| Panel | `--panel` | `#F1F2F8` | Open days in the calendar, empty picture frames |
| Link red | `--link` | `#A51C28` | Links on white |

### Dark

| Variable | Value |
| --- | --- |
| `--field` | `#7F1520` |
| `--deep` | `#070B20` |
| `--bg` | `#0D1330` |
| `--text` | `#EEF0FA` |
| `--muted` | `#B1B8D3` |
| `--line` | `#2B3561` |
| `--panel` | `#161F45` |
| `--link` | `#FF9C98` |

### App cards

| Card | Light | Dark |
| --- | --- | --- |
| Featured app | `#2B4390` | `#1F3276` |
| Other apps | `#26346A` | `#151E46` |

Gold is never text on white. It doesn't have enough contrast.

## Type

- **Archivo** (variable) for everything in English and French. Headings are weight 800 at 112% width, body is 400 at normal width.
- **Vazirmatn** for Persian.
- Body is 17px. Nothing readable goes under 16px, except the small labels inside the top picture.
- Headings scale with the screen: page title 33 to 52px, section title 30 to 46px, item title 21 to 26px.

## Layout

- Content is at most 1240px wide, with 20px or 5% at the sides.
- Corners are 14px on cards and pictures, 10px on buttons.
- Everything you can tap is at least 44px tall.
- Lists such as jobs and services are rows with a thin rule, not boxes. Boxes are only for apps.

## A touch of glass

Liquid Glass is used in four small places, and only on top of colour:

1. The menu bar
2. The open time buttons on the home page
3. The automation steps in the top picture
4. The rows on the links page

Each one is a light fill, a bright top edge and a thin inner outline. The menu bar also blurs what is behind it, and turns solid when the visitor asks for less transparency. Text blocks, cards and whole sections are never glass.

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
