# Prayer Warriors Network Ministries: Website

A static website (plain HTML, CSS and JavaScript). There's no build step and nothing to install. Open `index.html` in a browser, or upload the folder to any static host (Netlify, GitHub Pages, cPanel, etc.).

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home: welcome, weekly rhythm, verse of the day, programmes, leadership, giving |
| `about.html` | History, vision & mission, core values, founder, photo gallery |
| `events.html` | Gatherings: weekly online schedule, monthly meetings, annual missions |
| `events-single.html` | Annual Evangelistic Mission details |
| `prayer.html` | Prayer request form, verse of the day, prayer guide, Scripture topics |
| `connect-group.html` | Get Involved: ministries, ways to serve, sign-up form, giving |
| `contact.html` | Contact details, contact form, map |
| `404.html` | "Page not found" page (most hosts use it automatically) |

## Folders

- `css/styles.css`: the whole design system. Colours, fonts and spacing are variables at the top (`:root`).
- `js/main.js`: all interactive features (menu, animations, verse of the day, next gathering, forms, copy buttons).
- `images/`: optimised photos (`.jpg` plus `.webp`) and the logo badge.
- `_archive/`: the original template files, earlier page versions and full-size original photos. Not used by the site. Keep or delete as you like, but don't upload it.

## Common edits

**Contact number, email, Google Meet link or form behaviour:** edit the `SITE` settings at the top of `js/main.js`.

**Meeting schedule:** the times are written in `events.html` and `index.html`. The "next gathering" logic is in `WEEKLY` / `DAILY` near the top of `js/main.js`. Update both if the schedule changes.

**Verse of the day:** add or change verses in the `VERSES` list in `js/main.js` (one verse per day, rotating).

**Header and footer:** these are repeated on every page. If you change a menu link or footer detail, change it in all 8 HTML files.

## How the forms work

Prayer requests, contact messages and sign-ups are **not stored on the website**. When a visitor submits a form, it is validated and then opens **WhatsApp** (to +254 742 644 651) or the visitor's **email app** (to denisariita123@gmail.com) with the message already written. The visitor presses *Send*.

To receive submissions directly instead (e.g. into an inbox or spreadsheet), create a free form endpoint at a service such as [Formspree](https://formspree.io) and paste its URL into `formEndpoint` in `js/main.js`. The forms will then submit in the background with loading, success and error messages.
