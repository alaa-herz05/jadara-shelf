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
    currency: "JOD",
    password: "Password", confirmPw: "Confirm password", signUp: "Create account", createAcc: "Create a new account",
    haveAcc: "Already have an account? Sign in", noAcc: "New here? Create an account",
    errPw: "Password must be at least 8 characters.", errMatch: "Passwords do not match.",
    errWrong: "Wrong university ID or password.", errExists: "An account with this ID already exists.",
    errLocked: "Too many failed attempts. Try again in", seconds: "seconds.", errNoCrypto: "This browser cannot protect passwords. Use a modern browser over HTTPS.",
    sessExpired: "You were signed out after 15 minutes of inactivity.",
    security: "Security", secSub: "Your account and how this site protects your data.",
    secSession: "Session", secUser: "Signed in as", secSince: "Signed in at", secLast: "Last activity", secAuto: "Auto sign-out after 15 minutes without activity.",
    secStatus: "Protection status", on: "On", off: "Off",
    chkHttps: "Secure connection (HTTPS)", chkHash: "Passwords stored as salted PBKDF2 hashes", chkTimeout: "Session timeout (15 min)",
    chkLock: "Login lock after 5 failed attempts (60 s)", chkEsc: "Text is escaped before display (no script injection)", chkCsp: "Content Security Policy",
    chkLoans: "Loan records are checked on every read",
    secRules: "Access rules", rule1: "You can see and return only your own loans.", rule2: "You cannot borrow a book that has no copies left.",
    rule3: "You can hold one copy of each book at a time.", rule4: "Due dates are fixed at 14 days and cannot be edited.", rule5: "Other students' loans are never shown to you.",
    secAccount: "Account", curPw: "Current password", newPw: "New password", changePw: "Change password", pwChanged: "Password changed.",
    errCur: "Current password is wrong.", delAcc: "Delete my account", delConfirm: "Delete your account and all your loans? This cannot be undone.",
    secLimit: "Limit: this version keeps its data in your browser. A person with access to this browser's developer tools can still edit stored data. Server side rules (Firebase) are needed to stop that completely."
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
    currency: "دينار",
    password: "كلمة المرور", confirmPw: "تأكيد كلمة المرور", signUp: "إنشاء حساب", createAcc: "إنشاء حساب جديد",
    haveAcc: "عندك حساب؟ سجّل الدخول", noAcc: "جديد؟ أنشئ حساباً",
    errPw: "كلمة المرور يجب ألا تقل عن 8 أحرف.", errMatch: "كلمتا المرور غير متطابقتين.",
    errWrong: "الرقم الجامعي أو كلمة المرور غير صحيحة.", errExists: "يوجد حساب بهذا الرقم الجامعي مسبقاً.",
    errLocked: "محاولات فاشلة كثيرة. حاول مرة أخرى بعد", seconds: "ثانية.", errNoCrypto: "هذا المتصفح لا يستطيع حماية كلمات المرور. استخدم متصفحاً حديثاً عبر HTTPS.",
    sessExpired: "تم تسجيل خروجك بعد 15 دقيقة بدون نشاط.",
    security: "الأمان", secSub: "حسابك وكيف يحمي الموقع بياناتك.",
    secSession: "الجلسة", secUser: "مسجّل الدخول باسم", secSince: "وقت الدخول", secLast: "آخر نشاط", secAuto: "خروج تلقائي بعد 15 دقيقة بدون نشاط.",
    secStatus: "حالة الحماية", on: "مفعّل", off: "غير مفعّل",
    chkHttps: "اتصال آمن (HTTPS)", chkHash: "كلمات المرور محفوظة كـ PBKDF2 مع salt", chkTimeout: "مهلة الجلسة (15 دقيقة)",
    chkLock: "قفل الدخول بعد 5 محاولات فاشلة (60 ثانية)", chkEsc: "تُعالَج النصوص قبل عرضها (منع حقن السكربت)", chkCsp: "سياسة أمان المحتوى (CSP)",
    chkLoans: "يتم فحص سجلات الاستعارة عند كل قراءة",
    secRules: "قواعد الوصول", rule1: "تستطيع رؤية وإرجاع كتبك أنت فقط.", rule2: "لا يمكن استعارة كتاب نفدت نسخه.",
    rule3: "يمكنك حمل نسخة واحدة من كل كتاب.", rule4: "مدة الاستعارة 14 يوماً ولا يمكن تعديلها.", rule5: "لا تظهر لك استعارات الطلاب الآخرين.",
    secAccount: "الحساب", curPw: "كلمة المرور الحالية", newPw: "كلمة المرور الجديدة", changePw: "تغيير كلمة المرور", pwChanged: "تم تغيير كلمة المرور.",
    errCur: "كلمة المرور الحالية غير صحيحة.", delAcc: "حذف حسابي", delConfirm: "حذف حسابك وكل استعاراتك؟ لا يمكن التراجع.",
    secLimit: "ملاحظة: هذه النسخة تحفظ بياناتها في متصفحك. من يملك أدوات المطوّر في هذا المتصفح يستطيع تعديل البيانات المخزنة. لمنع ذلك تماماً نحتاج قواعد على الخادم (Firebase)."
  }
};

const DAY = 24 * 60 * 60 * 1000;
const LOAN_DAYS = 14;
const FINE_PER_DAY = 0.25;

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch (e) { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

const SESSION_MS = 15 * 60 * 1000;
const MAX_FAILS = 5;
const LOCK_MS = 60 * 1000;
const PBKDF2_ITER = 150000;

function validSession(u) {
  const ok = u && typeof u.id === "string" && /^\d{6,12}$/.test(u.id) && typeof u.name === "string" &&
             Number.isFinite(u.lastActive) && Date.now() - u.lastActive < SESSION_MS;
  return ok ? u : null;
}

const state = {
  lang: load("jl_lang", "en"),
  user: validSession(load("jl_user", null)),
  authMode: "signin",
  notice: "",
  secMsg: "",
  view: load("jl_view", "grid"),
  tab: "catalog",
  query: "",
  onlyAvailable: false,
  sort: "az",
  showFilter: false
};

function update(changes) {
  Object.assign(state, changes);
  save("jl_lang", state.lang);
  save("jl_view", state.view);
  save("jl_user", state.user);
  render();
}

const t = key => TEXT[state.lang][key];

const esc = text => String(text).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function getLoans() {
  const raw = load("jl_loans", []);
  if (!Array.isArray(raw)) return [];
  const seen = new Set(), perBook = {}, n = Date.now();
  return raw.filter(l => {
    const book = l && BOOKS.find(b => b.id === l.bookId);
    if (!book || typeof l.userId !== "string" || !/^\d{6,12}$/.test(l.userId)) return false;
    if (!Number.isFinite(l.borrowedAt) || !Number.isFinite(l.dueAt)) return false;
    if (l.borrowedAt > n + 60000) return false;
    if (Math.abs(l.dueAt - (l.borrowedAt + LOAN_DAYS * DAY)) > 1000) return false;
    const key = l.bookId + "|" + l.userId;
    if (seen.has(key)) return false;
    seen.add(key);
    perBook[l.bookId] = (perBook[l.bookId] || 0) + 1;
    return perBook[l.bookId] <= book.copies;
  });
}
const myLoans = () => getLoans().filter(loan => loan.userId === state.user.id);
const myLoan = book => myLoans().find(loan => loan.bookId === book.id);
const copiesLeft = book => book.copies - getLoans().filter(loan => loan.bookId === book.id).length;

const now = () => Date.now();
const dayStart = ms => { const d = new Date(ms); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); };

const daysLeft = loan => Math.round((dayStart(loan.dueAt) - dayStart(now())) / DAY);
const daysLate = loan => Math.max(0, -daysLeft(loan));

const formatDate = ms => new Date(ms).toLocaleDateString(state.lang === "ar" ? "ar-JO" : "en-GB");
const money = amount => amount.toFixed(2) + " " + t("currency");

function borrowBook(id) {
  if (!state.user) return;
  const book = BOOKS.find(b => b.id === id);
  if (copiesLeft(book) < 1 || myLoan(book)) return;
  const loan = { bookId: id, userId: state.user.id, borrowedAt: now(), dueAt: now() + LOAN_DAYS * DAY };
  save("jl_loans", [...getLoans(), loan]);
  render();
}

function returnBook(id) {
  if (!state.user) return;
  save("jl_loans", getLoans().filter(loan => !(loan.bookId === id && loan.userId === state.user.id)));
  render();
}

const enc = new TextEncoder();
const toB64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
const fromB64 = str => Uint8Array.from(atob(str), c => c.charCodeAt(0));

async function hashPassword(password, saltB64) {
  const salt = saltB64 ? fromB64(saltB64) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: PBKDF2_ITER, hash: "SHA-256" }, key, 256);
  return { salt: toB64(salt), hash: toB64(bits) };
}

function sameText(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

const getAccounts = () => { const a = load("jl_accounts", {}); return a && typeof a === "object" && !Array.isArray(a) ? a : {}; };

function lockedSeconds(id) {
  const rec = load("jl_attempts", {})[id];
  return rec && rec.until > now() ? Math.ceil((rec.until - now()) / 1000) : 0;
}
function recordFail(id) {
  const all = load("jl_attempts", {});
  const rec = all[id] && all[id].until > now() ? all[id] : (all[id] && !all[id].until ? all[id] : { count: 0 });
  rec.count = (rec.count || 0) + 1;
  if (rec.count >= MAX_FAILS) { rec.until = now() + LOCK_MS; rec.count = 0; }
  all[id] = rec;
  save("jl_attempts", all);
}
function clearFails(id) {
  const all = load("jl_attempts", {});
  delete all[id];
  save("jl_attempts", all);
}

function startSession(name, id) {
  update({ user: { name, id, since: now(), lastActive: now() }, tab: "catalog", notice: "", secMsg: "" });
}

function logout(expired) {
  update({ user: null, tab: "catalog", secMsg: "", authMode: "signin", notice: expired ? t("sessExpired") : "" });
}

async function login() {
  const error = document.getElementById("error");
  const id = document.getElementById("uid").value.trim();
  const password = document.getElementById("pw").value;
  const signup = state.authMode === "signup";

  if (!/^\d{6,12}$/.test(id)) { error.textContent = t("errId"); return; }
  if (!(window.crypto && crypto.subtle)) { error.textContent = t("errNoCrypto"); return; }

  const wait = lockedSeconds(id);
  if (wait > 0) { error.textContent = `${t("errLocked")} ${wait} ${t("seconds")}`; return; }

  const accounts = getAccounts();

  if (signup) {
    const name = document.getElementById("name").value.trim();
    const confirm = document.getElementById("pw2").value;
    if (name.length < 3) { error.textContent = t("errName"); return; }
    if (password.length < 8) { error.textContent = t("errPw"); return; }
    if (password !== confirm) { error.textContent = t("errMatch"); return; }
    if (accounts[id]) { error.textContent = t("errExists"); return; }
    const h = await hashPassword(password);
    accounts[id] = { name, salt: h.salt, hash: h.hash };
    save("jl_accounts", accounts);
    startSession(name, id);
    return;
  }

  const account = accounts[id];
  const h = await hashPassword(password, account ? account.salt : null);
  if (!account || !sameText(h.hash, account.hash)) {
    recordFail(id);
    const left = lockedSeconds(id);
    error.textContent = left > 0 ? `${t("errLocked")} ${left} ${t("seconds")}` : t("errWrong");
    return;
  }
  clearFails(id);
  startSession(account.name, id);
}

async function changePassword() {
  const cur = document.getElementById("curpw").value;
  const next = document.getElementById("newpw").value;
  const accounts = getAccounts();
  const account = accounts[state.user.id];
  if (!account) return;
  const check = await hashPassword(cur, account.salt);
  if (!sameText(check.hash, account.hash)) { update({ secMsg: "x:" + t("errCur") }); return; }
  if (next.length < 8) { update({ secMsg: "x:" + t("errPw") }); return; }
  const h = await hashPassword(next);
  accounts[state.user.id] = { ...account, salt: h.salt, hash: h.hash };
  save("jl_accounts", accounts);
  update({ secMsg: "ok:" + t("pwChanged") });
}

function deleteAccount() {
  if (!confirm(t("delConfirm"))) return;
  const id = state.user.id;
  const accounts = getAccounts();
  delete accounts[id];
  save("jl_accounts", accounts);
  save("jl_loans", getLoans().filter(loan => loan.userId !== id));
  logout(false);
}

// Auto sign-out after inactivity
function touch() {
  if (!state.user) return;
  const n = now();
  if (n - state.user.lastActive > 10000) {
    state.user.lastActive = n;
    save("jl_user", state.user);
  }
}
["click", "keydown", "touchstart", "mousemove"].forEach(ev => addEventListener(ev, touch, { passive: true }));
setInterval(() => { if (state.user && now() - state.user.lastActive > SESSION_MS) logout(true); }, 15000);

function bookCard(book) {
  const { title, author } = book[state.lang];
  const loan = myLoan(book);
  const left = copiesLeft(book);
  const late = loan ? daysLate(loan) : 0;

  let status = ["av", t("stAvailable")];
  if (loan) status = late ? ["od", t("stOverdue")] : ["me", t("stMine")];
  else if (left < 1) status = ["ot", t("stTaken")];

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
  const signup = state.authMode === "signup";
  const radio = (code, label) =>
    `<label><input type="radio" name="lang" ${state.lang === code ? "checked" : ""} onchange="update({lang:'${code}'})"> ${label}</label>`;

  return `
    <div class="login-wrap">
      <div class="login-card">
        <div class="login-head">
          <div><h2>${signup ? t("createAcc") : t("loginTitle")}</h2><p>${t("welcome")}</p></div>
          <img src="images/logo.png" alt="">
        </div>
        <div class="login-body">
          ${state.notice ? `<div class="notice">${esc(state.notice)}</div>` : ""}
          ${signup ? `<label>${t("name")}</label><input type="text" id="name" autocomplete="name" maxlength="60">` : ""}
          <label>${t("uid")}</label>
          <input type="text" id="uid" inputmode="numeric" maxlength="12" autocomplete="username">
          <label>${t("password")}</label>
          <input type="password" id="pw" maxlength="100" autocomplete="${signup ? "new-password" : "current-password"}" ${signup ? "" : `onkeydown="if(event.key==='Enter')login()"`}>
          ${signup ? `<label>${t("confirmPw")}</label><input type="password" id="pw2" maxlength="100" autocomplete="new-password" onkeydown="if(event.key==='Enter')login()">` : ""}
          <div class="radios">${radio("en", "English")}${radio("ar", "العربية")}</div>
          <div class="error" id="error"></div>
          <button class="btn big" onclick="login()">👤 ${signup ? t("signUp") : t("signIn")}</button>
          <button class="link-btn switch" onclick="update({authMode:'${signup ? "signin" : "signup"}', notice:''})">${signup ? t("haveAcc") : t("noAcc")}</button>
        </div>
      </div>
    </div>`;
}

function securityHTML() {
  const fmt = ms => new Date(ms).toLocaleTimeString(state.lang === "ar" ? "ar-JO" : "en-GB");
  const https = location.protocol === "https:" || location.hostname === "localhost";
  const cryptoOk = !!(window.crypto && crypto.subtle);
  const csp = !!document.querySelector('meta[http-equiv="Content-Security-Policy"]');
  const chk = (ok, label) => `<li class="${ok ? "yes" : "no"}"><span>${ok ? "✔" : "✖"}</span> ${label}<em>${ok ? t("on") : t("off")}</em></li>`;
  const msg = state.secMsg ? `<div class="${state.secMsg.startsWith("ok:") ? "okmsg" : "error"}">${esc(state.secMsg.slice(state.secMsg.indexOf(":") + 1))}</div>` : "";

  return `
    <main class="page">
      <h1>${t("security")}</h1>
      <p class="summary">${t("secSub")}</p>
      <div class="sec-grid">
        <section class="sec-card">
          <h3>${t("secSession")}</h3>
          <p>${t("secUser")}: <b>${esc(state.user.name)}</b> (${esc(state.user.id)})</p>
          <p>${t("secSince")}: <b>${fmt(state.user.since || state.user.lastActive)}</b></p>
          <p>${t("secLast")}: <b>${fmt(state.user.lastActive)}</b></p>
          <p class="muted">${t("secAuto")}</p>
        </section>
        <section class="sec-card">
          <h3>${t("secStatus")}</h3>
          <ul class="checks">
            ${chk(https, t("chkHttps"))}${chk(cryptoOk, t("chkHash"))}${chk(true, t("chkTimeout"))}
            ${chk(true, t("chkLock"))}${chk(true, t("chkEsc"))}${chk(csp, t("chkCsp"))}${chk(true, t("chkLoans"))}
          </ul>
        </section>
        <section class="sec-card">
          <h3>${t("secRules")}</h3>
          <ul class="rules"><li>${t("rule1")}</li><li>${t("rule2")}</li><li>${t("rule3")}</li><li>${t("rule4")}</li><li>${t("rule5")}</li></ul>
        </section>
        <section class="sec-card">
          <h3>${t("secAccount")}</h3>
          <label class="fl">${t("curPw")}</label><input type="password" id="curpw" maxlength="100" autocomplete="current-password">
          <label class="fl">${t("newPw")}</label><input type="password" id="newpw" maxlength="100" autocomplete="new-password">
          ${msg}
          <div class="row"><button class="btn" onclick="changePassword()">${t("changePw")}</button>
          <button class="btn red" onclick="deleteAccount()">${t("delAcc")}</button></div>
        </section>
      </div>
      <p class="limit">${t("secLimit")}</p>
    </main>`;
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
      ${tab("security", "🔒 " + t("security"))}
      <span class="spacer"></span>
      <button class="btn out" onclick="update({lang:'${state.lang === "en" ? "ar" : "en"}'})">🌐 ${t("otherLang")}</button>
      <div class="user">
        <span class="avatar">${esc(initials)}</span>
        <div class="who">${esc(state.user.name)}<small>${esc(state.user.id)} · ${t("student")}</small></div>
      </div>
      <button class="btn out" onclick="logout()">${t("signOut")}</button>
    </header>

    ${state.tab === "security" ? securityHTML() : `<main class="page">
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
    </main>`}`;
}

function footerHTML() {
  return `
    <footer class="footer">
      <p class="credit">Created By <b>ALAA HIRZALLAH</b> &amp; <b>YOUSEF OBIDAT</b></p>
    </footer>`;
}

function render() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.title = t("appName");

  document.getElementById("app").innerHTML = (state.user ? mainHTML() : loginHTML()) + footerHTML();
  if (state.user && state.tab !== "security") renderBooks();
}

render();
