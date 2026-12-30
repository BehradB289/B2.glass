<div dir="rtl" align="right">

<div align="center">

<!-- سوئیچر زبان -->
<p>
  <a href="./README.md">
    <img src="https://img.shields.io/badge/Language-English-98A6BE?style=for-the-badge&labelColor=080A11" alt="English Documentation" />
  </a>
  <a href="./README.fa.md">
    <img src="https://img.shields.io/badge/زبان-فارسی_(RTL)-7CE8FF?style=for-the-badge&labelColor=080A11" alt="مستندات فارسی" />
  </a>
</p>

<!-- بنر متحرک SVG اختصاصی -->
<img src="./assets/banner.svg" alt="فریم‌ورک شیشه مایع ابسیدین b2glass" width="100%" />

<br />

<!-- نشان‌های وضعیت -->
<p>
  <img src="https://img.shields.io/badge/نسخه-2.0.0-7CE8FF?style=for-the-badge&labelColor=070910" alt="نسخه ۲.۰.۰" />
  <img src="https://img.shields.io/badge/مجوز-MIT-DCE6F5?style=for-the-badge&labelColor=070910" alt="مجوز MIT" />
  <img src="https://img.shields.io/badge/وابستگی-صفر-A88CFF?style=for-the-badge&labelColor=070910" alt="بدون وابستگی" />
  <a href="https://behradb289.github.io/b2glass/">
    <img src="https://img.shields.io/badge/پیش‌نمایش_زنده-ورود_به_آزمایشگاه-7CE8FF?style=for-the-badge&labelColor=070910" alt="پیش‌نمایش زنده" />
  </a>
</p>

</div>

---

## معرفی پروژه

**b2glass** یک فریم‌ورک رابط کاربری و موتور انیمیشن **شیشه مایع ابسیدین (Dark Obsidian Liquid Glass)** کاملاً متن‌باز و بدون هیچ‌گونه وابستگی خارجی است. این مجموعه با ترکیب مینیمالیسم تاریک دقیق (`#030407` تا `#080A11`)، حاشیه‌های نورانی واکنش‌گرا به نشانگر، شکست نور واقعی مبتنی بر فیلتر SVG و فیزیک فنری جیوه‌ای، تجربه‌ای روان با نرخ ۶۰ فریم بر ثانیه ارائه می‌دهد.

این مخزن شامل دو بخش اصلی است:
1. **پکیج مستقل و قابل حمل (`public/b2glass/`)**: فایل‌های `b2glass.css` و `b2glass.js` برای استفاده فوری در هر پروژه Vanilla HTML، React، Vite، Next.js یا Tailwind CSS.
2. **وب‌سایت نمایشگاه تعاملی و استودیو تست انیمیشن**: ساخته شده با React، TypeScript و Tailwind همراه با لنز نوری قابل جابه‌جایی، پس‌زمینه موج نور سیال (Caustics)، آزمایشگاه کامل کامپوننت‌ها و پنل تنظیم زنده فیزیک شیشه.

---

## نصب سریع در ۳ خط

پوشه `public/b2glass/` را در پروژه خود کپی کنید و این سه خط را در صفحه خود قرار دهید:

<div dir="ltr" align="left">

```html
<link rel="stylesheet" href="./b2glass/b2glass.css" />
<script src="./b2glass/b2glass.js" defer></script>
<script>
  window.addEventListener('DOMContentLoaded', () => {
    window.B2Glass.init({ tiltIntensity: 7, refractionScale: 18 });
  });
</script>
```

</div>

سپس کلاس‌های لایه شیشه‌ای و فیزیک تعاملی را روی هر المان اعمال کنید:

<div dir="ltr" align="left">

```html
<article class="b2-glass-crystal b2-reactive b2-tilt b2-card">
  <h2>سطح کریستال ابسیدین</h2>
  <p>شکست نور زنده و ردیابی نور لبه بدون وابستگی خارجی.</p>
  <button class="b2-btn b2-btn-primary b2-magnetic b2-press">شروع تجربه</button>
</article>
```

</div>

---

## مرجع کامل کلاس‌های نوری و کامپوننت‌ها

| کلاس CSS | کاربرد و عملکرد |
| :--- | :--- |
| `.b2-glass-subtle` | لایه اول: پرده شیشه‌ای دودی بسیار لطیف (۶۰٪ محوشدگی پایه) |
| `.b2-glass-liquid` | لایه دوم: شیشه مایع ابسیدین استاندارد با لبه داخلی درخشان |
| `.b2-glass-crystal` | لایه سوم: کریستال شفاف دودی با پراکندگی رنگی (فیروزه‌ای، بنفش، کهربایی) در لبه‌ها |
| `.b2-glass-obsidian` | لایه چهارم: ابسیدین متراکم و عمیق مناسب پنجره‌های مودال، داک و نوار ناوبری |
| `.b2-reactive` | ردیابی آنی مختصات ماوس و لمس (`--mx`, `--my`) برای ایجاد درخشش لبه Specular |
| `.b2-tilt` | چرخش سه‌بعدی نرم و واکنش‌گرا به موقعیت نشانگر |
| `.b2-magnetic` | کشش مغناطیسی لطیف هنگام حرکت روی دکمه‌ها و کارت‌ها |
| `.b2-press` | انیمیشن فشردگی الاستیک هنگام کلیک |
| `.b2-btn` / `.b2-btn-primary` | دکمه‌های شیشه مایع با افکت فشردگی و درخشش حاشیه |
| `.b2-tabs` / `.b2-tab` / `.b2-tab-indicator` | تب‌های لغزنده با نشانگر جیوه‌ای کشسان |
| `.b2-dock` / `.b2-dock-item` / `.b2-tooltip` | داک شناور الهام‌گرفته از macOS / visionOS با فیزیک بزرگ‌نمایی |
| `.b2-input` / `.b2-toggle` / `.b2-slider` | ورودی متنی نورانی، سوئیچ تغییرشکل‌دهنده و اسلایدر الاستیک |
| `.b2-modal` / `.b2-toast` | پنجره دیالوگ و اعلان‌های شناور شیشه‌ای |

---

## شخصی‌سازی با متغیرهای CSS (Tokens)

تمامی پارامترهای فیزیک شیشه از طریق CSS Custom Properties قابل کنترل هستند و می‌توانید آن‌ها را به صورت سراسری در `:root` یا روی یک بخش خاص بازنویسی کنید:

<div dir="ltr" align="left">

```css
:root {
  --b2-blur: 22px;                              /* شدت محوشدگی پس‌زمینه */
  --b2-refract: 18;                             /* مقیاس شکست نور SVG */
  --b2-specular: 0.72;                          /* شدت بازتاب نور لبه (۰ تا ۱) */
  --b2-chroma: 0.65;                            /* میزان پراکندگی رنگی لبه‌ها (۰ تا ۱) */
  --b2-bg-opacity: 0.44;                        /* میزان تیرگی سطح ابسیدین */
  --b2-radius: 20px;                            /* شعاع انحنای گوشه‌ها */
  --b2-spring: cubic-bezier(0.22, 1, 0.36, 1);  /* منحنی حرکت فنری */
}
```

</div>

---

## امکانات استودیو تعاملی

- **لنز نوری قابل کشیدن (Draggable Optical Lens)**: یک لنز کریستالی دایره‌ای یا کپسولی که می‌توانید آن را روی متن و خطوط پس‌زمینه بکشید تا شکست نور و پراکندگی رنگی لبه‌ها را به صورت زنده مشاهده کنید.
- **پنل تنظیم زنده فیزیک شیشه (Live Physics Tuner)**: ۶ اسلایدر لحظه‌ای همراه با ۴ پریست آماده (`Obsidian Default`, `Liquid Mercury`, `Frosted Crystal`, `Raw Void`)، کپی مستقیم توکن‌های CSS و دانلود فایل `b2glass.css` شخصی‌سازی‌شده.
- **پشتیبانی کامل از دسترس‌پذیری**: رعایت استاندارد کنتراست WCAG AA، پشتیبانی از کلیدهای جهت‌نما و `Escape` و غیرفعال‌سازی هوشمند انیمیشن‌ها در حالت `prefers-reduced-motion`.

---

## اجرای محلی و انتشار خودکار روی GitHub Pages

<div dir="ltr" align="left">

```bash
npm install
npm run dev      # اجرای محیط توسعه روی پورت 3000
npm run build    # ساخت نسخه نهایی در پوشه dist/
```

</div>

پروژه با تنظیم `base: './'` در `vite.config.ts` و فایل `.github/workflows/deploy.yml` کاملاً آماده انتشار خودکار است. کافی است مخزن را روی شاخه `main` در گیت‌هاب منتشر کرده و در بخش **Settings → Pages** گزینه **GitHub Actions** را انتخاب کنید.

---

## توسعه‌دهنده و راه‌های ارتباطی

<p>
  <a href="https://github.com/BehradB289">
    <img src="https://img.shields.io/badge/GitHub-BehradB289-E2EEFF?style=for-the-badge&logo=github&logoColor=white&labelColor=080A11" alt="گیت‌هاب BehradB289" />
  </a>
  <a href="https://www.linkedin.com/in/behrad-besharati-9172513a1">
    <img src="https://img.shields.io/badge/LinkedIn-Behrad_Besharati-6CE8FF?style=for-the-badge&logo=linkedin&logoColor=6CE8FF&labelColor=080A11" alt="لینکدین بهراد بشارتی" />
  </a>
</p>

</div>
