# Jadara Library (jadara-shelf)

Library borrowing website for Jadara University students: browse books, borrow for 14 days, track due dates and late fines (0.25 JOD/day).
Grid / List view, English / Arabic (book titles and authors are translated too).

Created By ALAA HIRZALLAH & YOUSEF OBIDAT

## Files
- `index.html`  - empty page that loads everything
- `js/books.js` - the book list (English + Arabic titles, copies, cover)
- `js/app.js`   - all the logic (texts, login, borrow/return, fines, screens)
- `css/style.css` - styling (grid + list cards, login, footer)
- `covers/`     - book cover images

Open `index.html` in a browser. Data is stored in the browser only (demo).

## Security tab

- Sign up and login with a password (PBKDF2-SHA256, random salt, 150,000 iterations)
- Login lock for 60 seconds after 5 failed attempts
- Auto sign-out after 15 minutes of inactivity
- Loan records are validated on every read (fixed 14 day period, no duplicates, no overbooking)
- Content Security Policy and no-referrer policy in index.html
- Security tab: change profile picture and change password
- My Borrowings shows the fine policy, and a warning when a book is overdue

Limit: data still lives in the browser (localStorage). Real server side enforcement needs Firebase Auth and Firestore rules.
