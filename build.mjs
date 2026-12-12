/* Builds the portfolio site: plain HTML pages, one folder per page.
 *
 *   node build.mjs
 *
 * Content comes from Raheeq's portfolio deck (2026). Each section of the deck
 * is its own page, reached from the table of contents on the home page.
 * Edit the text here and run the build again. */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SITE = "https://portfolio.raheeqkanjo.com";
const MAIN = "https://raheeqkanjo.com/";
const EMAIL = "raheekkanjo@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/raheek-kanjo-942611295/";
const DOC = "https://docs.google.com/document/d/";

/* ---------------------------------------------------------------- shell */

const MENU = [
  ["strategy", "الاستراتيجية"],
  ["training", "التدريب"],
  ["scripts", "السكريبت"],
  ["brand", "بناء براند"],
  ["writing", "الكتابة"],
  ["career", "المسيرة"],
  ["learning", "التعلّم"],
];

const pages = [];
const titleOf = (href) => {
  const slug = href.replace(/^\/|\/$/g, "").split("#")[0];
  const p = pages.find((x) => x.slug === slug);
  return p ? p.short || p.title : "";
};


/* Structured data: the portfolio is one more page about the same person the main
   site describes, so it points at that site's Person node instead of inventing one. */
const PERSON_ID = "https://raheeqkanjo.com/#person";
const PERSON = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "رحيق كنجو",
  alternateName: ["Raheeq Kanjo", "Raheek Kanjo", "رحيق كنجو"],
  url: MAIN,
  image: `${SITE}/assets/portrait.webp`,
  jobTitle: "Brand Strategist · Content Lead · Coach",
  sameAs: ["https://www.linkedin.com/in/raheekkanjo/", "https://www.instagram.com/raheek_kanjo/", "https://www.facebook.com/raheeq.kanjo/"],
};
function jsonLd({ slug, full, desc, url, back, short, title }) {
  if (slug === "404") return "";
  const graph = [
    { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "رحيق كنجو — ملف الأعمال", inLanguage: "ar", publisher: { "@id": PERSON_ID } },
    PERSON,
  ];
  if (!slug) {
    graph.push({ "@type": "ProfilePage", "@id": `${url}#page`, url, name: full, description: desc, inLanguage: "ar", isPartOf: { "@id": `${SITE}/#website` }, mainEntity: { "@id": PERSON_ID }, primaryImageOfPage: `${SITE}/assets/portrait.webp` });
  } else {
    const items = [{ name: "الفهرس", item: `${SITE}/` }];
    if (back && back.href !== "/") items.push({ name: back.crumb || back.label, item: `${SITE}${back.href}` });
    items.push({ name: short || title, item: url });
    graph.push(
      { "@type": "WebPage", "@id": `${url}#page`, url, name: full, description: desc, inLanguage: "ar", isPartOf: { "@id": `${SITE}/#website` }, about: { "@id": PERSON_ID }, author: { "@id": PERSON_ID }, breadcrumb: { "@id": `${url}#breadcrumb` } },
      { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: x.item })) }
    );
  }
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return `<script type="application/ld+json">${json}</script>\n`;
}

function page({ slug, title, short, desc, back, next, body, bare }) {
  const url = `${SITE}/${slug ? slug + "/" : ""}`;
  const top = (slug || "").split("/")[0];
  const menu = MENU.map(([s, l]) => `<a href="/${s}/"${s === top ? ' aria-current="page"' : ""}>${l}</a>`).join("");
  const crumbs = slug && slug !== "404"
    ? `<nav class="crumbs" aria-label="مسار الصفحة"><a href="/">الفهرس</a>${back && back.href !== "/" ? `<span>/</span><a href="${back.href}">${back.crumb}</a>` : ""}<span>/</span><span>${short || title}</span></nav>`
    : "";
  const pager = next
    ? `<nav class="pager" aria-label="التنقل بين الصفحات"><a class="back" href="${back ? back.href : "/"}">→ ${back ? back.label : "الفهرس"}</a><a class="next" href="${next.href}"><small>${next.label || "التالي"}</small><b>${next.title || titleOf(next.href)} ←</b></a></nav>`
    : "";
  const full = slug ? `${title} | رحيق كنجو` : "رحيق كنجو | ملف الأعمال: استراتيجية البراند ومحتوى LinkedIn";
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${full}</title>
<meta name="description" content="${desc}">
${slug === "404" ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="${slug ? "article" : "profile"}">
<meta property="og:site_name" content="رحيق كنجو — ملف الأعمال">
<meta property="og:locale" content="ar_AR">
<meta property="og:title" content="${full}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="رحيق كنجو — ملف الأعمال">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${full}">
<meta name="twitter:description" content="${desc}">
<meta name="author" content="رحيق كنجو">
<link rel="author" href="${MAIN}">
${jsonLd({ slug, full, desc, url, back, short, title })}
<meta name="theme-color" content="#f3eadb">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@700&family=El+Messiri:wght@500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=Tajawal:wght@300;400;500;700&display=swap">
<link rel="stylesheet" href="/assets/style.css">
</head>
<body>
<a class="skip" href="#main">تخطَّ إلى المحتوى</a>
<div class="wrap">
<header class="mast">
  <a class="brand" href="/" aria-label="رحيق كنجو — فهرس ملف الأعمال"><img src="/assets/logo.webp" alt="رحيق" width="360" height="470"></a>
  <nav aria-label="أقسام ملف الأعمال">${menu}</nav>
  <a class="say" href="/contact/">تواصل معي</a>
</header>
<main id="main">
${bare ? "" : crumbs}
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

/* -------------------------------------------------------------- pieces */

const n = (v) => `<span class="num">${v}</span>`;
const ph = (num, eyebrow, h1, lead, small, art) =>
  `<header class="ph${lead ? " has-lead" : ""}${small ? " small" : ""}${art ? " has-art" : ""}"><span class="ph-n" aria-hidden="true">${num}</span>${art ? `<img class="ph-art" src="/assets/art-${art}.webp" alt="" aria-hidden="true">` : ""}<div><p class="eyebrow">${eyebrow}</p><h1>${h1}</h1></div>${lead ? `<p class="lead">${lead}</p>` : ""}</header>`;
const ext = (href, label) => `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;
const HOME = { href: "/", label: "الفهرس" };
const STRATEGY = { href: "/strategy/", label: "كل الحسابات", crumb: "الاستراتيجية" };
const TRAINING = { href: "/training/", label: "كل الفعاليات", crumb: "التدريب والتحدث" };

const AREAS = [
  ["strategy", "استراتيجية البراند وقيادة المحتوى", "بناء حضور قادة ومؤسسين على LinkedIn."],
  ["training", "التدريب والتحدث", "دورات وورش ومؤتمرات."],
  ["scripts", "السكريبت والحملات", "فيديو وإعلانات وحملات متكاملة."],
  ["brand", "بناء براند من الصفر", "من الرسالة إلى الموقع والإعلان."],
  ["writing", "الكتابة الاحترافية", "Ghostwriting ومقالات وكتابة تسويقية."],
  ["career", "المسيرة المهنية", "من 2018 حتى اليوم."],
  ["learning", "التعلّم المستمر", "شهادات وبرامج تدريبية."],
  ["contact", "تواصل معي", "لنبدأ مشروعك القادم."],
];
const no = (slug) => String(AREAS.findIndex((a) => a[0] === slug) + 1).padStart(2, "0");

/* --------------------------------------------------------------- cover */

pages.push({
  slug: "",
  title: "ملف الأعمال",
  desc: "ملف أعمال رحيق كنجو: استراتيجية البراند وقيادة المحتوى على LinkedIn، التدريب والتحدث، السكريبت والحملات، وبناء العلامات من الصفر.",
  bare: true,
  body: `<section class="cover">
  <div class="cover-text">
    <p class="cover-roles">Brand Strategist · Content Lead · Coach</p>
    <h1 class="cover-name">رحيق كنجو</h1>
    <p class="cover-line">لكل علامة صوتٌ يشبهها، ومهمتي أن أجده.</p>
    <p class="lead">أهلاً، أنا رحيق. أؤمن أن لكل علامة صوتاً لا يشبه غيره، وأحبّ أن أساعد أصحابها على إيصاله بوضوح إلى جمهورهم. منذ 2018 وأنا أكتب وأبني استراتيجيات المحتوى لقادة ومؤسسين وعلامات تجارية، واليوم أدرّب الأشخاص على ما تعلّمته خلال هذه السنوات.</p>
  </div>
  <div class="cover-photo">
    <div class="arch"><img src="/assets/portrait.webp" alt="رحيق كنجو" width="900" height="885" fetchpriority="high"></div>
    <div class="stamp" aria-hidden="true"><span><b>2026</b>Portfolio</span></div>
  </div>
</section>
<section id="toc">
  <div class="toc-head"><h2>مجالات عملي</h2></div>
  <nav class="toc" aria-label="الفهرس">
    ${AREAS.map(([s, t, d], i) => `<a href="/${s}/"><span class="n">${String(i + 1).padStart(2, "0")}</span><span class="t">${t}</span><span class="d">${d}</span><img class="ill" src="/assets/art-${s}.webp" alt="" loading="lazy"><span class="arr" aria-hidden="true">←</span></a>`).join("\n    ")}
  </nav>
</section>`,
});

/* ------------------------------------------------------------ strategy */

pages.push({
  slug: "strategy",
  short: "الاستراتيجية",
  title: "استراتيجية البراند وقيادة المحتوى على LinkedIn",
  desc: "أقود فريق المحتوى في EXEEDin وأضع استراتيجية حسابات قادة ومؤسسين في الخليج: أكثر من مليون مشاهدة على ثلاثة حسابات.",
  back: HOME,
  next: { href: "/strategy/law-firm/", label: "الحساب الأول" },
  body: `${ph(no("strategy"), "الخبرة الحالية · EXEEDin · 2025 — حتى الآن", "قائدة المحتوى واستراتيجية البراند على LinkedIn", "أقود فريق المحتوى في EXEEDin، وأضع استراتيجية حسابات قادة ومؤسسين في الخليج: التموضع، والجمهور المستهدف، وخطة النشر، والكتابة، والمراجعة، وقراءة الأرقام كل شهر.", false, "strategy")}
<div class="mega">${n("1,000,000+")}<p>مشاهدة على ثلاثة حسابات أدرتُ محتواها</p></div>
<nav class="cases" aria-label="الحسابات الثلاثة">
  <a href="/strategy/law-firm/"><span class="n">01</span><h3>مؤسس مكتب محاماة في السعودية</h3><span class="fig">${n("7.4×")}<span>نمو المتابعين خلال 14 شهراً</span></span><span class="more">التفاصيل ←</span></a>
  <a href="/strategy/innovation/"><span class="n">02</span><h3>مستشارة ابتكار مؤسسي</h3><span class="fig">${n("127,700")}<span>مشاهدة لمنشور واحد في الشهر الأول</span></span><span class="more">التفاصيل ←</span></a>
  <a href="/strategy/fertility/"><span class="n">03</span><h3>أخصائية تغذية علاجية في الخصوبة</h3><span class="fig">${n("6×")}<span>نمو المشاهدات الشهرية خلال 5 أشهر</span></span><span class="more">التفاصيل ←</span></a>
</nav>
<section class="sec" id="how">
  <div class="duo" style="align-items:end;margin-bottom:24px"><div><p class="kicker">دوري: مسؤولة المحتوى واستراتيجية المحتوى</p><h2 class="sec-title">كيف وصلنا إلى هذه الأرقام</h2></div><p class="lead">بنينا الاسم على LinkedIn لكل حساب بنظام واحد، وأنا مسؤولة عن الاستراتيجية والمحتوى من أول خطوة حتى قراءة النتائج.</p></div>
  <ol class="steps">
    ${[
      ["التموضع والجمهور", "تحديد موقع كل شخصية في سوقها، والجمهور المستهدف بدقة: من نخاطب، وفي أي دولة، وبأي مسمى وظيفي."],
      ["أعمدة المحتوى", "قصة شخصية، رأي جريء، بحث علمي، محتوى تعليمي، منشور مثير للتفكير، ونشرة بريدية أسبوعية."],
      ["خطة نشر شهرية ثابتة", "تقويم شهري لكل حساب، بمعدل وصل إلى 22 منشوراً في الشهر دون انقطاع."],
      ["الكتابة بصوت صاحب الحساب", "لغة قريبة من ثقافة الخليج، وخطّاف قوي في السطر الأول، وزاوية واضحة لكل منشور."],
      ["سير عمل الفريق", "كتابة ← مراجعة العميل ← تصميم ← جدولة ← نشر، مع متابعة كل منشور على لوحة واحدة."],
      ["قراءة الأرقام كل شهر", "تقرير أداء شهري يحدد ما نكرره وما نوقفه، ويوجّه خطة الشهر التالي."],
    ].map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join("\n    ")}
  </ol>
</section>`,
});

pages.push({
  slug: "strategy/law-firm",
  short: "مكتب محاماة",
  title: "مؤسس مكتب محاماة في السعودية",
  desc: "من 870 متابعاً إلى 6,477 خلال 14 شهراً على LinkedIn: أعلى ثلاثة منشورات ولماذا نجحت.",
  back: STRATEGY,
  next: { href: "/strategy/innovation/", label: "الحساب التالي" },
  body: `${ph("01", "الحساب 01 · يوليو 2025 — أغسطس 2026", "مؤسس مكتب محاماة في السعودية", "من 870 متابعاً إلى 6,477 خلال 14 شهراً. هذه أعلى 3 منشورات، ولماذا نجحت.", true)}
<ol class="ranks">
  ${[
    ["45,103", "منشور توعوي عن تسجيل العلامات التجارية في السعودية", "قصة حقيقية تطرح سؤالاً يهم كل صاحب مشروع، ثم تعطيه معلومة قانونية تحميه من خسارة. القارئ خرج بفائدة مباشرة فشاركه."],
    ["33,264", "قراءة في تطوّر الإدارات القانونية داخل الشركات الكبرى", "رأي مبني على تجربة من الداخل، يخاطب المدراء التنفيذيين والمستشارين القانونيين، فوصل إلى جمهور القرار الذي نستهدفه."],
    ["23,392", "نصائح عملية لمن يفكر بافتتاح مكتب محاماة", "نصيحة صريحة لجمهور محدد جداً، بصوت شخص عاش التجربة. كل محامٍ طموح رأى نفسه فيه، ففتح باب النقاش في التعليقات."],
  ].map(([v, t, why], i) => `<li><span class="rk" aria-label="المرتبة ${i + 1}">#${i + 1}</span><div class="views">${n(v)}<span>مشاهدة</span></div><div><h3>${t}</h3><p class="why"><b>لماذا نجح؟</b> ${why}</p></div></li>`).join("\n  ")}
</ol>`,
});

pages.push({
  slug: "strategy/innovation",
  short: "مستشارة ابتكار",
  title: "مستشارة في الابتكار المؤسسي",
  desc: "127,700 مشاهدة لمنشور واحد في أول شهر من استلام الحساب، و145,600 مشاهدة خلال الشهر.",
  back: STRATEGY,
  next: { href: "/strategy/fertility/", label: "الحساب التالي" },
  body: `${ph("02", "الحساب 02 · 2026", "مستشارة في الابتكار المؤسسي", "منشورات ونشرة بريدية أسبوعية، بصوت خبيرة تخاطب مدراء المؤسسات وقادتها.", true)}
<div class="duo">
  <div class="ink poster">
    <p class="eyebrow">في أول شهر من استلامنا الحساب</p>
    ${n("127,700")}
    <p style="font-size:18px;color:var(--paper)">مشاهدة لمنشور واحد</p>
    <p style="margin-top:14px">منشور قصصي عن شركة عالمية تحوّلت من خسائر يومية إلى النجاح، وما تتعلمه المؤسسات العربية من تجربتها.</p>
    <div class="trio"><div>${n("571")}<span>إعجاب</span></div><div>${n("40")}<span>تعليق</span></div><div>${n("42")}<span>إعادة نشر</span></div></div>
  </div>
  <div>
    <div class="note" style="border-top-color:var(--ink)"><h3>الشهر الأول بالأرقام</h3>
      <div class="figs"><div>${n("145,600")}<span>مشاهدة خلال الشهر</span></div><div>${n("825")}<span>إعجاباً</span></div><div>${n("21")}<span>منشوراً منتظماً</span></div></div>
    </div>
    <div class="note"><h3>لماذا انتشر؟</h3><p>قصة تحوّل يعرفها الجميع، ورقم صادم في السطر الأول، ثم درس عملي موجّه لمدراء المؤسسات العربية. انتشار منشور واحد رفع حضور الحساب كله منذ الشهر الأول.</p></div>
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
  next: { href: "/training/", label: "القسم التالي" },
  body: `${ph("03", "الحساب 03 · مايو — أكتوبر 2026", "أخصائية تغذية علاجية متخصصة في الخصوبة", "محتوى علمي بلغة قريبة لجمهور نسائي في الخليج، يجمع القصة الشخصية والبحث العلمي ونشرة بريدية أسبوعية.", true)}
<div class="duo">
  <div>
    <div class="chart-head"><h2 style="font-size:19px;font-weight:600">إجمالي المشاهدات الشهرية</h2><span class="eyebrow">أكتوبر = 6 أضعاف مايو</span></div>
    <div class="bars-wrap"><div class="bars" role="img" aria-label="المشاهدات الشهرية: ${MONTHS.map(([m, v]) => `${m} ${v} ألف`).join("، ")}">
      ${MONTHS.map(([m, v], i) => `<div class="bar${m === "أكتوبر" ? " hi" : ""}">${n(v.toFixed(1) + "K")}<i style="height:${Math.round((v / 56) * 200)}px;animation-delay:${i * 90}ms"></i><em>${m}</em></div>`).join("\n      ")}
    </div></div>
  </div>
  <div>
    <div class="ink"><p class="eyebrow">المتابعون</p><span class="num" style="font-size:clamp(34px,5vw,56px);line-height:1.2">1,039 → 2,492</span><p>نمو 140% خلال 5 أشهر</p></div>
    <h2 style="font-size:19px;font-weight:600;margin-top:30px">أقوى منشورات أكتوبر</h2>
    <div class="table" style="margin-top:10px">
      <div><span>منشور توعوي عن أسباب فقدان الحمل المتكرر</span>${n("24,500")}</div>
      <div><span>قصة شخصية عن سبب اختيار التخصص</span>${n("15,200")}</div>
      <div><span>رأي تخصصي في مشروب رائج</span>${n("3,034")}</div>
    </div>
  </div>
</div>`,
});

/* ------------------------------------------------------------ training */

pages.push({
  slug: "training",
  short: "التدريب والتحدث",
  title: "مدرّبة ومتحدثة في بناء الحضور على LinkedIn",
  desc: "دورات وورش ومؤتمرات: تدريب في جامعة حمص، مؤتمر إكسيد للنمو على لينكدإن، وورشة ممولة من الاتحاد الأوروبي بـ400 مشارك.",
  back: HOME,
  next: { href: "/scripts/", label: "القسم التالي" },
  body: `${ph(no("training"), "LinkedIn Coach &amp; Speaker · 2026", "مدرّبة ومتحدثة في بناء الحضور على LinkedIn", "نقلت ما نطبّقه مع القادة في الخليج إلى الطلاب والمهنيين، حضورياً وأونلاين. اختر فعالية لتقرأ ماذا فعلت وكيف.", false, "training")}
<div class="events">
  ${[
    ["homs-university", "homs.webp", "رحيق كنجو تقدّم تدريباً في جامعة حمص", "جامعة حمص · 6 ساعات · حضوري", "LinkedIn: من بناء الملف إلى صناعة الفرص", "تدريب لطلاب الجامعة على بناء حضورهم المهني."],
    ["exeed-conference", "conference.webp", "رحيق كنجو على منصة مؤتمر إكسيد", "26 أيلول 2026 · متحدثة و MC", "مؤتمر إكسيد للنمو على لينكدإن", "متحدثة في الجلسة الحوارية ومقدّمة المؤتمر."],
    ["eu-workshop", "portrait.webp", "رحيق كنجو", "أونلاين · 4 ساعات · الاتحاد الأوروبي", "صناعة المحتوى والعلامة الشخصية", "400 مشارك، وتقييم 4.71 من 5."],
  ].map(([s, img, alt, meta, t, d], i) => `<a class="ev" href="/training/${s}/"><div class="arch"><img src="/assets/${img}" alt="${alt}" loading="lazy"></div><div class="txt"><span class="n">0${i + 1}</span><p class="meta">${meta}</p><h2>${t}</h2><p>${d}</p><span class="go">التفاصيل <span aria-hidden="true">←</span></span></div></a>`).join("\n  ")}
</div>`,
});

const eventBody = ({ num, eyebrow, h1, facts, what, how, stats, extra, photo, alt, flat, logos }) => `${ph(num, eyebrow, h1, "", true)}
<div class="detail">
  <div>
    ${logos || ""}
    <dl class="facts">${facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
    <h2 class="h-sm">ماذا فعلت</h2><p style="font-size:18px">${what}</p>
    <h2 class="h-sm">كيف فعلته</h2><ol class="did">${how.map((t) => `<li><span>${t}</span></li>`).join("")}</ol>
    <div class="ribbon">${stats.map(([b, l, ar]) => `<div><b${ar ? ' class="ar"' : ""}>${b}</b><span>${l}</span></div>`).join("")}${extra || ""}</div>
  </div>
  <div class="side${flat ? " flat" : ""}">${flat ? `<img src="/assets/${photo}" alt="${alt}" loading="lazy">` : `<div class="arch"><img src="/assets/${photo}" alt="${alt}" loading="lazy"></div>`}</div>
</div>`;

pages.push({
  slug: "training/homs-university",
  short: "جامعة حمص",
  title: "LinkedIn: من بناء الملف إلى صناعة الفرص — جامعة حمص",
  desc: "تدريب حضوري من 6 ساعات لطلاب جامعة حمص على بناء حضورهم المهني على LinkedIn قبل التخرج.",
  back: TRAINING,
  next: { href: "/training/exeed-conference/", label: "الفعالية التالية" },
  body: eventBody({
    num: "01",
    eyebrow: "التدريب · جامعة حمص",
    h1: "LinkedIn: من بناء الملف إلى صناعة الفرص",
    facts: [["المكان", "جامعة حمص"], ["التاريخ", "2 و5 نوفمبر 2026"], ["المدة", "6 ساعات تدريبية"], ["الحضور", "حضوري لطلاب الجامعة"]],
    what: "صمّمتُ التدريب وقدّمته لطلاب الجامعة بتنظيم اتحاد طلبة سوريا فرع حمص ونادي فوكس ميديا، لأساعدهم على بدء حضورهم المهني قبل التخرج.",
    how: [
      "بدأت بالسؤال: لماذا أبدأ وأنا طالب؟ فهم السوق، والتعلّم من الخريجين، وعرض التجربة مبكراً.",
      "بنينا الملف الشخصي خطوة بخطوة، وكيف تُبرز المشاريع والشهادات حتى بدون خبرة.",
      "استراتيجيات التواصل مع الخبراء ومسؤولي التوظيف، وأسرار البحث عن التدريب والوظائف.",
    ],
    stats: [["6", "ساعات تدريبية"], ["2", "يوما تدريب"], ["حضوري", "في قاعة الجامعة", true]],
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
  next: { href: "/training/eu-workshop/", label: "الفعالية التالية" },
  body: eventBody({
    num: "02",
    eyebrow: "التحدث · مؤتمر",
    h1: "مؤتمر إكسيد للنمو على لينكدإن",
    facts: [["المكان", "سوريا"], ["التاريخ", "26 أيلول 2026"], ["الدور", "متحدثة ومقدّمة (MC)"], ["النسخة", "الأولى"]],
    what: "كنت متحدثة في الجلسة الحوارية ومقدّمة للمؤتمر في نسخته الأولى، بصفتي مسؤولة الاستراتيجية في EXEEDin وخبيرة بناء العلامات على LinkedIn.",
    how: [
      "أدرتُ فقرات المؤتمر وقدّمت المتحدثين وربطت الجلسات ببعضها.",
      "شاركت في الجلسة الحوارية بخبرتي العملية في بناء حضور القادة والمؤسسين.",
      "نقلت ما نطبّقه فعلاً مع العملاء إلى أمثلة يفهمها الحضور ويطبّقونها.",
    ],
    stats: [["متحدثة", "في الجلسة الحوارية", true], ["MC", "لفقرات المؤتمر"], ["2026", "النسخة الأولى"]],
    photo: "conference.webp",
    alt: "رحيق كنجو تتحدث على منصة مؤتمر إكسيد للنمو على لينكدإن",
  }),
});

const REVIEWS = [
  ["أول مرة بحضر هيك ورشة، استفدت كتير وأخدت معلومات جديدة ما كنت بعرفها أبداً… خاصةً كيف أعمل محتوى وكيف أجذب القارئ.", "طالبة هندسة · سنة ثانية", true],
  ["عاملة حساب من سنتين، بس هي أول مرة بعرف استخدمه، وصرت أعرف شو لازم أعمل وكيف أتوجّه.", "مشاركة على أبواب سوق العمل", true],
  ["أعجبني الأسلوب الواضح في الشرح، حيث ركّز على تطبيق الخطوات الحقيقية لإنشاء ملف احترافي على لينكدإن.", "مشارك", true],
  ["الكورس ممتاز جداً وخاصة للمبتدئين، وغطّى كثيراً من الجوانب لم أعرف بوجودها أساساً.", "مشارك", false],
];
pages.push({
  slug: "training/eu-workshop",
  short: "ورشة الاتحاد الأوروبي",
  title: "ورشة LinkedIn ممولة من الاتحاد الأوروبي",
  desc: "ندوتان مباشرتان ضمن برنامج Mediterranean Youth in Action: 400 مشارك، 107 تقييمات، ومتوسط تقييم 4.71 من 5.",
  back: TRAINING,
  next: { href: "/scripts/", label: "القسم التالي" },
  body: `${eventBody({
    num: "03",
    eyebrow: "التدريب · أونلاين · بتمويل من الاتحاد الأوروبي",
    h1: "صناعة المحتوى والعلامة الشخصية على LinkedIn",
    logos: `<img class="logos" src="/assets/eu-logos.webp" alt="مؤسسة آنا ليند، Youth in Action، بتمويل من الاتحاد الأوروبي" width="654" height="68">`,
    facts: [["المكان", "أونلاين"], ["التاريخ", "أكتوبر 2026"], ["المدة", "4 ساعات"], ["البرنامج", "Mediterranean Youth in Action · مؤسسة آنا ليند"]],
    what: "قدّمت ندوتين مباشرتين ضمن برنامج ممول من الاتحاد الأوروبي: صناعة المحتوى على LinkedIn، وكيف يحوّل المهندس خبرته إلى علامة شخصية.",
    how: [
      "شرحت كل قسم في الملف بإطار عملي، مثل قسم About: الخطوة المهنية التالية، ودليل من مشروع، ومشكلة حلّها، ومسارك واهتمامك.",
      "علّمتهم كيف يختارون الفكرة ويكتبون منشوراً يجذب القارئ.",
      "جلسة تفاعلية أجبت فيها مباشرة عن أسئلة المشاركين في الدردشة.",
    ],
    stats: [["400", "مشارك"], ["107", "تقييمات"], ["4.71/5", "متوسط التقييم"]],
    extra: `<a class="go" href="#reviews">اقرأ التقييمات <span aria-hidden="true">↓</span></a>`,
    photo: "eu-poster.webp",
    alt: "ملصق ورشة صناعة المحتوى على لينكدإن مع الكوتش رحيق كنجو",
    flat: true,
  })}
<section class="sec" id="reviews">
  <div class="duo" style="align-items:end"><div><p class="kicker">تقييمات ورشة الاتحاد الأوروبي</p><h2 class="sec-title">ماذا قال المتدربون؟</h2><p class="lead">من تقرير تقييم ورشة "صناعة المحتوى على لينكدإن" · أونلاين · 26 أكتوبر 2026</p></div>
    <div class="score"><div>${n("4.71")}<span>متوسط التقييم من 5</span></div><div><span class="num" style="color:var(--ink)">107</span><span>تقييماً من الحضور</span></div></div></div>
  <div class="quotes" style="margin-top:30px">
    ${REVIEWS.map(([q, who, stars]) => `<figure><blockquote>${q}</blockquote><figcaption>${who}${stars ? ` · <span aria-label="5 من 5">★★★★★</span>` : ""}</figcaption></figure>`).join("\n    ")}
  </div>
</section>`,
});

/* ------------------------------------------------------------- scripts */

pages.push({
  slug: "scripts",
  short: "السكريبت والحملات",
  title: "السكريبت والحملات الإعلانية",
  desc: "سكريبتات فيديو وإعلانات وحملات متكاملة منذ 2020: سكريبت إعلاني لجهة صحية خليجية، حلقات يوتيوب معرفية، وعيّنات في مجالات مختلفة.",
  back: HOME,
  next: { href: "/brand/", label: "القسم التالي" },
  body: `${ph(no("scripts"), "السكريبت والحملات الإعلانية", "قصص قصيرة تبيع الفكرة", "أكتب سكريبتات الفيديو والإعلانات منذ 2020، وأبنيها على قصة واضحة ورسالة واحدة يتذكرها المشاهد.", false, "scripts")}
<div class="duo flip">
  <div class="samples">
    <p class="kicker">اقرأ وشاهد</p>
    <div><span class="eyebrow">سكريبت إعلاني</span><h3>فيلم قصير لجائزة تميّز تابعة لجهة صحية خليجية</h3><p class="links">${ext(DOC + "1qLXHuL_NtoeU52giriGgp-0z7U9nP8Yk/edit", "اقرأ السكريبت")}${ext("https://youtu.be/PZ4oo1J-vMA", "شاهد الفيديو")}</p></div>
    <div><span class="eyebrow">سكريبتات يوتيوب</span><h3>حلقات معرفية لقناة تعليمية</h3><p class="links">${ext(DOC + "1WqIgastIUYHv0Cr6EBItmqoxcruQsLJOyGBK58hCUzU/edit", "اقرأ السكريبت")}${ext("https://youtu.be/wtQDlCD5POI", "شاهد الفيديو")}</p></div>
    <div><span class="eyebrow">مجالات كتبت فيها</span><h3>عيّنات من سكريبتات في مجالات مختلفة</h3><p class="links">${ext(DOC + "1dr7RoSwzfIHsiPme09nUpfkK4Ift0pN8II7rMKN1y1c/edit", "عقارات")}${ext(DOC + "1D7qIvgzzjuXp50i4bL_mBaHE0lacgog54NQ7MzUJBUU/edit", "فلسفة")}${ext("https://www.facebook.com/share/v/1WcUCvP1wj/", "تصميم (فيديو)")}${ext(DOC + "1RQYiGYQOc1crMpAl4ZJh1Sj30tHkBBY8HTZmhHkD1wk/edit", "علم نفس")}</p></div>
  </div>
  <div class="ink">
    <p class="kicker">Lilac Marketing Events · دبي · 2025</p>
    <h2 class="sec-title" style="font-size:clamp(26px,3.4vw,38px);margin-bottom:16px">كتبتُ كل كلمة في الحملات</h2>
    <ol class="svc">
      ${[
        ["فكرة الحملة ورسالتها الأساسية", "أبدأ من سؤال واحد: ماذا نريد أن يشعر به الجمهور ويفعله؟"],
        ["سكريبتات الفيديو الإعلانية", "قصة قصيرة بخطّاف في الثواني الأولى ورسالة واحدة في النهاية."],
        ["محتوى الحملات الإعلانية", "نصوص الإعلانات الممولة، والعناوين، ودعوات الإجراء لكل منصة."],
        ["محتوى السوشيال ميديا", "منشورات تواكب الحملة يوماً بيوم بنفس النبرة."],
        ["توجيه فريق التصميم", "بريف واضح لكل تصميم حتى يطابق شخصية العلامة وهويتها."],
      ].map(([t, d]) => `<li><b>${t}</b><small>${d}</small></li>`).join("\n      ")}
    </ol>
  </div>
</div>`,
});

/* --------------------------------------------------------------- brand */

pages.push({
  slug: "brand",
  short: "بناء براند",
  title: "بناء براند من الصفر",
  desc: "بناء علامة أحد أهم عملاء Lilac Marketing Events في دبي من الصفر: الرسالة، الإعلانات، الدورات، الموقع، وتوجيه التصميم.",
  back: HOME,
  next: { href: "/writing/", label: "القسم التالي" },
  body: `${ph(no("brand"), "بناء براند من الصفر · Lilac Marketing Events · دبي", "علامة جديدة، برسالة واضحة من اليوم الأول", "مع فريق المحتوى، بنينا براند أحد أهم عملاء الشركة من الصفر.", false, "brand")}
<div class="three" style="margin-top:22px">
  <div><p class="kicker">التحدي</p><p style="font-size:18px">عميل رئيسي يدخل السوق بلا هوية واضحة ولا صوت يميّزه.</p></div>
  <div class="ink"><p class="kicker">دوري</p><p style="font-size:19px;color:var(--paper)">كتبتُ كل شيء، من الرسالة الأساسية إلى آخر سطر في الموقع، ووجّهت فريق التصميم ليطابق كل تصميم شخصية العلامة.</p></div>
  <div><p class="kicker">ما خرجنا به</p><p style="font-size:18px">علامة تتكلم بصوت واحد وشكل واحد في كل منصة، من الإعلان إلى الدورة إلى الموقع.</p></div>
</div>
<section class="sec">
  <p class="kicker">ما كتبته</p>
  <ol class="deliver">
    ${[
      ["محتوى السوشيال ميديا", "خطة محتوى ومنشورات بصوت العلامة من أول يوم."],
      ["النصوص الإعلانية", "إعلانات الإطلاق والحملات الممولة."],
      ["محتوى الدورات", "كتابة المادة التعليمية لدورات العميل."],
      ["محتوى الموقع", "صفحات الموقع من الرئيسية إلى \"من نحن\"."],
      ["توجيه التصميم", "بريف لكل تصميم يطابق شخصية العلامة."],
    ].map(([t, d], i) => `<li><span>0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join("\n    ")}
  </ol>
</section>`,
});

/* ------------------------------------------------------------- writing */

pages.push({
  slug: "writing",
  short: "الكتابة",
  title: "الكتابة الاحترافية",
  desc: "Ghostwriting على LinkedIn: أكثر من 100 منشور شهرياً لمكاتب محاماة رائدة في السعودية، ومقالات وكتابة تسويقية.",
  back: HOME,
  next: { href: "/career/", label: "القسم التالي" },
  body: `${ph(no("writing"), "الكتابة الاحترافية", "أكتب بصوت غيري، وكأنه صوته تماماً", "", false, "writing")}
<div class="mega">${n("100+")}<p><span class="eyebrow" style="display:block">Ghostwriting على LinkedIn</span>منشور شهرياً لمكاتب محاماة رائدة في السعودية، بمحتوى يناسب مجالها وثقافة الخليج.</p></div>
<div class="samples">
  <div style="border-top:0"><span class="eyebrow">مدرّب مسار مهني في السعودية</span><h3>منشورات LinkedIn، ومادة دورة تدريبية، ودليل مهني كامل</h3><p class="links">${ext(DOC + "1hx0qjKynlwR8eumG-M0Uq5B978jWfPG1SYgSTfgAtME/edit", "اقرأ عيّنة من العمل")}</p></div>
</div>
<section class="sec">
  <p class="kicker">ما أكتبه أيضاً</p>
  <p class="also">${["كتابة إعلانية (Copywriting)", "كتابة تجربة المستخدم (UX Writing)", "منشورات السوشيال ميديا", "ملفات تعريف الشركات", "سرد القصص", "حملات البريد الإلكتروني", "مقالات طبية ومتخصصة"].map((t) => `<span>${t}</span>`).join("")}</p>
</section>`,
});

/* -------------------------------------------------------------- career */

pages.push({
  slug: "career",
  short: "المسيرة",
  title: "المسيرة المهنية",
  desc: "من كاتبة مقالات طبية في 2018 إلى قائدة محتوى واستراتيجية براند ومدرّبة LinkedIn في 2026.",
  back: HOME,
  next: { href: "/learning/", label: "القسم التالي" },
  body: `${ph(no("career"), "المسيرة المهنية", "من كاتبة مقالات إلى قائدة محتوى", "من 2018 حتى اليوم، وعملت مع جميع هذه الجهات عن بُعد.", false, "career")}
<ol class="tl">
  ${[
    ["2018", "كاتبة مقالات طبية", "Alshaar Company"],
    ["2020", "محتوى سوشيال وسكريبت", "MS. Brazilian"],
    ["2022", "كاتبة سكريبت و Ghostwriter", "MASAFH"],
    ["2023", "Ghostwriter", "وزارة التعليم السويدية"],
    ["2024", "محتوى السوشيال ميديا", "Step One · Tareeky"],
    ["2025", "كاتبة سكريبت ومحتوى حملات", "Lilac Marketing Events · دبي"],
    ["2025", "Brand Strategist &amp; Content Lead", "EXEEDin", true],
    ["2026", "LinkedIn Coach &amp; Speaker", "جامعات ومؤتمرات وبرامج دولية", true],
  ].map(([y, t, org, now]) => `<li${now ? ' class="now"' : ""}><span class="yr">${y}</span><div><h3>${t}</h3><p>${org}</p></div></li>`).join("\n  ")}
</ol>`,
});

/* ------------------------------------------------------------ learning */

pages.push({
  slug: "learning",
  short: "التعلّم",
  title: "التعلّم المستمر",
  desc: "شهادات وبرامج تدريبية: كتابة المحتوى التسويقي والإعلاني من Rami Badrah Academy، وفن سرد القصص من IESE Business School.",
  back: HOME,
  next: { href: "/contact/", label: "أخيراً" },
  body: `${ph(no("learning"), "التعلّم المستمر", "9 سنوات من العمل لا تعني أن نتوقف عن التعلّم", "أخصّص وقتاً كل عام لأتعلّم أدوات جديدة وأعيد النظر في طريقتي، ليبقى ما أقدّمه حديثاً ومواكباً لآخر التطورات في المجال.", false, "learning")}
<div class="pinned">
  <figure><div class="paper"><img src="/assets/cert-a.webp" alt="شهادة إتمام برنامج كتابة المحتوى التسويقي والإعلاني من Rami Badrah Academy" width="559" height="398" loading="lazy"></div><figcaption><p class="meta">Rami Badrah Academy · المملكة المتحدة · أكتوبر — ديسمبر 2025</p><h3>كتابة المحتوى التسويقي والإعلاني</h3><p>برنامج تدريبي شامل من 45 ساعة.</p></figcaption></figure>
  <figure><div class="paper"><img src="/assets/cert-b.webp" alt="شهادة دورة فن سرد القصص من IESE Business School عبر Coursera" width="557" height="402" loading="lazy"></div><figcaption><p class="meta">IESE Business School · عبر Coursera · يوليو 2026</p><h3>فن سرد القصص (The Art of Storytelling)</h3><p>دورة معتمدة من كلية IESE لإدارة الأعمال.</p></figcaption></figure>
</div>`,
});

/* ------------------------------------------------------------- contact */

pages.push({
  slug: "contact",
  title: "تواصل معي",
  desc: "لنبنِ صوت علامتك معاً: استراتيجية براند، وكتابة بصوتك، وسكريبتات وحملات، وتدريب لفريقك.",
  back: HOME,
  bare: true,
  body: `<section class="ink hello">
  <div>
    <p class="kicker">لنعمل معاً</p>
    <h1>لنبنِ صوت <em>علامتك</em> معاً</h1>
    <p style="font-size:19px;margin-top:14px;max-width:40ch">استراتيجية براند، وكتابة بصوتك، وسكريبتات وحملات، وتدريب لفريقك.</p>
    <div class="ways">
      <a href="mailto:${EMAIL}">${EMAIL}<span>البريد</span></a>
      <a href="${LINKEDIN}" target="_blank" rel="noopener">Raheek Kanjo<span>LinkedIn</span></a>
      <a href="${MAIN}">raheeqkanjo.com<span>الموقع</span></a>
    </div>
  </div>
  <img class="mark" src="/assets/art-contact.webp" alt="" aria-hidden="true">
</section>`,
});

/* --------------------------------------------------------------- write */

const TODAY = new Date().toISOString().slice(0, 10);

/* Every local asset is linked with a hash of its content, so a browser can never
   pair a new page with an old stylesheet or picture from its cache. */
const hashes = new Map();
const hashOf = (file) => {
  if (!hashes.has(file)) {
    const full = path.join(ROOT, "assets", file);
    hashes.set(file, fs.existsSync(full) ? crypto.createHash("sha1").update(fs.readFileSync(full)).digest("hex").slice(0, 8) : "");
  }
  return hashes.get(file);
};
const versioned = (html) =>
  html.replace(/((?:src|href)=")\/assets\/([^"?#]+)"/g, (m, pre, file) => {
    const h = hashOf(file);
    return h ? `${pre}/assets/${file}?v=${h}"` : m;
  });

for (const p of pages) {
  const dir = path.join(ROOT, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), versioned(page(p)));
}
fs.writeFileSync(path.join(ROOT, "CNAME"), "portfolio.raheeqkanjo.com\n");
fs.writeFileSync(path.join(ROOT, ".nojekyll"), "");
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(
  path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${SITE}/${p.slug ? p.slug + "/" : ""}</loc><lastmod>${TODAY}</lastmod></url>`).join("\n")}\n</urlset>\n`
);
fs.writeFileSync(
  path.join(ROOT, "404.html"),
  versioned(page({ slug: "404", title: "الصفحة غير موجودة", desc: "الصفحة غير موجودة.", body: `${ph("404", "خطأ", "هذه الصفحة غير موجودة")}<a class="go" href="/">ارجع إلى الفهرس <span aria-hidden="true">←</span></a>` }))
);
console.log(`built ${pages.length} pages`);
