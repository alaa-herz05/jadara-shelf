<p align="center">
  <img src="docs/logo.png" alt="Jadara University logo" width="150">
</p>

<h1 align="center">Jadara Library</h1>

<p align="center">
  A bilingual library borrowing website for Jadara University students.<br>
  Browse the catalog, borrow a book for 14 days, and track due dates and late fines.
</p>

<p align="center">
  <b>Cloud Computing (507333)</b> &nbsp;|&nbsp; PaaS Project &nbsp;|&nbsp; Jadara University
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-e34f26?style=flat-square&logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572b6?style=flat-square&logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-f7df1e?style=flat-square&logo=javascript&logoColor=black">
  <img alt="GitHub Pages" src="https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-222?style=flat-square&logo=github&logoColor=white">
  <img alt="Languages" src="https://img.shields.io/badge/Languages-English%20%7C%20Arabic-0070cc?style=flat-square">
</p>

<p align="center">
  <img src="docs/screenshots/catalog.png" alt="Catalog page" width="800">
</p>

---

## Table of contents

1. [Overview](#overview)
2. [Features](#features)
3. [Screenshots](#screenshots)
4. [Tech stack](#tech-stack)
5. [Project structure](#project-structure)
6. [Getting started](#getting-started)
7. [Deployment](#deployment)
8. [Security](#security)
9. [Testing](#testing)
10. [Known limitations](#known-limitations)
11. [Roadmap](#roadmap)
12. [Authors](#authors)

## Overview

Jadara Library lets a student create an account, search a catalog of 50 books (English and Arabic titles), borrow a book, and see exactly when it is due. Each loan lasts **14 days**. A book returned late is charged **0.25 JOD for every late day**, and the borrowing page warns the student while a fine is building up.

The application is plain HTML, CSS and JavaScript with no framework and no build step, so it can be hosted on any static host such as GitHub Pages.

## Features

**Catalog**
- 50 books with cover images and English and Arabic titles and authors
- Search by title or author in either language
- Sort by title (A to Z, Z to A) or author, and filter to available books only
- Grid and list views
- Live copy counter on every book, and borrowing is blocked when no copies are left

**Borrowing**
- Borrow for 14 days and return at any time
- One copy of each book per student
- Due dates, days left, days late and fines calculated automatically
- Fine policy on the My Borrowings page, and a red warning with the current fine when a book is overdue

**Accounts and security**
- Sign up, log in and log out with a university ID and password
- Passwords stored as salted PBKDF2 hashes
- Login lock after repeated failures, and automatic sign-out after inactivity
- Security page to change the password and the profile picture
- Each student sees and returns only their own loans

**Interface**
- Full English and Arabic support, including right to left layout
- Responsive design that works on phones, tablets and desktops

## Screenshots

| Login | My Borrowings with overdue warning |
| :---: | :---: |
| <img src="docs/screenshots/login.png" alt="Login page" width="400"> | <img src="docs/screenshots/borrowings.png" alt="My Borrowings page" width="400"> |

| Security page | Arabic interface |
| :---: | :---: |
| <img src="docs/screenshots/security.png" alt="Security page" width="400"> | <img src="docs/screenshots/arabic.png" alt="Arabic interface" width="400"> |

<p align="center">
  <img src="docs/screenshots/mobile.png" alt="Mobile layout" width="220"><br>
  <sub>Phone layout (375 px wide)</sub>
</p>

## Tech stack

| Layer | Technology |
| --- | --- |
| Markup and styling | HTML5, CSS3 (grid, flexbox, custom properties) |
| Logic | Vanilla JavaScript (ES2020) |
| Password hashing | Web Crypto API, PBKDF2-SHA256 |
| Data storage | Browser `localStorage` |
| Hosting | GitHub Pages |
| Testing | Playwright (Chromium) |

## Project structure

```
jadara-shelf-main/
├── index.html          Empty page that loads everything and sets the Content Security Policy
├── css/
│   └── style.css       Layout, cards, login, Security page, fine notices
├── js/
│   ├── books.js        The book list (titles, authors, copies, cover)
│   └── app.js          Texts, accounts, login, borrowing, fines, screens
├── covers/             Book cover images
├── images/             University logo and favicon
└── docs/               README logo and screenshots
```

## Getting started

No installation is needed. Because passwords are hashed with the Web Crypto API, the site must be opened from `https://` or `localhost`, not by double clicking `index.html`.

```bash
git clone <repository-url>
cd jadara-shelf-main

# any static server works, for example:
python3 -m http.server 8000
```

Then open <http://localhost:8000> in a browser, choose **Create a new account**, and sign up with a full name, a university ID of 6 to 12 digits, and a password of at least 8 characters.

## Deployment

The site is published with GitHub Pages:

1. Push the project to a GitHub repository.
2. Open **Settings**, then **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and the `/ (root)` folder, and save.
4. GitHub publishes the site at `https://<username>.github.io/<repository>/`.

## Security

| Protection | How it works |
| --- | --- |
| Password hashing | PBKDF2-SHA256, random 16 byte salt, 150,000 iterations. The plain password is never saved |
| Generic login errors | A wrong password and an unknown ID show the same message |
| Login lock | 5 failed attempts lock the ID for 60 seconds |
| Session timeout | Automatic sign-out after 15 minutes without activity |
| Access to own data | Loans are filtered by the logged in user, and a loan can only be returned by its owner |
| Loan record checks | Records with a wrong format, an unknown book, a due date that is not exactly 14 days after the start, duplicates, or more loans than copies are dropped on every read |
| Input escaping | All user text is escaped before it is placed in the page |
| Profile picture | Only PNG, JPG, WEBP and GIF files are accepted, then cropped and re-encoded as a 128 px JPEG |
| Browser policies | Content Security Policy and no-referrer policy in `index.html` |

## Testing

The behavior was checked with 35 automated browser tests (Playwright on Chromium) that cover sign up, login, the login lock, session timeout, borrowing, returning, fines, search, Arabic layout, password change, profile picture, input escaping, edited browser storage and a phone sized screen.

**34 of 35 tests pass.** The failing test adds a well formed loan for another student directly in the browser's developer tools, and the app accepts it. See the limitations below.

## Known limitations

This version stores everything in the browser's `localStorage`, so:

- There is no cloud database. Accounts and loans exist only in the browser where they were created and do not sync between devices.
- Access rules run in JavaScript. A person who opens the browser's developer tools can still edit stored data, including the session and the login lock counter.
- Fines use the clock of the device.

Stopping these completely needs rules that run on a server, which is the goal of the roadmap below.

## Roadmap

- [ ] Move authentication to Firebase Authentication (email and password)
- [ ] Store books and loans in Cloud Firestore
- [ ] Deploy Firestore security rules so each user can read and delete only their own loans
- [ ] Update copy counts with Firestore transactions so two students cannot take the last copy at the same time
- [ ] Repeat the test plan against the Firebase version

## Authors

**ALAA HIRZALLAH** (202410590) and **YOUSEF OBIDAT** (202410138)

Cloud Computing, Course 507333, Jadara University.
