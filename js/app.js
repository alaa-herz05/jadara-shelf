// ============================================================
//  Jadara Library - app.js
//  Created By ALAA HIRZALLAH & YOUSEF OBIDAT
//
//  How it works:
//   1. TEXT      -> all interface words in English + Arabic
//   2. STATE     -> what the page is showing right now
//   3. LOANS     -> borrow / return / due dates / fines (saved in the browser)
//   4. HTML      -> functions that build the screens
//   5. render()  -> draws the correct screen again after any change
// ============================================================


// ---------- 1. TEXT (English / Arabic) ----------

const TEXT = {
  en: {
    appName: "Jadara Library", otherLang: "عربي",
    loginTitle: "Login", welcome: "Welcome", name: "Full name", uid: "University ID", signIn: "Sign in",
    errName: "Please enter your full name.", errId: "University ID must be 6–12 digits.",
    signOut: "Sign out", student: "Student",
    catalog: "Catalog", mine: "My Borrowings",
    borrowedByMe: "Borrowed by me", overdue: "Overdue", fines: "Outstanding fines",
    search: "Search title or author...", grid: "Grid", list: "List",
    sortFilter: "Sort and Filter", sortBy: "Sort by", sortAZ: "Title (A–Z)", sortZA: "Title (Z–A)",
    sortAuthor: "Author (A–Z)", onlyAvailable: "Available only",
    showing: "Showing", of: "of", results: "results.",
    available: "available", stAvailable: "Available", stMine: "Borrowed by you",
    stTaken: "Not available", stOverdue: "Overdue",
    borrowedOn: "Borrowed on", due: "Due", fine: "Fine", daysLeft: "days left", daysLate: "days late",
    borrow: "Borrow (14 days)", return: "Return",
    noLoans: "You have no borrowed books.", noMatch: "No books found.",
    demoNote: "Demo data stored in this browser only. Cloud database comes next.",
    finePolicy: "Fine: 0.25 JOD per late day (a proposed project rule, not an official university policy).",
    demoClock: "Demo clock", today: "Today", days: "days", currency: "JOD"
  },
  ar: {
    appName: "مكتبة جدارا", otherLang: "English",
    loginTitle: "الدخول", welcome: "أهلاً وسهلاً", name: "الاسم الكامل", uid: "الرقم الجامعي", signIn: "تسجيل الدخول",
    errName: "يرجى إدخال الاسم الكامل.", errId: "الرقم الجامعي يجب أن يكون من 6 إلى 12 رقماً.",
    signOut: "خروج", student: "طالب",
    catalog: "الكتب", mine: "كتبي المستعارة",
    borrowedByMe: "مستعارة مني", overdue: "متأخرة", fines: "الغرامات المستحقة",
    search: "ابحث بالعنوان أو المؤلف...", grid: "شبكة", list: "قائمة",
    sortFilter: "الترتيب والتصفية", sortBy: "ترتيب حسب", sortAZ: "العنوان (أ–ي)", sortZA: "العنوان (ي–أ)",
    sortAuthor: "المؤلف", onlyAvailable: "المتاحة فقط",
    showing: "عرض", of: "من", results: "نتيجة.",
    available: "متاح", stAvailable: "متاح", stMine: "مستعار من قبلك",
    stTaken: "غير متاح", stOverdue: "متأخر",
    borrowedOn: "تاريخ الاستعارة", due: "موعد الإرجاع", fine: "الغرامة", daysLeft: "يوم متبقي", daysLate: "يوم تأخير",
    borrow: "استعارة (14 يوماً)", return: "إرجاع",
    noLoans: "لا توجد كتب مستعارة.", noMatch: "لا توجد كتب مطابقة.",
    demoNote: "بيانات تجريبية مخزنة في هذا المتصفح فقط. قاعدة البيانات السحابية في الخطوة القادمة.",
    finePolicy: "الغرامة: 0.25 دينار لكل يوم تأخير (قاعدة مقترحة للمشروع وليست سياسة رسمية للجامعة).",
    demoClock: "ساعة العرض التجريبي", today: "اليوم", days: "يوم", currency: "دينار"
  }
};


// ---------- 2. STATE + BROWSER STORAGE ----------

const DAY = 24 * 60 * 60 * 1000;   // one day in milliseconds
const LOAN_DAYS = 14;              // how long a book can be borrowed
const FINE_PER_DAY = 0.25;         // JOD per late day

// Read / write values in the browser (localStorage)
function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch (e) { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

// Everything the screen depends on
const state = {
  lang: load("jl_lang", "en"),     // "en" or "ar"
  user: load("jl_user", null),     // { name, id } or null when logged out
  view: load("jl_view", "grid"),   // "grid" or "list"
  tab: "catalog",                  // "catalog" or "mine"
  query: "",                       // search box text
  onlyAvailable: false,
  sort: "az",                      // "az" | "za" | "author"
  showFilter: false
};

// Change the state, remember the important parts, and redraw
function update(changes) {
  Object.assign(state, changes);
  save("jl_lang", state.lang);
  save("jl_view", state.view);
  save("jl_user", state.user);
  render();
}

const t = key => TEXT[state.lang][key];   // t("borrow") -> text in current language

// Make user-typed text safe to put inside HTML
const esc = text => String(text).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));


// ---------- 3. LOANS, DATES AND FINES ----------

// A loan looks like: { bookId, userId, borrowedAt, dueAt }
const getLoans = () => load("jl_loans", []);
const myLoans = () => getLoans().filter(loan => loan.userId === state.user.id);
const myLoan = book => myLoans().find(loan => loan.bookId === book.id);
const copiesLeft = book => book.copies - getLoans().filter(loan => loan.bookId === book.id).length;

// "Today" (the demo clock can move it forward to test late fines)
const now = () => Date.now() + load("jl_offset", 0) * DAY;
const dayStart = ms => { const d = new Date(ms); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); };

const daysLeft = loan => Math.round((dayStart(loan.dueAt) - dayStart(now())) / DAY);
const daysLate = loan => Math.max(0, -daysLeft(loan));

const formatDate = ms => new Date(ms).toLocaleDateString(state.lang === "ar" ? "ar-JO" : "en-GB");
const money = amount => amount.toFixed(2) + " " + t("currency");

function borrowBook(id) {
  const book = BOOKS.find(b => b.id === id);
  if (copiesLeft(book) < 1 || myLoan(book)) return;
  const loan = { bookId: id, userId: state.user.id, borrowedAt: now(), dueAt: now() + LOAN_DAYS * DAY };
  save("jl_loans", [...getLoans(), loan]);
  render();
}

function returnBook(id) {
  save("jl_loans", getLoans().filter(loan => !(loan.bookId === id && loan.userId === state.user.id)));
  render();
}

function setDemoDays(days) {
  save("jl_offset", +days);
  render();
}


// ---------- 4. LOGIN ----------

function login() {
  const name = document.getElementById("name").value.trim();
  const id = document.getElementById("uid").value.trim();
  const error = document.getElementById("error");

  if (name.length < 3) { error.textContent = t("errName"); return; }
  if (!/^\d{6,12}$/.test(id)) { error.textContent = t("errId"); return; }

  update({ user: { name, id } });
}


// ---------- 5. SCREENS (HTML) ----------

// One book card. The same HTML is used for Grid and List - CSS makes the difference.
function bookCard(book) {
  const { title, author } = book[state.lang];
  const loan = myLoan(book);
  const left = copiesLeft(book);
  const late = loan ? daysLate(loan) : 0;

  // status = [css class, text]
  let status = ["av", t("stAvailable")];
  if (loan) status = late ? ["od", t("stOverdue")] : ["me", t("stMine")];
  else if (left < 1) status = ["ot", t("stTaken")];

  // small text under the status
  let details = `${left} ${t("available")}`;
  if (loan) {
    details = `${t("borrowedOn")}: ${formatDate(loan.borrowedAt)}<br>
               ${t("due")}: <b>${formatDate(loan.dueAt)}</b><br>` +
      (late
        ? `<span class="late">${late} ${t("daysLate")} · ${t("fine")}: ${money(late * FINE_PER_DAY)}</span>`
        : `${daysLeft(loan)} ${t("daysLeft")}`);
  }

  const button = loan
    ? `<button class="btn red" onclick="returnBook('${book.id}')">${t("return")}</button>`
    : `<button class="btn" ${left < 1 ? "disabled" : ""} onclick="borrowBook('${book.id}')">${t("borrow")}</button>`;

  return `
    <div class="book ${loan ? "mine" : ""}">
      <div class="cover">
        <img src="covers/${book.cover}.jpg" alt="${esc(title)}" loading="lazy">
        <span class="stock">${left}/${book.copies}</span>
      </div>
      <div class="info">
        <b class="title" title="${esc(title)}">${esc(title)}</b>
        <span class="author">${esc(author)}</span>
        <span class="chip ${status[0]}">${status[1]}</span>
        <small>${details}</small>
      </div>
      <div class="action">${button}</div>
    </div>`;
}

// Apply search + filters + sorting
function visibleBooks() {
  const q = state.query.trim().toLowerCase();
  const sortBy = state.sort === "author" ? "author" : "title";
  const direction = state.sort === "za" ? -1 : 1;

  return BOOKS
    .filter(b => (b.en.title + b.en.author + b.ar.title + b.ar.author).toLowerCase().includes(q))
    .filter(b => !state.onlyAvailable || copiesLeft(b) > 0)
    .filter(b => state.tab === "catalog" || myLoan(b))
    .sort((a, b) => direction * a[state.lang][sortBy].localeCompare(b[state.lang][sortBy], state.lang));
}

// Draw only the book list (used while typing in the search box)
function renderBooks() {
  const books = visibleBooks();
  const total = state.tab === "catalog" ? BOOKS.length : myLoans().length;
  const emptyText = state.tab === "mine" && !total ? t("noLoans") : t("noMatch");

  document.getElementById("count").textContent = `${t("showing")} ${books.length} ${t("of")} ${total} ${t("results")}`;
  document.getElementById("books").innerHTML = books.length
    ? `<div class="${state.view}">${books.map(bookCard).join("")}</div>`
    : `<p class="empty">${emptyText}</p>`;
}

function loginHTML() {
  const radio = (code, label) =>
    `<label><input type="radio" name="lang" ${state.lang === code ? "checked" : ""} onchange="update({lang:'${code}'})"> ${label}</label>`;

  return `
    <div class="login-wrap">
      <div class="login-card">
        <div class="login-head">
          <div><h2>${t("loginTitle")}</h2><p>${t("welcome")}</p></div>
          <img src="images/logo.png" alt="">
        </div>
        <div class="login-body">
          <label>${t("name")}</label>
          <input type="text" id="name" autocomplete="name">
          <label>${t("uid")}</label>
          <input type="text" id="uid" inputmode="numeric" onkeydown="if(event.key==='Enter')login()">
          <div class="radios">${radio("en", "English")}${radio("ar", "العربية")}</div>
          <div class="error" id="error"></div>
          <button class="btn big" onclick="login()">👤 ${t("signIn")}</button>
        </div>
      </div>
    </div>`;
}

function mainHTML() {
  const loans = myLoans();
  const overdue = loans.filter(loan => daysLeft(loan) < 0).length;
  const fines = loans.reduce((sum, loan) => sum + daysLate(loan) * FINE_PER_DAY, 0);
  const initials = state.user.name.split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();
  const isCatalog = state.tab === "catalog";

  const tab = (name, label) => `<button class="tab ${state.tab === name ? "on" : ""}" onclick="update({tab:'${name}'})">${label}</button>`;
  const viewBtn = (name, icon, label) => `<button class="${state.view === name ? "on" : ""}" onclick="update({view:'${name}'})">${icon} ${label}</button>`;
  const sortOption = (value, label) => `<option value="${value}" ${state.sort === value ? "selected" : ""}>${label}</option>`;

  const filterPanel = !state.showFilter ? "" : `
    <div class="filters">
      <label>${t("sortBy")}
        <select onchange="update({sort:this.value})">
          ${sortOption("az", t("sortAZ"))}${sortOption("za", t("sortZA"))}${sortOption("author", t("sortAuthor"))}
        </select>
      </label>
      <label>
        <input type="checkbox" ${state.onlyAvailable ? "checked" : ""} onchange="update({onlyAvailable:this.checked})">
        ${t("onlyAvailable")}
      </label>
    </div>`;

  return `
    <header class="top">
      <img src="images/logo.png" alt="Jadara Library">
      ${tab("catalog", t("catalog"))}
      ${tab("mine", `${t("mine")} (${loans.length})`)}
      <span class="spacer"></span>
      <button class="btn out" onclick="update({lang:'${state.lang === "en" ? "ar" : "en"}'})">🌐 ${t("otherLang")}</button>
      <div class="user">
        <span class="avatar">${esc(initials)}</span>
        <div class="who">${esc(state.user.name)}<small>${esc(state.user.id)} · ${t("student")}</small></div>
      </div>
      <button class="btn out" onclick="update({user:null, tab:'catalog'})">${t("signOut")}</button>
    </header>

    <main class="page">
      <h1>${isCatalog ? t("catalog") : t("mine")}</h1>
      <p class="summary">
        ${t("borrowedByMe")}: <b>${loans.length}</b> · ${t("overdue")}: <b>${overdue}</b> · ${t("fines")}: <b>${money(fines)}</b>
      </p>

      <input class="search" placeholder="${t("search")}" value="${esc(state.query)}"
             oninput="state.query = this.value; renderBooks()">

      <div class="bar">
        <span id="count"></span>
        <div class="controls">
          <div class="seg">${viewBtn("grid", "▦", t("grid"))}${viewBtn("list", "☰", t("list"))}</div>
          <button class="link-btn" onclick="update({showFilter:!state.showFilter})">⇅ ${t("sortFilter")}</button>
        </div>
      </div>

      ${filterPanel}
      <div id="books"></div>
    </main>`;
}

// Footer: demo notes + demo clock + credits
function footerHTML() {
  const options = [0, 14, 15, 16, 20, 30].map(days =>
    `<option value="${days}" ${load("jl_offset", 0) === days ? "selected" : ""}>${days ? `+${days} ${t("days")}` : t("today")}</option>`
  ).join("");

  return `
    <footer class="footer">
      <p>${t("demoNote")}</p>
      <p>${t("finePolicy")}</p>
      <p>${t("demoClock")}: <select onchange="setDemoDays(this.value)">${options}</select></p>
      <p class="credit">Created By <b>ALAA HIRZALLAH</b> &amp; <b>YOUSEF OBIDAT</b></p>
    </footer>`;
}


// ---------- 6. DRAW THE PAGE ----------

function render() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.title = t("appName");

  document.getElementById("app").innerHTML = (state.user ? mainHTML() : loginHTML()) + footerHTML();
  if (state.user) renderBooks();
}

render();
