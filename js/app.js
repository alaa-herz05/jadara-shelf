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
    security: "Security", curPw: "Current password", newPw: "New password", changePw: "Change password", pwChanged: "Password changed.",
    errCur: "Current password is wrong.",
    profilePic: "Profile picture", changePhoto: "Change photo", removePhoto: "Remove photo",
    errPhoto: "Please choose an image file (PNG, JPG, WEBP or GIF).", photoSaved: "Profile picture updated.",
    savedNote: "Your account information, including your profile picture, is saved on this site in this browser.",
    finePolicy: "Fine policy: each book is loaned for 14 days. If a book is returned after its due date, a fine of 0.25 JOD is charged for every late day.",
    fineWarnA: "Warning: you have", fineWarnB: "overdue book(s). Your current fine is", fineWarnC: "The fine increases by", fineWarnD: "every day until you return them."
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
    security: "الأمان", curPw: "كلمة المرور الحالية", newPw: "كلمة المرور الجديدة", changePw: "تغيير كلمة المرور", pwChanged: "تم تغيير كلمة المرور.",
    errCur: "كلمة المرور الحالية غير صحيحة.",
    profilePic: "الصورة الشخصية", changePhoto: "تغيير الصورة", removePhoto: "حذف الصورة",
    errPhoto: "يرجى اختيار ملف صورة (PNG أو JPG أو WEBP أو GIF).", photoSaved: "تم تحديث الصورة الشخصية.",
    savedNote: "معلومات حسابك، بما فيها صورتك الشخصية، محفوظة على هذا الموقع في هذا المتصفح.",
    finePolicy: "سياسة الغرامات: مدة استعارة الكتاب 14 يوماً. إذا أُعيد الكتاب بعد موعد الإرجاع تُحتسب غرامة 0.25 دينار عن كل يوم تأخير.",
    fineWarnA: "تحذير: لديك", fineWarnB: "كتاب متأخر. الغرامة الحالية", fineWarnC: "تزيد الغرامة بمقدار", fineWarnD: "كل يوم حتى تقوم بإرجاعها."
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
  photoMsg: "",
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
  update({ user: { name, id, since: now(), lastActive: now() }, tab: "catalog", notice: "", secMsg: "", photoMsg: "" });
}

function logout(expired) {
  update({ user: null, tab: "catalog", secMsg: "", photoMsg: "", authMode: "signin", notice: expired ? t("sessExpired") : "" });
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

function photoOf(id) {
  const photo = (getAccounts()[id] || {}).photo;
  return typeof photo === "string" && /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(photo) ? photo : "";
}

function avatarHTML(big) {
  const cls = "avatar" + (big ? " big" : "");
  const photo = photoOf(state.user.id);
  if (photo) return `<img class="${cls}" src="${photo}" alt="">`;
  const initials = state.user.name.split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();
  return `<span class="${cls}">${esc(initials)}</span>`;
}

function setPhoto(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type)) { update({ photoMsg: "x:" + t("errPhoto") }); return; }
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    const size = 128, canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const side = Math.min(img.width, img.height);
    canvas.getContext("2d").drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
    URL.revokeObjectURL(url);
    const accounts = getAccounts();
    if (!accounts[state.user.id]) return;
    accounts[state.user.id].photo = canvas.toDataURL("image/jpeg", 0.85);
    save("jl_accounts", accounts);
    update({ photoMsg: "ok:" + t("photoSaved") });
  };
  img.onerror = () => { URL.revokeObjectURL(url); update({ photoMsg: "x:" + t("errPhoto") }); };
  img.src = url;
}

function removePhoto() {
  const accounts = getAccounts();
  if (accounts[state.user.id]) delete accounts[state.user.id].photo;
  save("jl_accounts", accounts);
  update({ photoMsg: "" });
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
          <button class="btn big" onclick="login()">${signup ? t("signUp") : t("signIn")}</button>
          <button class="link-btn switch" onclick="update({authMode:'${signup ? "signin" : "signup"}', notice:''})">${signup ? t("haveAcc") : t("noAcc")}</button>
        </div>
      </div>
    </div>`;
}

function securityHTML() {
  const note = m => m ? `<div class="${m.startsWith("ok:") ? "okmsg" : "error"}">${esc(m.slice(m.indexOf(":") + 1))}</div>` : "";
  const hasPhoto = !!photoOf(state.user.id);

  return `
    <main class="page">
      <h1>${t("security")}</h1>
      <div class="acct-card">
        <label class="fl">${t("profilePic")}</label>
        <div class="photo-row">
          ${avatarHTML(true)}
          <div class="photo-actions">
            <label class="btn out" for="photo">${t("changePhoto")}</label>
            <input type="file" id="photo" accept="image/png,image/jpeg,image/webp,image/gif" hidden onchange="setPhoto(this)">
            ${hasPhoto ? `<button class="btn red" onclick="removePhoto()">${t("removePhoto")}</button>` : ""}
          </div>
        </div>
        ${note(state.photoMsg)}
        <label class="fl">${t("curPw")}</label>
        <input type="password" id="curpw" maxlength="100" autocomplete="current-password">
        <label class="fl">${t("newPw")}</label>
        <input type="password" id="newpw" maxlength="100" autocomplete="new-password">
        ${note(state.secMsg)}
        <button class="btn big" onclick="changePassword()">${t("changePw")}</button>
        <p class="saved">${t("savedNote")}</p>
      </div>
    </main>`;
}

function fineBanner(overdue, fines) {
  const warn = overdue > 0
    ? `<div class="warn"><b>${t("fineWarnA")} ${overdue} ${t("fineWarnB")} ${money(fines)}.</b> ${t("fineWarnC")} ${money(overdue * FINE_PER_DAY)} ${t("fineWarnD")}</div>`
    : "";
  return `${warn}<div class="policy">${t("finePolicy")}</div>`;
}

function mainHTML() {
  const loans = myLoans();
  const overdue = loans.filter(loan => daysLeft(loan) < 0).length;
  const fines = loans.reduce((sum, loan) => sum + daysLate(loan) * FINE_PER_DAY, 0);
  const isCatalog = state.tab === "catalog";

  const tab = (name, label) => `<button class="tab ${state.tab === name ? "on" : ""}" onclick="update({tab:'${name}'})">${label}</button>`;
  const viewBtn = (name, label) => `<button class="${state.view === name ? "on" : ""}" onclick="update({view:'${name}'})">${label}</button>`;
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
      ${tab("security", t("security"))}
      <span class="spacer"></span>
      <button class="btn out" onclick="update({lang:'${state.lang === "en" ? "ar" : "en"}'})">${t("otherLang")}</button>
      <div class="user">
        ${avatarHTML(false)}
        <div class="who">${esc(state.user.name)}<small>${esc(state.user.id)} · ${t("student")}</small></div>
      </div>
      <button class="btn out" onclick="logout()">${t("signOut")}</button>
    </header>

    ${state.tab === "security" ? securityHTML() : `<main class="page">
      <h1>${isCatalog ? t("catalog") : t("mine")}</h1>
      <p class="summary">
        ${t("borrowedByMe")}: <b>${loans.length}</b> · ${t("overdue")}: <b>${overdue}</b> · ${t("fines")}: <b>${money(fines)}</b>
      </p>

      ${state.tab === "mine" ? fineBanner(overdue, fines) : ""}

      <input class="search" placeholder="${t("search")}" value="${esc(state.query)}"
             oninput="state.query = this.value; renderBooks()">

      <div class="bar">
        <span id="count"></span>
        <div class="controls">
          <div class="seg">${viewBtn("grid", t("grid"))}${viewBtn("list", t("list"))}</div>
          <button class="link-btn" onclick="update({showFilter:!state.showFilter})">${t("sortFilter")}</button>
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
