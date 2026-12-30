<div align="center">

<!-- Language Switcher -->
<p>
  <a href="./README.md">
    <img src="https://img.shields.io/badge/Language-English-7CE8FF?style=for-the-badge&labelColor=080A11" alt="English Documentation" />
  </a>
  <a href="./README.fa.md">
    <img src="https://img.shields.io/badge/زبان-فارسی_(RTL)-A88CFF?style=for-the-badge&labelColor=080A11" alt="مستندات فارسی" />
  </a>
</p>

<!-- Animated Custom Obsidian SVG Banner -->
<img src="./assets/banner.svg" alt="b2glass — Obsidian Liquid Glass UI Framework" width="100%" />

<br />

<!-- Animated Typing Tagline -->
<a href="https://github.com/BehradB289/b2glass">
  <img src="https://readme-typing-svg.demolab.com?font=Outfit&weight=600&size=22&duration=2800&pause=900&color=7CE8FF&center=true&vCenter=true&width=760&lines=Obsidian+Liquid+Glass%2C+Perfected.;Real-Time+Specular+Rim+%26+SVG+Optical+Refraction.;Drop+Into+HTML%2C+React%2C+Vite%2C+Next.js+%26+Tailwind.;Zero+Dependencies.+60+FPS+GPU+Composited." alt="b2glass animated tagline" />
</a>

<br />

<!-- Dynamic Badges -->
<p>
  <img src="https://img.shields.io/badge/Version-2.0.0-7CE8FF?style=for-the-badge&labelColor=070910" alt="Version 2.0.0" />
  <img src="https://img.shields.io/badge/License-MIT-DCE6F5?style=for-the-badge&labelColor=070910" alt="MIT License" />
  <img src="https://img.shields.io/badge/Dependencies-Zero-A88CFF?style=for-the-badge&labelColor=070910" alt="Zero Dependencies" />
  <a href="https://behradb289.github.io/B2.glass/">
    <img src="https://img.shields.io/badge/Live_Demo-Launch_Playground-7CE8FF?style=for-the-badge&labelColor=070910" alt="Live Demo" />
  </a>
  <img src="https://img.shields.io/badge/Theme-Dark_Obsidian_Glass-111726?style=for-the-badge&labelColor=070910" alt="Dark Obsidian Liquid Glass" />
</p>

</div>

---

## Overview

**b2glass** is an open-source **Dark Obsidian Liquid Glass UI Framework & Optical Animation Engine**. It fuses precision cyber-minimalism and luminous hairline rims with Apple-inspired Liquid Glass optics—pushed into a deep void obsidian aesthetic (`#030407` to `#080A11`) with real SVG displacement refraction, cursor-tracked specular rim lighting, chromatic edge dispersion, and mercury spring physics.

The repository ships both:
1. **The Portable Zero-Dependency Library** (`public/b2glass/b2glass.css` + `public/b2glass/b2glass.js`) ready to drop into any Vanilla HTML, React, Vite, Next.js, or Tailwind project.
2. **The Interactive Showcase & Live Physics Studio** (React + TypeScript + Vite + Tailwind CSS) featuring a draggable hero optical lens, ambient fluid caustics canvas, full component lab, live CSS token tuner, and 1-click GitHub Pages deployment.

---

## Quick 3-Line Installation

Copy `public/b2glass/` into your project and include the two standalone files:

```html
<link rel="stylesheet" href="./b2glass/b2glass.css" />
<script src="./b2glass/b2glass.js" defer></script>
<script>window.addEventListener('DOMContentLoaded', () => window.B2Glass.init());</script>
```

Then apply optical depth tiers and reactive physics classes to any element:

```html
<article class="b2-glass-liquid b2-reactive b2-tilt b2-card">
  <h2>Smoked Crystal Surface</h2>
  <button class="b2-btn b2-btn-primary b2-magnetic b2-press">Launch</button>
</article>
```

---

## Feature Comparison

| Capability | **b2glass** | Typical Glassmorphism CSS | Heavy UI Frameworks |
| :--- | :---: | :---: | :---: |
| **Pure Dark Obsidian Palette** (`#030407`–`#080A11`) | Built-in | Manual overrides | Partial |
| **4 Optical Depth Tiers** (`subtle`, `liquid`, `crystal`, `obsidian`) | Included | Single blur utility | Manual |
| **SVG Optical Refraction Pipeline** (`feTurbulence` + `feDisplacementMap`) | Auto-injected | None | Rare |
| **Cursor-Tracked Specular Rim Light** (`--mx`, `--my`) | 60 fps rAF | Static border | JS heavy |
| **Prismatic Chromatic Edge Dispersion** | Built-in | None | None |
| **Mercury Spring Tabs & Magnification Dock** | Included | None | Separate plugins |
| **Runtime Dependencies** | **0** | 0 | 10+ packages |
| **`prefers-reduced-motion` Fallback** | Native CSS + JS | Often omitted | Varies |

---

## Live Interactive Showcase & Controls

> **Live Demo:** `https://behradb289.github.io/B2.glass/` *(automatically deployed on every push to `main` via GitHub Actions)*

Inside the interactive web studio you can test:
- **Draggable Hero Optical Lens** — Grab and move a real Circular or Pill crystal lens over typography and spectral ribbons (pointer drag + keyboard arrow keys).
- **4-Tier Optical Inspector & 3D Tilt Bento Grid** — Compare `.b2-glass-subtle`, `.b2-glass-liquid`, `.b2-glass-crystal`, and `.b2-glass-obsidian` live.
- **Interactive Component Lab** — Magnetic liquid buttons, stretching mercury tabs, morphing live-engine toggles, elastic range slider, validated glowing obsidian inputs, floating glass modal, toast notifications, and a Gaussian magnification Liquid Dock.
- **Live Glass Physics Tuner** — Real-time sliders for `--b2-blur`, `--b2-refract`, `--b2-specular`, `--b2-chroma`, `--b2-bg-opacity`, and `--b2-radius`, with one-click **Copy Custom CSS Tokens** and **Download b2glass.css**.

---

## Optical Class Reference

| Class | Purpose |
| :--- | :--- |
| `.b2-glass-subtle` | Tier 1 whisper-thin smoked veil (`0.60×` blur) |
| `.b2-glass-liquid` | Tier 2 primary obsidian liquid glass with caustic inner rim |
| `.b2-glass-crystal` | Tier 3 high-clarity smoked crystal with RGB chromatic edge dispersion |
| `.b2-glass-obsidian` | Tier 4 dense monolith obsidian for modals, docks, and navbars |
| `.b2-reactive` | Real-time pointer specular rim mask (`--mx`, `--my`) and internal sheen |
| `.b2-tilt` | Smooth perspective 3D magnetic tilt tracking |
| `.b2-magnetic` | Subtle cursor pull translation |
| `.b2-press` | Elastic press squish (`scale(0.965, 0.94)`) |
| `.b2-btn` / `.b2-btn-primary` / `.b2-btn-ghost` | Liquid glass action buttons |
| `.b2-tabs` / `.b2-tab` / `.b2-tab-indicator` | Mercury sliding tab bar |
| `.b2-dock` / `.b2-dock-item` / `.b2-tooltip` | macOS / visionOS-inspired glass dock with frosted tooltips |
| `.b2-input` / `.b2-toggle` / `.b2-slider` | Obsidian form controls |
| `.b2-modal` / `.b2-modal-backdrop` / `.b2-toast` | Elevated glass dialogs and toast notifications |

---

## Repository Structure

```text
b2glass/
├── .github/
│   └── workflows/
│       └── deploy.yml             # Automatic GitHub Pages CI/CD
├── assets/
│   └── banner.svg                 # Animated dark obsidian SVG hero banner
├── public/
│   └── b2glass/
│       ├── b2glass.css            # Universal zero-dependency CSS library
│       └── b2glass.js             # Optical SVG filter & pointer physics engine
├── src/
│   ├── components/
│   │   ├── CausticsCanvas.tsx     # Ambient fluid caustics background
│   │   ├── ComponentLab.tsx       # Interactive component stress-test studio
│   │   ├── DraggableOpticalLens.tsx # Hero draggable crystal refraction lens
│   │   ├── FeatureBento.tsx       # Scroll-choreographed 3D tilt bento grid
│   │   ├── Footer.tsx             # Quiet obsidian footer
│   │   ├── HeroSection.tsx        # Monumental minimalist hero
│   │   ├── Navbar.tsx             # Floating liquid navbar with mercury glide
│   │   ├── PhysicsTuner.tsx       # Live CSS custom property tuner & exporter
│   │   ├── QuickStart.tsx         # HTML / React / Tailwind integration tabs
│   │   └── ToastStack.tsx         # Glass toast notification stack
│   ├── utils/
│   │   ├── b2glassBridge.ts       # React ↔ b2glass.js bridge
│   │   ├── glassTokens.ts         # Pure physics, clamping & CSS serializer
│   │   └── glassTokens.test.ts    # Unit test suite (node:test)
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── README.md                      # English documentation + Persian summary
├── README.fa.md                   # Full Persian (RTL) documentation
└── vite.config.ts                 # Configured with base: './' for GitHub Pages
```

---

## Local Development & 1-Click GitHub Pages

```bash
npm install
npm run dev      # Start local showcase on http://localhost:3000
npm run build    # Build production bundle into dist/
```

To publish on GitHub Pages automatically:
1. Push this repository to GitHub on the `main` branch.
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` builds and deploys live with relative asset paths (`base: './'`).

---

## Author & Connect

<p>
  <a href="https://github.com/BehradB289">
    <img src="https://img.shields.io/badge/GitHub-BehradB289-E2EEFF?style=for-the-badge&logo=github&logoColor=white&labelColor=080A11" alt="GitHub BehradB289" />
  </a>
  <a href="https://www.linkedin.com/in/behrad-besharati-9172513a1">
    <img src="https://img.shields.io/badge/LinkedIn-Behrad_Besharati-6CE8FF?style=for-the-badge&logo=linkedin&logoColor=6CE8FF&labelColor=080A11" alt="LinkedIn Behrad Besharati" />
  </a>
</p>

---

<div dir="rtl" align="right">

### خلاصه فارسی — فریم‌ورک شیشه مایع ابسیدین b2glass

**b2glass** یک فریم‌ورک رابط کاربری و موتور انیمیشن **شیشه مایع تاریک (Dark Obsidian Liquid Glass)** کاملاً متن‌باز و بدون وابستگی است که با الهام از طراحی شیشه مایع نسل جدید و مینیمالیسم تاریک مهندسی شده است.

- **کتابخانه مستقل و سبک**: شامل دو فایل آماده `b2glass.css` و `b2glass.js` قابل استفاده در پروژه‌های Vanilla HTML، React، Vite، Next.js و Tailwind.
- **چهار لایه عمق نوری**: کلاس‌های `.b2-glass-subtle`، `.b2-glass-liquid`، `.b2-glass-crystal` و `.b2-glass-obsidian` همراه با شکست نور SVG و حاشیه رفلکتیو پویا با حرکت نشانگر.
- **آزمایشگاه زنده فیزیک شیشه**: تنظیم آنی میزان محوشدگی، شکست نور، درخشش لبه، پراکندگی رنگی و انحنای گوشه‌ها با قابلیت کپی توکن‌ها و دانلود مستقیم فایل CSS سفارشی.

برای مطالعه مستندات کامل فارسی به صفحه **[README.fa.md](./README.fa.md)** مراجعه کنید.

</div>


---

## 📜 License / Usage

**You are welcome to copy B2.glass, take ideas from it, and use it in your own projects** — including with the help of AI tools — provided that **Behrad B2 (BehradB289) is credited by name in your project**.

In short:

- ✅ **Allowed:** use, copy, modify, and distribute B2.glass (in whole or in part), take design/code ideas from it, and use it in personal or commercial projects.
- 🏷️ **Required:** give clear credit to **Behrad B2 (BehradB289)** by name in your project (for example in your README, credits/about section, or source comments), with a link to this repository: https://github.com/BehradB289/B2.glass
- ⚠️ **No warranty:** B2.glass is provided "as is", without warranty of any kind. The author is not liable for any damages arising from its use.

See the [LICENSE](./LICENSE) file for the full terms.

> **فارسی:** استفاده، کپی‌کردن و ایده‌گرفتن از B2.glass در پروژه‌های شما (از جمله با کمک هوش مصنوعی) آزاد است؛ فقط کافی است نام **Behrad B2 (BehradB289)** به‌عنوان سازنده در پروژه‌تان ذکر شود.
