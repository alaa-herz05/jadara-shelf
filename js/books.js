// ============================================================
//  Jadara Library - books data
//  Each book has: id, copies (how many in stock), cover image,
//  and its title/author in English (en) and Arabic (ar).
// ============================================================

const BOOKS = [
  { id: "b1",  copies: 4, cover: "pic1",  en: { title: "Crime and Punishment",          author: "Fyodor Dostoevsky" },        ar: { title: "الجريمة والعقاب",            author: "فيودور دوستويفسكي" } },
  { id: "b2",  copies: 1, cover: "pic2",  en: { title: "Les Misérables",                author: "Victor Hugo" },              ar: { title: "البؤساء",                    author: "فيكتور هوغو" } },
  { id: "b3",  copies: 3, cover: "pic3",  en: { title: "The Count of Monte Cristo",     author: "Alexandre Dumas" },          ar: { title: "الكونت دي مونت كريستو",       author: "ألكسندر دوما" } },
  { id: "b4",  copies: 2, cover: "pic4",  en: { title: "1984",                          author: "George Orwell" },            ar: { title: "1984",                       author: "جورج أورويل" } },
  { id: "b5",  copies: 5, cover: "pic5",  en: { title: "Metamorphosis",                 author: "Franz Kafka" },              ar: { title: "المسخ",                      author: "فرانز كافكا" } },
  { id: "b6",  copies: 4, cover: "pic6",  en: { title: "The Brothers Karamazov",        author: "Fyodor Dostoevsky" },        ar: { title: "الإخوة كارامازوف",           author: "فيودور دوستويفسكي" } },
  { id: "b7",  copies: 2, cover: "pic7",  en: { title: "War and Peace",                 author: "Leo Tolstoy" },              ar: { title: "الحرب والسلام",               author: "ليو تولستوي" } },
  { id: "b8",  copies: 3, cover: "pic8",  en: { title: "Anna Karenina",                 author: "Leo Tolstoy" },              ar: { title: "آنا كارينينا",               author: "ليو تولستوي" } },
  { id: "b9",  copies: 5, cover: "pic9",  en: { title: "The Great Gatsby",              author: "F. Scott Fitzgerald" },      ar: { title: "غاتسبي العظيم",              author: "ف. سكوت فيتزجيرالد" } },
  { id: "b10", copies: 4, cover: "pic10", en: { title: "To Kill a Mockingbird",         author: "Harper Lee" },               ar: { title: "أن تقتل طائراً بريئاً",       author: "هاربر لي" } },
  { id: "b11", copies: 6, cover: "pic11", en: { title: "Pride and Prejudice",           author: "Jane Austen" },              ar: { title: "كبرياء وتحامل",              author: "جين أوستن" } },
  { id: "b12", copies: 3, cover: "pic12", en: { title: "One Hundred Years of Solitude", author: "Gabriel Garcia Marquez" },   ar: { title: "مئة عام من العزلة",          author: "غابرييل غارسيا ماركيز" } },
  { id: "b13", copies: 2, cover: "pic13", en: { title: "The Catcher in the Rye",        author: "J.D. Salinger" },            ar: { title: "الحارس في حقل الشوفان",      author: "ج. د. سالينجر" } },
  { id: "b14", copies: 4, cover: "pic14", en: { title: "Brave New World",               author: "Aldous Huxley" },            ar: { title: "عالم جديد شجاع",             author: "ألدوس هكسلي" } },
  { id: "b15", copies: 5, cover: "pic15", en: { title: "The Lord of the Rings",         author: "J.R.R. Tolkien" },           ar: { title: "سيد الخواتم",                author: "ج. ر. ر. تولكين" } },
  { id: "b16", copies: 6, cover: "pic16", en: { title: "The Hobbit",                    author: "J.R.R. Tolkien" },           ar: { title: "الهوبيت",                    author: "ج. ر. ر. تولكين" } },
  { id: "b17", copies: 7, cover: "pic17", en: { title: "Animal Farm",                   author: "George Orwell" },            ar: { title: "مزرعة الحيوان",              author: "جورج أورويل" } },
  { id: "b18", copies: 8, cover: "pic18", en: { title: "The Little Prince",             author: "Antoine de Saint-Exupery" }, ar: { title: "الأمير الصغير",              author: "أنطوان دو سانت إكزوبيري" } },
  { id: "b19", copies: 5, cover: "pic19", en: { title: "The Alchemist",                 author: "Paulo Coelho" },             ar: { title: "الخيميائي",                  author: "باولو كويلو" } },
  { id: "b20", copies: 2, cover: "pic20", en: { title: "Don Quixote",                   author: "Miguel de Cervantes" },      ar: { title: "دون كيخوته",                 author: "ميغيل دي ثربانتس" } },
  { id: "b21", copies: 3, cover: "pic21", en: { title: "Moby-Dick",                     author: "Herman Melville" },          ar: { title: "موبي ديك",                   author: "هيرمان ملفيل" } },
  { id: "b22", copies: 4, cover: "pic22", en: { title: "The Odyssey",                   author: "Homer" },                    ar: { title: "الأوديسة",                   author: "هوميروس" } },
  { id: "b23", copies: 3, cover: "pic23", en: { title: "The Iliad",                     author: "Homer" },                    ar: { title: "الإلياذة",                   author: "هوميروس" } },
  { id: "b24", copies: 2, cover: "pic24", en: { title: "Divine Comedy",                 author: "Dante Alighieri" },          ar: { title: "الكوميديا الإلهية",          author: "دانتي أليغييري" } },
  { id: "b25", copies: 5, cover: "pic25", en: { title: "Hamlet",                        author: "William Shakespeare" },      ar: { title: "هاملت",                      author: "ويليام شكسبير" } },
  { id: "b26", copies: 4, cover: "pic26", en: { title: "Macbeth",                       author: "William Shakespeare" },      ar: { title: "ماكبث",                      author: "ويليام شكسبير" } },
  { id: "b27", copies: 3, cover: "pic27", en: { title: "Frankenstein",                  author: "Mary Shelley" },             ar: { title: "فرانكنشتاين",                author: "ماري شيلي" } },
  { id: "b28", copies: 4, cover: "pic28", en: { title: "Dracula",                       author: "Bram Stoker" },              ar: { title: "دراكولا",                    author: "برام ستوكر" } },
  { id: "b29", copies: 5, cover: "pic29", en: { title: "The Picture of Dorian Gray",    author: "Oscar Wilde" },              ar: { title: "صورة دوريان غراي",           author: "أوسكار وايلد" } },
  { id: "b30", copies: 3, cover: "pic30", en: { title: "Wuthering Heights",             author: "Emily Bronte" },             ar: { title: "مرتفعات وذرينغ",             author: "إيميلي برونتي" } }
];
