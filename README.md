# alireza12t.github.io

The website of Alireza Toghiani, a senior software engineer (iOS) in Canada who is open to full-time roles and freelance work: apps, websites and automation workflows.

[Visit the site](https://alireza12t.github.io) · [Book a call](https://alireza12t.github.io/booking.html) · [Email](mailto:alireza.toghiani@icloud.com)

![The top of the site in black and yellow, with a website, an automation and an app joined by a line](images/og-card-v2.png)

## Contents

<!-- toc:start (written by scripts/readme_toc.py, don't edit by hand) -->
- [What it does](#what-it-does)
- [How it's built](#how-its-built)
  - [Pages](#pages)
  - [Folders](#folders)
- [Run it on your computer](#run-it-on-your-computer)
- [Change something](#change-something)
  - [Text](#text)
  - [Apps and GitHub projects](#apps-and-github-projects)
  - [Styles and scripts](#styles-and-scripts)
  - [Open hours](#open-hours)
- [Design](#design)
- [Search and AI assistants](#search-and-ai-assistants)
- [Booking](#booking)
- [Tests](#tests)
- [Automatic jobs](#automatic-jobs)
- [Release](#release)
- [Contact](#contact)
<!-- toc:end -->

## What it does

- Says what I can build, and shows real work for each service
- Takes bookings for a 30 minute Google Meet call, with open times in the visitor's own time zone
- Shows my apps, projects with code on GitHub, experience and running
- Reads in English, French and Persian, in light and dark mode
- Gives search engines and AI assistants clear facts to work with

## How it's built

Plain HTML, CSS and JavaScript on GitHub Pages. No framework and no build step: what's in the repo is what gets served.

Booking is the one part with a server. It's a small AWS Lambda in Python, with DynamoDB for the booked times and Google Calendar for the events and Meet links.

### Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| Work | `projects.html` |
| Experience, skills, education | `experience.html` |
| About | `about.html` |
| Contact | `contact.html` |
| Book a call | `booking.html` |
| Personal | `personal/index.html` |
| Link list for social profiles | `links/index.html` |
| Not found | `404.html` |
| MonFrigo app site, on the same design | `MonFrigo/` |

`skills.html`, `education.html` and `achievements.html` only forward to the experience page, so old links keep working.

### Folders

| Path | What's in it |
| --- | --- |
| `styles.css` | All the styles for the pages above |
| `script.js` | Translations, theme and language, the apps and GitHub projects lists |
| `booking.js` | Open times on the home page and the booking page |
| `fonts/` | Archivo and Vazirmatn, served from this site |
| `images/` | Pictures, app icons and screenshots |
| `lambda/` | The booking server and its tests |
| `scripts/` | Calendar sync, holidays and the README contents |
| `tests/` | Checks for links, pictures, translations and data |
| `.github/workflows/` | Automatic jobs |
| `DESIGN.md` | The full design system |

## Run it on your computer

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. The booking server only answers the live site, so a local copy shows every open hour, taken or not, and can't book.

## Change something

### Text

Every piece of text has a key, such as `hero_title`. Change it in the page's HTML for English, and in the `translations` block in `script.js` for all three languages. A test fails if a language is missing a key.

### Apps and GitHub projects

Add one object to `APPS` or `OPEN_SOURCE` in `script.js`. The comments above each list explain the fields.

### Styles and scripts

Pages load `styles.css`, `script.js` and `booking.js` with a date at the end, like `styles.css?v=20261215`. Change the date in every page when you change the file, so visitors don't keep an old copy.

### Open hours

Edit `weeklyAvailability` in `availabilities.json`. To block days off, run the **Add Holiday** workflow. Calendar events block their own times once a day.

## Design

Yellow and black, with white for reading and a touch of Liquid Glass.

| | Light | Dark | Use |
| --- | --- | --- | --- |
| Page tops | `#FFCE00` | `#0A0A0A` | Page tops and contact |
| Black | `#111111` | `#0A0A0A` | Apps and footer |
| Buttons | `#111111` | `#FFCE00` | Main buttons |
| Background | `#FFFFFF` | `#161616` | Reading |
| Text | `#141414` | `#F4F4F4` | Reading |
| Links | `#141414` | `#FFCE00` | Links, always underlined |

Type is Archivo, with Vazirmatn for Persian. Type sizes, spacing, the glass rules and the writing rules are in [DESIGN.md](DESIGN.md).

## Search and AI assistants

- `llms.txt` is a short summary for AI assistants, and `llms-full.txt` has the full services, experience and answers to common questions.
- The home page has structured data for the person, the freelance services and the booking link.
- `robots.txt` lets every crawler in, AI ones included.
- `sitemap.xml` lists the pages that should be found. `trips/` and `unfold-studio.html` are marked noindex, because they aren't for visitors.

When a job, a service or the location changes, update the two `llms` files with the page.

## Booking

1. The page reads the open hours from `availabilities.json`.
2. It asks the Lambda which times are taken, and shows the rest in the visitor's time zone.
3. The Lambda saves the time so nobody else can take it and makes the calendar event with a Meet link. Google sends the invite.

If two people pick the same time, the second one sees it's taken and gets the updated list. Server setup is in [lambda/SETUP.md](lambda/SETUP.md).

## Tests

```bash
pip install pytest
python3 -m pytest tests lambda/test_handler.py
```

They also run on every pull request and every push to `master`.

## Automatic jobs

| Workflow | When | What it does |
| --- | --- | --- |
| Tests | Pull requests and pushes to `master` | Runs the tests above |
| Sync Calendar Availability | Every day | Blocks times that are busy in the calendar |
| Update Running Dashboard | Every day | Refreshes the running data |
| MonFrigo Health Check | Twice an hour | Checks the MonFrigo server |
| Add Holiday | By hand | Blocks days off |
| Update README contents | When this file changes | Rewrites the contents list at the top |
| Notify on failure | When a job fails | Sends a message |

## Release

Merging to `master` puts the site live. `release.sh` runs the tests, then makes a tag and a GitHub release:

```bash
./release.sh v1.2.3 "What changed"
```

## Contact

- [Book a call](https://alireza12t.github.io/booking.html)
- [alireza.toghiani@icloud.com](mailto:alireza.toghiani@icloud.com)
- [LinkedIn](https://www.linkedin.com/in/alireza12t)
- [YouTube @DevMvRick](https://www.youtube.com/@DevMvRick)
