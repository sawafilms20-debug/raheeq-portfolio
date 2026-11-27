/* Builds the portfolio site: plain HTML pages, one folder per page.
 *
 *   node build.mjs
 *
 * Content comes from Raheeq's portfolio deck (2026). Each section of the deck
 * is its own page, reached from the home page's grid, the way the deck's own
 * buttons work. Edit the text here and run the build again. */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SITE = "https://portfolio.raheeqkanjo.com";
const MAIN = "https://raheeqkanjo.com/";
const EMAIL = "raheekkanjo@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/raheek-kanjo-942611295/";

/* ---------------------------------------------------------------- helpers */

const ICONS = {
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M8 5v4M16 5v4"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5V8Z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5Z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.500 1 2.500h6c0-1 .2-1.700 1-2.500A6 6 0 0 0 12 3Z"/>',
  megaphone: '<path d="m3 11 15-5v12L3 13Z"/><path d="M7 14v4a2 2 0 0 0 4 0v-2.700"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  palette: '<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7.500" r="1"/><circle cx="16" cy="10" r="1"/><path d="M12 21a3 3 0 0 1 0-6h2a2 2 0 0 0 2-2"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h6v16H6a2 2 0 0 0-2 2Z"/><path d="M20 5a2 2 0 0 0-2-2h-6v16h6a2 2 0 0 1 2 2Z"/>',
  window: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/>',
  star: '<path d="m12 3 2.700 5.600 6.100.900-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.900Z"/>',
  doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  users: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M16 4.500a3.500 3.500 0 0 1 0 7M18 14.500a6.500 6.500 0 0 1 3.500 5.500"/>',
  chat: '<path d="M4 5h16v11H9l-5 4Z"/>',
  scale: '<path d="M12 4v16M6 20h12M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0Zm14 0-3 7a3 3 0 0 0 6 0Z"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3Z"/>',
  pin: '<path d="M12 21s7-6.200 7-11a7 7 0 0 0-14 0c0 4.800 7 11 7 11Z"/><circle cx="12" cy="10" r="2.500"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
};
const icon = (n) => `<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[n].replace(/\.(\d)00/g, ".$1")}</svg></span>`;
const svg = (n) => `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n].replace(/\.(\d)00/g, ".$1")}</svg>`;
const ext = (href, label, ic) => `<a class="chip" href="${href}" target="_blank" rel="noopener">${ic ? svg(ic) : ""}${label}</a>`;

function page({ slug, title, short, desc, back, next, body }) {
  const url = `${SITE}/${slug ? slug + "/" : ""}`;
  const MENU = [
    ["strategy", "الاستراتيجية"],
    ["training", "التدريب"],
    ["scripts", "السكريبت"],
    ["brand", "بناء براند"],
    ["writing", "الكتابة"],
    ["career", "المسيرة"],
    ["learning", "التعلّم"],
  ];
  const top = (slug || "").split("/")[0];
  const menu = MENU.map(([s, l]) => `<a href="/${s}/"${s === top ? ' aria-current="page"' : ""}>${l}</a>`).join("");
  // Where am I: home › section › page.
  const crumbs = slug && slug !== "404"
    ? `<nav class="crumbs" aria-label="مسار الصفحة"><a href="/">الرئيسية</a>${back && back.href !== "/" ? ` <span>‹</span> <a href="${back.href}">${back.crumb || back.label}</a>` : ""} <span>‹</span> <b>${short || title}</b></nav>`
    : "";
  const pager = back || next
    ? `<nav class="pager" aria-label="التنقل بين الصفحات">${back ? `<a class="pill" href="${back.href}">→ ${back.label}</a>` : "<span></span>"}${next ? `<a class="pill next" href="${next.href}">${next.label || "التالي"} ←</a>` : ""}</nav>`
    : "";
  const full = `${title} | رحيق كنجو`;
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${full}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="رحيق كنجو — ملف الأعمال">
<meta property="og:locale" content="ar_AR">
<meta property="og:title" content="${full}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f6efe4">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alexandria:wght@300;400;500;600;700&display=swap">
<link rel="stylesheet" href="/assets/style.css">
</head>
<body>
<a class="skip" href="#main">تخطَّ إلى المحتوى</a>
<div class="wrap">
<header class="top">
  <a class="brand" href="/" aria-label="رحيق كنجو — الصفحة الرئيسية لملف الأعمال"><img src="/assets/logo.webp" alt="رحيق" width="360" height="470"></a>
  <nav class="menu" aria-label="أقسام ملف الأعمال">${menu}</nav>
  <a class="btn small" href="/contact/">تواصل معي</a>
</header>
<main id="main">
${crumbs}
${body}
${pager}
</main>
<footer>
  <span>© 2026 رحيق كنجو · ملف الأعمال</span>
  <span><a href="${MAIN}">raheeqkanjo.com</a> · <a href="/contact/">تواصل معي</a></span>
</footer>
</div>
</body>
</html>`;
}

const HOME = { href: "/", label: "الرئيسية" };
const TRAINING = { href: "/training/", label: "كل الدورات", crumb: "التدريب والتحدث" };
const head = (eyebrow, h1, lead, split = true) =>
  `<div class="head${lead && split ? " split" : ""}"><div><p class="eyebrow">${eyebrow}</p><h1>${h1}</h1></div>${lead ? `<p class="lead">${lead}</p>` : ""}</div>`;
const list = (items) =>
  `<ul class="list">${items.map(([ic, t]) => `<li>${icon(ic)}<span>${t}</span></li>`).join("")}</ul>`;
const strip = (stats, extra = "") =>
  `<div class="card gold strip"><div class="stats">${stats.map(([b, l]) => `<div class="stat"><b>${b}</b><span class="num-label">${l}</span></div>`).join("")}</div>${extra}</div>`;

/* ------------------------------------------------------------------ pages */

const AREAS = [
  ["strategy", "target", "استراتيجية البراند وقيادة المحتوى", "بناء حضور قادة ومؤسسين على LinkedIn."],
  ["training", "mic", "التدريب والتحدث", "دورات وورش ومؤتمرات."],
  ["scripts", "film", "السكريبت والحملات", "فيديو وإعلانات وحملات متكاملة."],
  ["brand", "box", "بناء براند من الصفر", "من الرسالة إلى الموقع والإعلان."],
  ["writing", "pen", "الكتابة الاحترافية", "Ghostwriting ومقالات وكتابة تسويقية."],
  ["career", "chart", "المسيرة المهنية", "من 2018 حتى اليوم."],
  ["learning", "cap", "التعلّم المستمر", "شهادات وبرامج تدريبية."],
  ["contact", "mail", "تواصل معي", "لنبدأ مشروعك القادم."],
];

const pages = [];

pages.push({
  slug: "",
  title: "ملف الأعمال",
  desc: "ملف أعمال رحيق كنجو: استراتيجية البراند وقيادة المحتوى على LinkedIn، التدريب والتحدث، السكريبت والحملات، وبناء العلامات من الصفر.",
  body: `<section class="hero">
  <div class="hero-photo"><img src="/assets/portrait.webp" alt="رحيق كنجو" width="900" height="885" fetchpriority="high"></div>
  <div>
    <p class="eyebrow" dir="ltr" style="text-align:right">Brand Strategist · Content Lead · Coach</p>
    <h1>رحيق كنجو</h1>
    <p class="sub">لكل علامة صوتٌ يشبهها، ومهمتي أن أجده.</p>
    <p class="lead">أهلاً، أنا رحيق. أؤمن أن لكل علامة صوتاً لا يشبه غيره، وأحبّ أن أساعد أصحابها على إيصاله بوضوح إلى جمهورهم. منذ 2018 وأنا أكتب وأبني استراتيجيات المحتوى لقادة ومؤسسين وعلامات تجارية، واليوم أدرّب الأشخاص على ما تعلّمته خلال هذه السنوات.</p>
    <a class="btn" href="#areas">تعرّف على أعمالي ←</a>
  </div>
</section>
<section id="areas">
  <div class="head split"><div><p class="eyebrow">مجالات عملي</p><h2 style="font-size:clamp(26px,4vw,38px)">من أين تحب أن تبدأ؟</h2></div><p class="lead">اختر مجالاً لتشاهد أعماله، وارجع إلى هذه الصفحة من أي قسم.</p></div>
  <div class="grid g4">
    ${AREAS.map(([s, ic, t, d]) => `<a class="card" href="/${s}/">${icon(ic)}<h3>${t}</h3><p>${d}</p></a>`).join("\n    ")}
  </div>
</section>`,
});

pages.push({
  slug: "strategy",
  short: "استراتيجية البراند",
  title: "استراتيجية البراند وقيادة المحتوى على LinkedIn",
  desc: "أقود فريق المحتوى في EXEEDin وأضع استراتيجية حسابات قادة ومؤسسين في الخليج: أكثر من مليون مشاهدة على ثلاثة حسابات.",
  back: HOME,
  next: { href: "/strategy/law-firm/" },
  body: `${head("الخبرة الحالية · EXEEDin · 2025 — حتى الآن", "قائدة المحتوى واستراتيجية البراند على LinkedIn", "أقود فريق المحتوى في EXEEDin، وأضع استراتيجية حسابات قادة ومؤسسين في الخليج: التموضع، والجمهور المستهدف، وخطة النشر، والكتابة، والمراجعة، وقراءة الأرقام كل شهر.")}
<section>
  <div class="card gold" style="margin-bottom:14px"><span class="num">1,000,000+</span><p>مشاهدة على ثلاثة حسابات أدرتُ محتواها</p></div>
  <div class="grid g3">
    <a class="card" href="/strategy/law-firm/"><span class="tag">01</span><h3>مؤسس مكتب محاماة في السعودية</h3><span class="num sm">7.4×</span><p>نمو المتابعين خلال 14 شهراً</p><span class="more">التفاصيل ←</span></a>
    <a class="card" href="/strategy/innovation/"><span class="tag">02</span><h3>مستشارة ابتكار مؤسسي</h3><span class="num sm">127,700</span><p>مشاهدة لمنشور واحد في الشهر الأول</p><span class="more">التفاصيل ←</span></a>
    <a class="card" href="/strategy/fertility/"><span class="tag">03</span><h3>أخصائية تغذية علاجية في الخصوبة</h3><span class="num sm">6×</span><p>نمو المشاهدات الشهرية خلال 5 أشهر</p><span class="more">التفاصيل ←</span></a>
  </div>
</section>
<section id="how">
  <div class="head split"><div><p class="eyebrow">دوري: مسؤولة المحتوى واستراتيجية المحتوى</p><h2 style="font-size:clamp(24px,3.6vw,34px)">كيف وصلنا إلى هذه الأرقام</h2></div><p class="lead">بنينا الاسم على LinkedIn لكل حساب بنظام واحد، وأنا مسؤولة عن الاستراتيجية والمحتوى من أول خطوة حتى قراءة النتائج.</p></div>
  <div class="grid g3">
    ${[
      ["التموضع والجمهور", "تحديد موقع كل شخصية في سوقها، والجمهور المستهدف بدقة: من نخاطب، وفي أي دولة، وبأي مسمى وظيفي."],
      ["أعمدة المحتوى", "قصة شخصية، رأي جريء، بحث علمي، محتوى تعليمي، منشور مثير للتفكير، ونشرة بريدية أسبوعية."],
      ["خطة نشر شهرية ثابتة", "تقويم شهري لكل حساب، بمعدل وصل إلى 22 منشوراً في الشهر دون انقطاع."],
      ["الكتابة بصوت صاحب الحساب", "لغة قريبة من ثقافة الخليج، وخطّاف قوي في السطر الأول، وزاوية واضحة لكل منشور."],
      ["سير عمل الفريق", "كتابة ← مراجعة العميل ← تصميم ← جدولة ← نشر، مع متابعة كل منشور على لوحة واحدة."],
      ["قراءة الأرقام كل شهر", "تقرير أداء شهري يحدد ما نكرره وما نوقفه، ويوجّه خطة الشهر التالي."],
    ].map(([t, d], i) => `<div class="card"><span class="step-n">0${i + 1}</span><h3>${t}</h3><p>${d}</p></div>`).join("\n    ")}
  </div>
</section>`,
});

const STRATEGY = { href: "/strategy/", label: "كل الحسابات", crumb: "استراتيجية البراند" };

pages.push({
  slug: "strategy/law-firm",
  short: "مكتب محاماة",
  title: "مؤسس مكتب محاماة في السعودية",
  desc: "من 870 متابعاً إلى 6,477 خلال 14 شهراً على LinkedIn: أعلى ثلاثة منشورات ولماذا نجحت.",
  back: STRATEGY,
  next: { href: "/strategy/innovation/" },
  body: `${head("الحساب 01 · يوليو 2025 — أغسطس 2026", "مؤسس مكتب محاماة في السعودية", "من 870 متابعاً إلى 6,477 خلال 14 شهراً. هذه أعلى 3 منشورات، ولماذا نجحت.")}
<div class="grid g3">
  ${[
    ["scale", "45,103", "منشور توعوي عن تسجيل العلامات التجارية في السعودية", "قصة حقيقية تطرح سؤالاً يهم كل صاحب مشروع، ثم تعطيه معلومة قانونية تحميه من خسارة. القارئ خرج بفائدة مباشرة فشاركه."],
    ["chart", "33,264", "قراءة في تطوّر الإدارات القانونية داخل الشركات الكبرى", "رأي مبني على تجربة من الداخل، يخاطب المدراء التنفيذيين والمستشارين القانونيين، فوصل إلى جمهور القرار الذي نستهدفه."],
    ["briefcase", "23,392", "نصائح عملية لمن يفكر بافتتاح مكتب محاماة", "نصيحة صريحة لجمهور محدد جداً، بصوت شخص عاش التجربة. كل محامٍ طموح رأى نفسه فيه، ففتح باب النقاش في التعليقات."],
  ].map(([ic, n, t, why], i) => `<div class="card">${icon(ic)}<span class="tag" dir="ltr">#${i + 1}</span><br><span class="num sm">${n}</span><p class="num-label">مشاهدة</p><h3 style="margin-top:8px">${t}</h3><hr class="rule"><p class="why">لماذا نجح؟</p><p>${why}</p></div>`).join("\n  ")}
</div>`,
});

pages.push({
  slug: "strategy/innovation",
  short: "مستشارة ابتكار",
  title: "مستشارة في الابتكار المؤسسي",
  desc: "127,700 مشاهدة لمنشور واحد في أول شهر من استلام الحساب، و145,600 مشاهدة خلال الشهر.",
  back: STRATEGY,
  next: { href: "/strategy/fertility/" },
  body: `${head("الحساب 02 · 2026", "مستشارة في الابتكار المؤسسي", "منشورات ونشرة بريدية أسبوعية، بصوت خبيرة تخاطب مدراء المؤسسات وقادتها.", false)}
<div class="grid g2">
  <div class="card gold">
    <p class="eyebrow">في أول شهر من استلامنا الحساب</p>
    <span class="num" style="font-size:clamp(40px,7vw,64px)">127,700</span>
    <p>مشاهدة لمنشور واحد</p>
    <p style="margin-top:12px;font-size:15.5px">منشور قصصي عن شركة عالمية تحوّلت من خسائر يومية إلى النجاح، وما تتعلمه المؤسسات العربية من تجربتها.</p>
    <div class="stats" style="display:flex;gap:30px;margin-top:22px">
      <div class="stat"><b>571</b><span class="num-label">إعجاب</span></div>
      <div class="stat"><b>40</b><span class="num-label">تعليق</span></div>
      <div class="stat"><b>42</b><span class="num-label">إعادة نشر</span></div>
    </div>
  </div>
  <div class="grid" style="align-content:start">
    <div class="card"><h3>الشهر الأول بالأرقام</h3>
      <div style="display:flex;gap:30px;flex-wrap:wrap;margin-top:10px">
        <div class="stat"><b class="num sm">145,600</b><span class="num-label">مشاهدة خلال الشهر</span></div>
        <div class="stat"><b class="num sm">825</b><span class="num-label">إعجاباً</span></div>
        <div class="stat"><b class="num sm">21</b><span class="num-label">منشوراً منتظماً</span></div>
      </div>
    </div>
    <div class="card"><h3>لماذا انتشر؟</h3><p>قصة تحوّل يعرفها الجميع، ورقم صادم في السطر الأول، ثم درس عملي موجّه لمدراء المؤسسات العربية. انتشار منشور واحد رفع حضور الحساب كله منذ الشهر الأول.</p></div>
  </div>
</div>`,
});

const MONTHS = [["مايو", 9.1], ["يونيو", 34.9], ["يوليو", 27.5], ["أغسطس", 48.8], ["سبتمبر", 20.9], ["أكتوبر", 56.0]];
pages.push({
  slug: "strategy/fertility",
  short: "أخصائية تغذية",
  title: "أخصائية تغذية علاجية متخصصة في الخصوبة",
  desc: "المشاهدات الشهرية تضاعفت 6 مرات خلال 5 أشهر، والمتابعون من 1,039 إلى 2,492.",
  back: STRATEGY,
  next: { href: "/strategy/#how", label: "كيف وصلنا" },
  body: `${head("الحساب 03 · مايو — أكتوبر 2026", "أخصائية تغذية علاجية متخصصة في الخصوبة", "محتوى علمي بلغة قريبة لجمهور نسائي في الخليج، يجمع القصة الشخصية والبحث العلمي ونشرة بريدية أسبوعية.", false)}
<div class="grid g2">
  <div class="card">
    <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><h3>إجمالي المشاهدات الشهرية</h3><span class="num-label">أكتوبر = 6 أضعاف مايو</span></div>
    <div class="bars" role="img" aria-label="المشاهدات الشهرية: ${MONTHS.map(([m, v]) => `${m} ${v} ألف`).join("، ")}">
      ${MONTHS.map(([m, v]) => `<div class="bar${m === "أكتوبر" ? " hi" : ""}"><span>${v.toFixed(1)}K</span><i style="height:${Math.round((v / 56) * 170)}px"></i>${m}</div>`).join("\n      ")}
    </div>
  </div>
  <div class="grid" style="align-content:start">
    <div class="card gold"><p class="eyebrow">المتابعون</p><span class="num">1,039 → 2,492</span><p>نمو 140% خلال 5 أشهر</p></div>
    <div class="card"><h3>أقوى منشورات أكتوبر</h3>
      <div class="rows">
        <div><span>منشور توعوي عن أسباب فقدان الحمل المتكرر</span><b>24,500</b></div>
        <div><span>قصة شخصية عن سبب اختيار التخصص</span><b>15,200</b></div>
        <div><span>رأي تخصصي في مشروب رائج</span><b>3,034</b></div>
      </div>
    </div>
  </div>
</div>`,
});

pages.push({
  slug: "training",
  short: "التدريب والتحدث",
  title: "مدرّبة ومتحدثة في بناء الحضور على LinkedIn",
  desc: "دورات وورش ومؤتمرات: تدريب في جامعة حمص، مؤتمر إكسيد للنمو على لينكدإن، وورشة ممولة من الاتحاد الأوروبي بـ400 مشارك.",
  back: HOME,
  next: { href: "/training/homs-university/" },
  body: `${head("LinkedIn Coach &amp; Speaker · 2026", "مدرّبة ومتحدثة في بناء الحضور على LinkedIn", "نقلت ما نطبّقه مع القادة في الخليج إلى الطلاب والمهنيين، حضورياً وأونلاين. اختر فعالية لتقرأ ماذا فعلت وكيف.")}
<div class="grid g3">
  <a class="card event" href="/training/homs-university/"><div class="ph"><img src="/assets/homs.webp" alt="رحيق كنجو تقدّم تدريباً في جامعة حمص" width="800" height="1200" loading="lazy"></div><div class="body"><span class="tag">جامعة حمص · 6 ساعات · حضوري</span><h3>LinkedIn: من بناء الملف إلى صناعة الفرص</h3><p>تدريب لطلاب الجامعة على بناء حضورهم المهني.</p><span class="more">التفاصيل ←</span></div></a>
  <a class="card event" href="/training/exeed-conference/"><div class="ph"><img src="/assets/conference.webp" alt="رحيق كنجو على منصة مؤتمر إكسيد" width="620" height="830" loading="lazy"></div><div class="body"><span class="tag">26 أيلول 2026 · متحدثة و MC</span><h3>مؤتمر إكسيد للنمو على لينكدإن</h3><p>متحدثة في الجلسة الحوارية ومقدّمة المؤتمر.</p><span class="more">التفاصيل ←</span></div></a>
  <a class="card event" href="/training/eu-workshop/"><div class="ph"><img src="/assets/eu-poster.webp" alt="ملصق ورشة صناعة المحتوى على لينكدإن" width="800" height="1067" loading="lazy" style="object-position:center 42%"></div><div class="body"><span class="tag">أونلاين · 4 ساعات · الاتحاد الأوروبي</span><h3>صناعة المحتوى والعلامة الشخصية</h3><p>400 مشارك، وتقييم 4.71 من 5.</p><span class="more">التفاصيل ←</span></div></a>
</div>`,
});

const eventBody = ({ eyebrow, h1, chips, what, how, stats, extra, photo, alt, contain, logos }) => `<div class="detail">
  <div>
    <div class="head" style="padding-bottom:6px"><div><p class="eyebrow">${eyebrow}</p><h1 style="font-size:clamp(26px,4vw,38px)">${h1}</h1></div></div>
    ${logos || ""}
    <div class="chips">${chips.map(([ic, t]) => `<span class="chip">${svg(ic)}${t}</span>`).join("")}</div>
    <h2 class="sub">ماذا فعلت</h2><p>${what}</p>
    <h2 class="sub">كيف فعلته</h2>${list(how)}
    <div style="margin-top:26px">${strip(stats, extra)}</div>
  </div>
  <div class="detail-photo${contain ? " contain" : ""}"><img src="/assets/${photo}" alt="${alt}" loading="lazy"></div>
</div>`;

pages.push({
  slug: "training/homs-university",
  short: "جامعة حمص",
  title: "LinkedIn: من بناء الملف إلى صناعة الفرص — جامعة حمص",
  desc: "تدريب حضوري من 6 ساعات لطلاب جامعة حمص على بناء حضورهم المهني على LinkedIn قبل التخرج.",
  back: TRAINING,
  next: { href: "/training/exeed-conference/" },
  body: eventBody({
    eyebrow: "التدريب · جامعة حمص",
    h1: "LinkedIn: من بناء الملف إلى صناعة الفرص",
    chips: [["pin", "جامعة حمص"], ["calendar", "2 و5 نوفمبر 2026"], ["clock", "6 ساعات تدريبية"], ["users", "حضوري لطلاب الجامعة"]],
    what: "صمّمتُ التدريب وقدّمته لطلاب الجامعة بتنظيم اتحاد طلبة سوريا فرع حمص ونادي فوكس ميديا، لأساعدهم على بدء حضورهم المهني قبل التخرج.",
    how: [
      ["target", "بدأت بالسؤال: لماذا أبدأ وأنا طالب؟ فهم السوق، والتعلّم من الخريجين، وعرض التجربة مبكراً."],
      ["doc", "بنينا الملف الشخصي خطوة بخطوة، وكيف تُبرز المشاريع والشهادات حتى بدون خبرة."],
      ["users", "استراتيجيات التواصل مع الخبراء ومسؤولي التوظيف، وأسرار البحث عن التدريب والوظائف."],
    ],
    stats: [["6", "ساعات تدريبية"], ["2", "يوما تدريب"], ["حضوري", "في قاعة الجامعة"]],
    photo: "homs.webp",
    alt: "رحيق كنجو تقدّم تدريب LinkedIn لطلاب جامعة حمص",
  }),
});

pages.push({
  slug: "training/exeed-conference",
  short: "مؤتمر إكسيد",
  title: "مؤتمر إكسيد للنمو على لينكدإن",
  desc: "متحدثة في الجلسة الحوارية ومقدّمة (MC) لمؤتمر إكسيد للنمو على لينكدإن في نسخته الأولى، 26 أيلول 2026.",
  back: TRAINING,
  next: { href: "/training/eu-workshop/" },
  body: eventBody({
    eyebrow: "التحدث · مؤتمر",
    h1: "مؤتمر إكسيد للنمو على لينكدإن",
    chips: [["pin", "سوريا"], ["calendar", "26 أيلول 2026"], ["mic", "متحدثة ومقدّمة (MC)"], ["star", "النسخة الأولى"]],
    what: "كنت متحدثة في الجلسة الحوارية ومقدّمة للمؤتمر في نسخته الأولى، بصفتي مسؤولة الاستراتيجية في EXEEDin وخبيرة بناء العلامات على LinkedIn.",
    how: [
      ["mic", "أدرتُ فقرات المؤتمر وقدّمت المتحدثين وربطت الجلسات ببعضها."],
      ["chat", "شاركت في الجلسة الحوارية بخبرتي العملية في بناء حضور القادة والمؤسسين."],
      ["bulb", "نقلت ما نطبّقه فعلاً مع العملاء إلى أمثلة يفهمها الحضور ويطبّقونها."],
    ],
    stats: [["متحدثة", "في الجلسة الحوارية"], ["MC", "لفقرات المؤتمر"], ["2026", "النسخة الأولى"]],
    photo: "conference.webp",
    alt: "رحيق كنجو تتحدث على منصة مؤتمر إكسيد للنمو على لينكدإن",
  }),
});

const REVIEWS = [
  ["«أول مرة بحضر هيك ورشة، استفدت كتير وأخدت معلومات جديدة ما كنت بعرفها أبداً… خاصةً كيف أعمل محتوى وكيف أجذب القارئ.»", "طالبة هندسة · سنة ثانية", true],
  ["«عاملة حساب من سنتين، بس هي أول مرة بعرف استخدمه، وصرت أعرف شو لازم أعمل وكيف أتوجّه.»", "مشاركة على أبواب سوق العمل", true],
  ["«أعجبني الأسلوب الواضح في الشرح، حيث ركّز على تطبيق الخطوات الحقيقية لإنشاء ملف احترافي على لينكدإن.»", "مشارك", true],
  ["«الكورس ممتاز جداً وخاصة للمبتدئين، وغطّى كثيراً من الجوانب لم أعرف بوجودها أساساً.»", "مشارك", false],
];
pages.push({
  slug: "training/eu-workshop",
  short: "ورشة الاتحاد الأوروبي",
  title: "صناعة المحتوى والعلامة الشخصية على LinkedIn — ورشة ممولة من الاتحاد الأوروبي",
  desc: "ندوتان مباشرتان ضمن برنامج Mediterranean Youth in Action: 400 مشارك، 107 تقييمات، ومتوسط تقييم 4.71 من 5.",
  back: TRAINING,
  next: { href: "#reviews", label: "التقييمات" },
  body: `${eventBody({
    eyebrow: "التدريب · أونلاين · بتمويل من الاتحاد الأوروبي",
    h1: "صناعة المحتوى والعلامة الشخصية على LinkedIn",
    logos: `<img src="/assets/eu-logos.webp" alt="مؤسسة آنا ليند، Youth in Action، بتمويل من الاتحاد الأوروبي" width="654" height="68" style="max-width:330px;margin-top:10px;border-radius:6px">`,
    chips: [["window", "أونلاين"], ["calendar", "أكتوبر 2026"], ["clock", "4 ساعات"], ["globe", "Mediterranean Youth in Action · مؤسسة آنا ليند"]],
    what: "قدّمت ندوتين مباشرتين ضمن برنامج ممول من الاتحاد الأوروبي: صناعة المحتوى على LinkedIn، وكيف يحوّل المهندس خبرته إلى علامة شخصية.",
    how: [
      ["doc", "شرحت كل قسم في الملف بإطار عملي، مثل قسم About: الخطوة المهنية التالية، ودليل من مشروع، ومشكلة حلّها، ومسارك واهتمامك."],
      ["pen", "علّمتهم كيف يختارون الفكرة ويكتبون منشوراً يجذب القارئ."],
      ["chat", "جلسة تفاعلية أجبت فيها مباشرة عن أسئلة المشاركين في الدردشة."],
    ],
    stats: [["400", "مشارك"], ["107", "تقييمات"], ["4.71/5", "متوسط التقييم"]],
    extra: `<a class="btn light" href="#reviews">اقرأ التقييمات ←</a>`,
    photo: "eu-poster.webp",
    alt: "ملصق ورشة صناعة المحتوى على لينكدإن مع الكوتش رحيق كنجو",
    contain: true,
  })}
<section id="reviews">
  <div class="head split"><div><p class="eyebrow">تقييمات ورشة الاتحاد الأوروبي</p><h2 style="font-size:clamp(24px,3.6vw,34px)">ماذا قال المتدربون؟</h2><p class="lead">من تقرير تقييم ورشة "صناعة المحتوى على لينكدإن" · أونلاين · 26 أكتوبر 2026</p></div>
    <div class="grid" style="grid-template-columns:1fr 1fr"><div class="card gold"><span class="num">4.71 / 5</span><p>متوسط التقييم</p></div><div class="card"><span class="num">107</span><p>تقييماً من الحضور</p></div></div></div>
  <div class="grid g2">
    ${REVIEWS.map(([q, who, stars]) => `<figure class="card"><blockquote class="quote">${q}</blockquote><figcaption class="tag">${who}${stars ? ` · <span class="stars" aria-label="5 من 5">★★★★★</span>` : ""}</figcaption></figure>`).join("\n    ")}
  </div>
</section>`,
});

const DOC = "https://docs.google.com/document/d/";
pages.push({
  slug: "scripts",
  short: "السكريبت والحملات",
  title: "السكريبت والحملات الإعلانية",
  desc: "سكريبتات فيديو وإعلانات وحملات متكاملة منذ 2020: سكريبت إعلاني لجهة صحية خليجية، حلقات يوتيوب معرفية، وعيّنات في مجالات مختلفة.",
  back: HOME,
  next: { href: "/brand/" },
  body: `${head("السكريبت والحملات الإعلانية", "قصص قصيرة تبيع الفكرة", "أكتب سكريبتات الفيديو والإعلانات منذ 2020، وأبنيها على قصة واضحة ورسالة واحدة يتذكرها المشاهد.")}
<div class="grid g2">
  <div class="card gold">
    <p class="eyebrow">Lilac Marketing Events · دبي · 2025 · كتبتُ كل كلمة في الحملات</p>
    <ul class="list">
      ${[
        ["bulb", "فكرة الحملة ورسالتها الأساسية", "أبدأ من سؤال واحد: ماذا نريد أن يشعر به الجمهور ويفعله؟"],
        ["film", "سكريبتات الفيديو الإعلانية", "قصة قصيرة بخطّاف في الثواني الأولى ورسالة واحدة في النهاية."],
        ["megaphone", "محتوى الحملات الإعلانية", "نصوص الإعلانات الممولة، والعناوين، ودعوات الإجراء لكل منصة."],
        ["phone", "محتوى السوشيال ميديا", "منشورات تواكب الحملة يوماً بيوم بنفس النبرة."],
        ["palette", "توجيه فريق التصميم", "بريف واضح لكل تصميم حتى يطابق شخصية العلامة وهويتها."],
      ].map(([ic, t, d]) => `<li>${icon(ic)}<span><b>${t}</b><small>${d}</small></span></li>`).join("\n      ")}
    </ul>
  </div>
  <div class="grid" style="align-content:start">
    <div class="card"><span class="tag">سكريبت إعلاني</span><h3>فيلم قصير لجائزة تميّز تابعة لجهة صحية خليجية</h3><div class="chips">${ext(DOC + "1qLXHuL_NtoeU52giriGgp-0z7U9nP8Yk/edit", "اقرأ السكريبت", "doc")}${ext("https://youtu.be/PZ4oo1J-vMA", "شاهد الفيديو", "video")}</div></div>
    <div class="card"><span class="tag">سكريبتات يوتيوب</span><h3>حلقات معرفية لقناة تعليمية</h3><div class="chips">${ext(DOC + "1WqIgastIUYHv0Cr6EBItmqoxcruQsLJOyGBK58hCUzU/edit", "اقرأ السكريبت", "doc")}${ext("https://youtu.be/wtQDlCD5POI", "شاهد الفيديو", "video")}</div></div>
    <div class="card"><span class="tag">مجالات كتبت فيها</span><h3>عيّنات من سكريبتات في مجالات مختلفة</h3><div class="chips">${ext(DOC + "1dr7RoSwzfIHsiPme09nUpfkK4Ift0pN8II7rMKN1y1c/edit", "عقارات", "doc")}${ext(DOC + "1D7qIvgzzjuXp50i4bL_mBaHE0lacgog54NQ7MzUJBUU/edit", "فلسفة", "doc")}${ext("https://www.facebook.com/share/v/1WcUCvP1wj/", "تصميم", "video")}${ext(DOC + "1RQYiGYQOc1crMpAl4ZJh1Sj30tHkBBY8HTZmhHkD1wk/edit", "علم نفس", "doc")}</div></div>
  </div>
</div>`,
});

pages.push({
  slug: "brand",
  title: "بناء براند من الصفر",
  desc: "بناء علامة أحد أهم عملاء Lilac Marketing Events في دبي من الصفر: الرسالة، الإعلانات، الدورات، الموقع، وتوجيه التصميم.",
  back: HOME,
  next: { href: "/writing/" },
  body: `${head("بناء براند من الصفر · Lilac Marketing Events · دبي", "علامة جديدة، برسالة واضحة من اليوم الأول", "مع فريق المحتوى، بنينا براند أحد أهم عملاء الشركة من الصفر.")}
<div class="grid g3">
  <div class="card sand">${icon("target")}<p class="why">التحدي</p><p style="color:var(--ink)">عميل رئيسي يدخل السوق بلا هوية واضحة ولا صوت يميّزه.</p></div>
  <div class="card gold">${icon("pen")}<p class="why" style="color:#fff">دوري</p><p>كتبتُ كل شيء، من الرسالة الأساسية إلى آخر سطر في الموقع، ووجّهت فريق التصميم ليطابق كل تصميم شخصية العلامة.</p></div>
  <div class="card sand">${icon("star")}<p class="why">ما خرجنا به</p><p style="color:var(--ink)">علامة تتكلم بصوت واحد وشكل واحد في كل منصة، من الإعلان إلى الدورة إلى الموقع.</p></div>
</div>
<section style="margin-top:14px">
  <div class="grid g4" style="grid-template-columns:repeat(auto-fit,minmax(180px,1fr))">
    ${[
      ["phone", "محتوى السوشيال ميديا", "خطة محتوى ومنشورات بصوت العلامة من أول يوم."],
      ["megaphone", "النصوص الإعلانية", "إعلانات الإطلاق والحملات الممولة."],
      ["book", "محتوى الدورات", "كتابة المادة التعليمية لدورات العميل."],
      ["window", "محتوى الموقع", "صفحات الموقع من الرئيسية إلى \"من نحن\"."],
      ["palette", "توجيه التصميم", "بريف لكل تصميم يطابق شخصية العلامة."],
    ].map(([ic, t, d]) => `<div class="card">${icon(ic)}<h3>${t}</h3><p>${d}</p></div>`).join("\n    ")}
  </div>
</section>`,
});

pages.push({
  slug: "writing",
  title: "الكتابة الاحترافية",
  desc: "Ghostwriting على LinkedIn: أكثر من 100 منشور شهرياً لمكاتب محاماة رائدة في السعودية، ومقالات وكتابة تسويقية.",
  back: HOME,
  next: { href: "/career/" },
  body: `${head("الكتابة الاحترافية", "أكتب بصوت غيري، وكأنه صوته تماماً")}
<div class="grid g2">
  <div class="card gold"><p class="eyebrow">Ghostwriting على LinkedIn</p><span class="num">100+</span><p style="font-size:15.5px">منشور شهرياً لمكاتب محاماة رائدة في السعودية، بمحتوى يناسب مجالها وثقافة الخليج.</p></div>
  <div class="card"><span class="tag">مدرّب مسار مهني في السعودية</span><h3>منشورات LinkedIn، ومادة دورة تدريبية، ودليل مهني كامل</h3><div class="chips">${ext(DOC + "1hx0qjKynlwR8eumG-M0Uq5B978jWfPG1SYgSTfgAtME/edit", "اقرأ عيّنة من العمل", "doc")}</div></div>
</div>
<section>
  <h2 style="font-size:17px">ما أكتبه أيضاً</h2>
  <div class="chips">${["كتابة إعلانية (Copywriting)", "كتابة تجربة المستخدم (UX Writing)", "منشورات السوشيال ميديا", "ملفات تعريف الشركات", "سرد القصص", "حملات البريد الإلكتروني", "مقالات طبية ومتخصصة"].map((t) => `<span class="chip">${t}</span>`).join("")}</div>
</section>`,
});

pages.push({
  slug: "career",
  title: "المسيرة المهنية",
  desc: "من كاتبة مقالات طبية في 2018 إلى قائدة محتوى واستراتيجية براند ومدرّبة LinkedIn في 2026.",
  back: HOME,
  next: { href: "/learning/" },
  body: `${head("المسيرة المهنية", "من كاتبة مقالات إلى قائدة محتوى", "من 2018 حتى اليوم، وعملت مع جميع هذه الجهات عن بُعد.")}
<ol class="grid g4" style="list-style:none">
  ${[
    ["doc", "2018", "كاتبة مقالات طبية", "Alshaar Company"],
    ["phone", "2020", "محتوى سوشيال وسكريبت", "MS. Brazilian"],
    ["film", "2022", "كاتبة سكريبت و Ghostwriter", "MASAFH"],
    ["pen", "2023", "Ghostwriter", "وزارة التعليم السويدية"],
    ["chat", "2024", "محتوى السوشيال ميديا", "Step One · Tareeky"],
    ["megaphone", "2025", "كاتبة سكريبت ومحتوى حملات", "Lilac Marketing Events · دبي"],
    ["target", "2025", "Brand Strategist &amp; Content Lead", "EXEEDin", true],
    ["mic", "2026", "LinkedIn Coach &amp; Speaker", "جامعات ومؤتمرات وبرامج دولية", true],
  ].map(([ic, y, t, org, gold]) => `<li class="card${gold ? " gold" : ""}">${icon(ic)}<span class="year">${y}</span><h3>${t}</h3><p>${org}</p></li>`).join("\n  ")}
</ol>`,
});

pages.push({
  slug: "learning",
  title: "التعلّم المستمر",
  desc: "شهادات وبرامج تدريبية: كتابة المحتوى التسويقي والإعلاني من Rami Badrah Academy، وفن سرد القصص من IESE Business School.",
  back: HOME,
  next: { href: "/contact/" },
  body: `${head("التعلّم المستمر", "9 سنوات من العمل لا تعني أن نتوقف عن التعلّم", "أخصّص وقتاً كل عام لأتعلّم أدوات جديدة وأعيد النظر في طريقتي، حتى يبقى ما أكتبه طازجاً.")}
<div class="grid g2">
  <div class="card cert"><div class="ph"><img src="/assets/cert-a.webp" alt="شهادة إتمام برنامج كتابة المحتوى التسويقي والإعلاني من Rami Badrah Academy" width="559" height="398" loading="lazy"></div><h3>كتابة المحتوى التسويقي والإعلاني</h3><span class="tag">Rami Badrah Academy · المملكة المتحدة · أكتوبر — ديسمبر 2025</span><p>برنامج تدريبي شامل من 45 ساعة.</p></div>
  <div class="card cert"><div class="ph"><img src="/assets/cert-b.webp" alt="شهادة دورة فن سرد القصص من IESE Business School عبر Coursera" width="557" height="402" loading="lazy"></div><h3>فن سرد القصص (The Art of Storytelling)</h3><span class="tag">IESE Business School · عبر Coursera · يوليو 2026</span><p>دورة معتمدة من كلية IESE لإدارة الأعمال.</p></div>
</div>`,
});

pages.push({
  slug: "contact",
  title: "تواصل معي",
  desc: "لنبنِ صوت علامتك معاً: استراتيجية براند، وكتابة بصوتك، وسكريبتات وحملات، وتدريب لفريقك.",
  back: HOME,
  body: `<div class="contact" style="padding-top:20px">
  <div>
    <p class="eyebrow">لنعمل معاً</p>
    <h1>لنبنِ صوت علامتك معاً</h1>
    <p class="lead" style="margin-top:12px">استراتيجية براند، وكتابة بصوتك، وسكريبتات وحملات، وتدريب لفريقك.</p>
    <div class="contact-links">
      <a href="${MAIN}">raheeqkanjo.com</a>
      <a href="mailto:${EMAIL}">${EMAIL}</a>
      <a href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn: Raheek Kanjo</a>
    </div>
  </div>
  <div class="logo-big"><img src="/assets/logo.webp" alt="شعار رحيق" width="360" height="470"></div>
</div>`,
});

/* ------------------------------------------------------------------ write */

for (const p of pages) {
  const dir = path.join(ROOT, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), page(p));
}
fs.writeFileSync(path.join(ROOT, "CNAME"), "portfolio.raheeqkanjo.com\n");
fs.writeFileSync(path.join(ROOT, ".nojekyll"), "");
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(
  path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${SITE}/${p.slug ? p.slug + "/" : ""}</loc></url>`).join("\n")}\n</urlset>\n`
);
fs.writeFileSync(path.join(ROOT, "404.html"), page({ slug: "404", title: "الصفحة غير موجودة", desc: "الصفحة غير موجودة.", back: HOME, body: `<div class="head"><div><p class="eyebrow">404</p><h1>هذه الصفحة غير موجودة</h1></div><p class="lead">ارجع إلى <a href="/" style="color:var(--gold-text);font-weight:600">الصفحة الرئيسية</a> واختر مجالاً من هناك.</p></div>` }).replace(/<link rel="canonical"[^>]*>\n/, '<meta name="robots" content="noindex">\n'));
console.log(`built ${pages.length} pages`);
