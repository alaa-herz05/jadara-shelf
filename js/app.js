
const T = {
    en: {
        app: "Jadara Library",
        lang: "عربي",
        portal: "Library Portal",
        home: "Home",
        gridV: "Grid",
        listV: "List",
        fine: "Fine",
        fines: "Outstanding fines",
        finePolicy: "Fine: 0.25 JOD per late day (a proposed project rule, not an official university policy).",
        demoClock: "Demo clock",
        plus: "days",
        today: "Today",
        showing: "Showing",
        of: "of",
        results: "results.",
        sf: "Sort and Filter",
        sortBy: "Sort by",
        sAZ: "Title (A–Z)",
        sZA: "Title (Z–A)",
        sAu: "Author (A–Z)",
        loginTitle: "Login",
        welcomeShort: "Welcome",
        pw: "Password",
        forgot: "Forgot password?",
        forgotMsg: "Please contact the university IT office to reset your password.",
        errPw: "Please enter your password (at least 4 characters).",
        welcome: "Welcome to the university library",
        nm: "Full name",
        id: "University ID",
        login: "Sign in",
        errName: "Please enter your full name.",
        errId: "University ID must be 6–12 digits.",
        logout: "Sign out",
        student: "Student",
        catalog: "Catalog",
        mine: "My Borrowings",
        total: "Books",
        avail: "Available",
        mineN: "Borrowed by me",
        over: "Overdue",
        search: "Search title or author...",
        all: "All",
        onlyAv: "Available only",
        avc: "available",
        sAv: "Available",
        sMe: "Borrowed by you",
        sOt: "Not available",
        sOd: "Overdue",
        due: "Due",
        borrow: "Borrow (14 days)",
        ret: "Return",
        none: "You have no borrowed books.",
        hello: "Hello",
        note: "Demo data stored in this browser only. Cloud database comes next.",
        borrowedOn: "Borrowed on",
        days: "days left",
        late: "days late"
    },

    ar: {
        app: "مكتبة جدارا",
        lang: "English",
        portal: "بوابة المكتبة",
        home: "الصفحة الرئيسية",
        gridV: "شبكة",
        listV: "قائمة",
        fine: "الغرامة",
        fines: "الغرامات المستحقة",
        finePolicy: "الغرامة: 0.25 دينار لكل يوم تأخير (قاعدة مقترحة للمشروع وليست سياسة رسمية للجامعة).",
        demoClock: "ساعة العرض التجريبي",
        plus: "يوم",
        today: "اليوم",
        showing: "عرض",
        of: "من",
        results: "نتيجة.",
        sf: "الترتيب والتصفية",
        sortBy: "ترتيب حسب",
        sAZ: "العنوان (أ–ي)",
        sZA: "العنوان (ي–أ)",
        sAu: "المؤلف",
        loginTitle: "الدخول",
        welcomeShort: "أهلاً وسهلاً",
        pw: "كلمة المرور",
        forgot: "نسيت كلمة السر؟",
        forgotMsg: "يرجى مراجعة دائرة تكنولوجيا المعلومات في الجامعة لإعادة تعيين كلمة المرور.",
        errPw: "يرجى إدخال كلمة المرور (4 أحرف على الأقل).",
        welcome: "مرحباً بك في مكتبة الجامعة",
        nm: "الاسم الكامل",
        id: "الرقم الجامعي",
        login: "تسجيل الدخول",
        errName: "يرجى إدخال الاسم الكامل.",
        errId: "الرقم الجامعي يجب أن يكون من 6 إلى 12 رقماً.",
        logout: "خروج",
        student: "طالب",
        catalog: "الكتب",
        mine: "كتبي المستعارة",
        total: "الكتب",
        avail: "المتاحة",
        mineN: "مستعارة مني",
        over: "متأخرة",
        search: "ابحث بالعنوان أو المؤلف...",
        all: "الكل",
        onlyAv: "المتاحة فقط",
        avc: "متاح",
        sAv: "متاح",
        sMe: "مستعار من قبلك",
        sOt: "غير متاح",
        sOd: "متأخر",
        due: "موعد الإرجاع",
        borrow: "استعارة (14 يوماً)",
        ret: "إرجاع",
        none: "لا توجد كتب مستعارة.",
        hello: "مرحباً",
        note: "بيانات تجريبية مخزنة في هذا المتصفح فقط. قاعدة البيانات السحابية في الخطوة القادمة.",
        borrowedOn: "تاريخ الاستعارة",
        days: "يوم متبقي",
        late: "يوم تأخير"
    }
};


// ==========================================
// 2. CONSTANTS AND APPLICATION STATE
// ==========================================

const DAY = 864e5;
const FINE = 250;

const EXT = ["jpg", "png", "jpeg", "webp"];

const S = {
    lang: "en",
    tab: "catalog",
    q: "",
    av: false,
    user: null,
    view: "grid",
    sort: "az",
    fo: false
};


// ==========================================
// 3. LOCAL STORAGE FUNCTIONS
// ==========================================

const g = (key, defaultValue) => {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? defaultValue;
    } catch (e) {
        return defaultValue;
    }
};

const s = (key, value) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
};


// ==========================================
// 4. INITIAL APPLICATION SETTINGS
// ==========================================

S.lang = g("lang", "en");
S.user = g("user", null);
S.view = g("view", "grid");

const t = key => T[S.lang][key];

const esc = value =>
    String(value).replace(/[&<>"]/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;"
    }[char]));


// ==========================================
// 5. BORROWING AND DATE FUNCTIONS
// ==========================================

const loans = () => g("loans", []);

const active = bookId =>
    loans().filter(loan => loan.book === bookId);

const mineOf = bookId =>
    active(bookId).find(loan => loan.id === S.user?.id);

const left = bookId =>
    BOOKS.find(book => book[0] === bookId)[3] -
    active(bookId).length;

const fmt = date =>
    new Date(date).toLocaleDateString(
        S.lang === "ar" ? "ar-JO" : "en-GB"
    );

const now = () =>
    Date.now() + g("off", 0) * DAY;

const dstart = date => {
    const d = new Date(date);

    return Date.UTC(
        d.getFullYear(),
        d.getMonth(),
        d.getDate()
    );
};

const daysLeft = loan =>
    Math.round(
        (dstart(loan.due) - dstart(now())) / DAY
    );

const lateDays = loan =>
    Math.max(0, -daysLeft(loan));

const money = amount =>
    (amount / 1000).toFixed(2) +
    (S.lang === "ar" ? " دينار" : " JOD");


// ==========================================
// 6. LANGUAGE AND INTERFACE SETTINGS
// ==========================================

function setOff(value) {
    s("off", +value);
    render();
}

function setLang() {
    document.documentElement.lang = S.lang;

    document.documentElement.dir =
        S.lang === "ar" ? "rtl" : "ltr";

    document.title = t("app");
}

function setL(language) {
    S.lang = language;
    s("lang", language);
    render();
}

function toggleLang() {
    S.lang = S.lang === "en" ? "ar" : "en";
    s("lang", S.lang);
    render();
}

function setV(view) {
    S.view = view;
    s("view", view);
    render();
}


// ==========================================
// 7. BOOK COVER IMAGE HANDLING
// ==========================================

function nx(element) {
    const i = +element.dataset.i + 1;

    if (
        i >= EXT.length ||
        element.dataset.b.includes(".")
    ) {
        element.remove();
        return;
    }

    element.dataset.i = i;

    element.src = "covers/" +
        element.dataset.b +
        "." +
        EXT[i];
}


// ==========================================
// 8. AUTHENTICATION - DEMO LOGIN
// ==========================================

function login() {
    const name = document.getElementById("n").value.trim();
    const id = document.getElementById("i").value.trim();
    const error = document.getElementById("e");

    if (name.length < 3) {
        error.textContent = t("errName");
        return;
    }

    if (!/^\d{6,12}$/.test(id)) {
        error.textContent = t("errId");
        return;
    }

    S.user = {
        name: name,
        id: id
    };

    s("user", S.user);

    render();
}

function logout() {
    S.user = null;

    s("user", null);

    render();
}


// ==========================================
// 9. BOOK BORROWING
// ==========================================

function borrow(bookId) {
    if (left(bookId) < 1 || mineOf(bookId)) {
        return;
    }

    const date = now();

    const newLoan = {
        book: bookId,
        id: S.user.id,
        date: date,
        due: date + 14 * DAY
    };

    s("loans", [
        ...loans(),
        newLoan
    ]);

    render();
}


// ==========================================
// 10. BOOK RETURN
// ==========================================

function ret(bookId) {
    s(
        "loans",
        loans().filter(loan =>
            !(loan.book === bookId && loan.id === S.user.id)
        )
    );

    render();
}


// ==========================================
// 11. BOOK CARD COMPONENT
// ==========================================

function item(book, index) {
    const [id, title, author, total, img] = book;

    const mine = mineOf(id);
    const available = left(id);

    let status;
    let statusClass;
    let late = 0;

    if (mine) {
        late = lateDays(mine);

        status = late > 0
            ? t("sOd")
            : t("sMe");

        statusClass = late > 0 ? "od" : "me";

    } else if (available > 0) {
        status = t("sAv");
        statusClass = "av";

    } else {
        status = t("sOt");
        statusClass = "ot";
    }


    // Borrowing information

    const info = mine
        ? `
            ${t("borrowedOn")}: ${fmt(mine.date)}
            <br>
            ${t("due")}: <b>${fmt(mine.due)}</b>
            <br>
            ${
                late > 0
                    ? `<span class="late">
                        ${late} ${t("late")} ·
                        ${t("fine")}: ${money(late * FINE)}
                       </span>`
                    : `${daysLeft(mine)} ${t("days")}`
            }
          `
        : `${available} ${t("avc")}`;


    // Action button

    const action = mine
        ? `
            <button class="btn red" onclick="ret('${id}')">
                ${t("ret")}
            </button>
          `
        : `
            <button
                class="btn"
                ${available < 1 ? "disabled" : ""}
                onclick="borrow('${id}')"
            >
                ${t("borrow")}
            </button>
          `;


    // Book cover

    const backgrounds = [
        "#0f6cbf",
        "#0b9a7f",
        "#6b7b8c",
        "#1177d1",
        "#0e7fa8",
        "#2b5fb4"
    ];

    const background = backgrounds[index % backgrounds.length];

    const source = img
        ? (img.includes(".") ? img : img + "." + EXT[0])
        : "";

    const cover = `
        <div class="bcov" style="background-color:${background}">
            ${esc(title[0])}

            ${
                img
                    ? `<img
                        src="covers/${encodeURIComponent(source)}"
                        data-b="${esc(img)}"
                        data-i="0"
                        alt=""
                        onerror="nx(this)"
                    >`
                    : ""
            }

            <span class="pl">${available}/${total}</span>
        </div>
    `;

    const chip = `
        <span class="chip ${statusClass}">
            ${status}
        </span>
    `;


    // List View

    if (S.view === "list") {
        return `
            <div class="li ${mine ? "mine" : ""}">
                ${cover}

                <div class="lm">
                    <b>${esc(title)}</b>
                    <span>${esc(author)}</span>
                    <small>${info}</small>
                </div>

                ${chip}
                ${action}
            </div>
        `;
    }


    // Grid View

    return `
        <div class="bc ${mine ? "mine" : ""}">
            ${cover}

            <div class="bb">
                <b>${esc(title)}</b>
                <span>${esc(author)}</span>

                ${chip}

                <small>${info}</small>

                <div class="ba">
                    ${action}
                </div>
            </div>
        </div>
    `;
}


// ==========================================
// 12. MAIN RENDER FUNCTION
// ==========================================

function render() {
    setLang();

    const app = document.getElementById("app");


    // --------------------------------------
    // LOGIN PAGE
    // --------------------------------------

    if (!S.user) {
        const language = S.lang;

        app.innerHTML = `
            <div class="lw">
                <div class="lc">

                    <div class="lh">
                        <div>
                            <h2>${t("loginTitle")}</h2>
                            <p>${t("welcomeShort")}</p>
                        </div>

                        <img src="images/logo.png" alt="">
                    </div>

                    <div class="lbody">

                        <label>${t("nm")}</label>
                        <input id="n" autocomplete="name">

                        <label>${t("id")}</label>
                        <input
                            id="i"
                            inputmode="numeric"
                            autocomplete="username"
                            onkeydown="if(event.key==='Enter')login()"
                        >

                        <div class="rad">
                            <label>
                                <input
                                    type="radio"
                                    name="lg"
                                    ${language === "en" ? "checked" : ""}
                                    onchange="setL('en')"
                                >
                                English
                            </label>

                            <label>
                                <input
                                    type="radio"
                                    name="lg"
                                    ${language === "ar" ? "checked" : ""}
                                    onchange="setL('ar')"
                                >
                                العربية
                            </label>
                        </div>

                        <div class="err" id="e"></div>

                        <button class="btn big" onclick="login()">
                            👤 ${t("login")}
                        </button>

                    </div>
                </div>
            </div>
        `;

        return;
    }


    // --------------------------------------
    // USER DATA
    // --------------------------------------

    const my = loans().filter(
        loan => loan.id === S.user.id
    );

    const overdue = my.filter(
        loan => daysLeft(loan) < 0
    ).length;

    const isCatalog = S.tab === "catalog";


    // --------------------------------------
    // SEARCH, FILTER AND SORT
    // --------------------------------------

    let list = BOOKS.filter(book =>
        (book[1] + book[2])
            .toLowerCase()
            .includes(S.q.toLowerCase()) &&

        (!S.av || left(book[0]) > 0) &&

        (isCatalog || mineOf(book[0]))
    );

    const sortIndex = S.sort === "au" ? 2 : 1;
    const direction = S.sort === "za" ? -1 : 1;

    list.sort((a, b) =>
        direction * a[sortIndex].localeCompare(b[sortIndex])
    );


    // --------------------------------------
    // USER INITIALS
    // --------------------------------------

    const initials = S.user.name
        .split(/\s+/)
        .slice(0, 2)
        .map(word => word[0])
        .join("")
        .toUpperCase();


    // --------------------------------------
    // FILTER PANEL
    // --------------------------------------

    const filterPanel = S.fo
        ? `
            <div class="fp">

                <label>
                    ${t("sortBy")}

                    <select onchange="S.sort=this.value;render()">

                        <option value="az" ${S.sort === "az" ? "selected" : ""}>
                            ${t("sAZ")}
                        </option>

                        <option value="za" ${S.sort === "za" ? "selected" : ""}>
                            ${t("sZA")}
                        </option>

                        <option value="au" ${S.sort === "au" ? "selected" : ""}>
                            ${t("sAu")}
                        </option>

                    </select>
                </label>

                <label>
                    <input
                        type="checkbox"
                        ${S.av ? "checked" : ""}
                        onchange="S.av=this.checked;render()"
                    >
                    ${t("onlyAv")}
                </label>

            </div>
        `
        : "";


    // --------------------------------------
    // MAIN APPLICATION INTERFACE
    // --------------------------------------

    app.innerHTML = `

        <div class="top">

            <img src="images/logo.png" alt="Jadara Library">

            <button
                class="tl ${isCatalog ? "on" : ""}"
                onclick="S.tab='catalog';render()"
            >
                ${t("catalog")}
            </button>

            <button
                class="tl ${isCatalog ? "" : "on"}"
                onclick="S.tab='mine';render()"
            >
                ${t("mine")} (${my.length})
            </button>

            <span class="sp"></span>

            <button class="btn" onclick="toggleLang()">
                🌐 ${t("lang")}
            </button>

            <div class="usr">

                <span class="av">${esc(initials)}</span>

                <div class="who">
                    ${esc(S.user.name)}

                    <small>
                        ${esc(S.user.id)} · ${t("student")}
                    </small>
                </div>

            </div>

            <button class="btn" onclick="logout()">
                ${t("logout")}
            </button>

        </div>


        <div class="pg">

            <h1>
                ${isCatalog ? t("catalog") : t("mine")}
            </h1>

            <p class="sum">
                ${t("mineN")}:
                <b>${my.length}</b>

                ·

                ${t("over")}:
                <b>${overdue}</b>

                ·

                ${t("fines")}:
                <b>
                    ${money(
                        my.reduce(
                            (sum, loan) =>
                                sum + lateDays(loan) * FINE,
                            0
                        )
                    )}
                </b>
            </p>


            <!-- SEARCH -->

            <div class="row">

                <input
                    placeholder="${t("search")}"
                    value="${esc(S.q)}"
                    oninput="
                        S.q=this.value;
                        render();

                        const x=document.querySelector('.row input');
                        x.focus();
                        x.setSelectionRange(99,99);
                    "
                >

            </div>


            <!-- VIEW AND FILTER CONTROLS -->

            <div class="rs">

                <span>
                    ${t("showing")}
                    ${list.length}
                    ${t("of")}
                    ${isCatalog ? BOOKS.length : my.length}
                    ${t("results")}
                </span>

                <div class="r">

                    <div class="seg">

                        <button
                            class="${S.view === "grid" ? "on" : ""}"
                            onclick="setV('grid')"
                        >
                            ▦ ${t("gridV")}
                        </button>

                        <button
                            class="${S.view === "list" ? "on" : ""}"
                            onclick="setV('list')"
                        >
                            ☰ ${t("listV")}
                        </button>

                    </div>

                    <button
                        class="sf"
                        onclick="S.fo=!S.fo;render()"
                    >
                        ⇅ ${t("sf")}
                    </button>

                </div>

            </div>


            <!-- FILTER PANEL -->

            ${filterPanel}


            <!-- BOOKS DISPLAY -->

            ${
                list.length
                    ? `
                        <div class="${S.view === "list" ? "ls" : "gr"}">
                            ${list.map(book =>
                                item(book, BOOKS.indexOf(book))
                            ).join("")}
                        </div>
                    `
                    : `
                        <div class="empty">
                            ${t("none")}
                        </div>
                    `
            }


            <!-- FOOTER AND DEMO CLOCK -->

            <p class="note">

                ${t("note")}

                <br>

                ${t("finePolicy")}

                <br>

                ${t("demoClock")}:

                <select onchange="setOff(this.value)">

                    ${
                        [0, 14, 15, 16, 20, 30]
                            .map(days => `
                                <option
                                    value="${days}"
                                    ${g("off", 0) == days ? "selected" : ""}
                                >
                                    ${
                                        days
                                            ? "+" + days + " " + t("plus")
                                            : t("today")
                                    }
                                </option>
                            `).join("")
                    }

                </select>

            </p>

        </div>
    `;
}



render();
