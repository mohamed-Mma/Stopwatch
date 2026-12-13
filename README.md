<div align="center">

<img src="assets/stopwatch-animation.svg" alt="Chrono animated stopwatch" width="100%" />

# ⏱️ CHRONO — Precision Stopwatch

**Every second counts.** A polished, responsive digital stopwatch built with vanilla HTML, CSS, and JavaScript.

[![Deploy to GitHub Pages](https://github.com/mohamed-Mma/Stopwatch/actions/workflows/deploy.yml/badge.svg)](https://github.com/mohamed-Mma/Stopwatch/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-48e2c2.svg)](LICENSE)
[![No dependencies](https://img.shields.io/badge/dependencies-zero-9585ff.svg)](#-built-with)
[![Responsive](https://img.shields.io/badge/layout-responsive-48e2c2.svg)](#-features)

### ✨ [Open the live stopwatch](https://mohamed-mma.github.io/Stopwatch/)

</div>

---

## 🌌 Overview

Chrono transforms a simple stopwatch into a focused digital timekeeping experience. The original lightweight HTML/CSS/JavaScript approach stays intact—no framework, build step, package manager, or runtime dependency required.

## 🚀 Features

| Feature | Description |
| --- | --- |
| 🟢 Start / Pause / Resume | Start timing, pause at any moment, and continue without losing elapsed time. |
| 🏁 Lap recording | Save lap splits while the stopwatch is running. |
| ↻ Reset | Clear the elapsed time and lap history when paused. |
| 💯 Precision display | Hours, minutes, seconds, and centiseconds. |
| ⌨️ Keyboard controls | Space to start/pause, `L` to record a lap, and `R` to reset. |
| 📱 Responsive UI | Designed for desktop, tablet, and mobile screens. |
| ♿ Accessibility | Semantic controls, visible focus states, timer labeling, and reduced-motion support. |
| 🎨 Animated SVG | Lightweight vector dial animation and matching project artwork. |
| ⚡ Dependency-free | Built with browser-native technologies. |

## 🖥️ Preview

The stopwatch features a dark instrument-inspired interface, a luminous digital readout, an animated dial, and a lap-history panel.

<div align="center">
  <img src="assets/stopwatch-animation.svg" alt="Chrono digital stopwatch preview" width="85%" />
</div>

## 🧭 Getting started

### Run locally

1. Download or clone this repository:
   ```bash
   git clone https://github.com/mohamed-Mma/Stopwatch.git
   cd Stopwatch
   ```
2. Open `index.html` in any modern browser.
3. Press **START** and you're timing.

No install command or build process is needed.

### Keyboard shortcuts

| Key | Action |
| --- | --- |
| `Space` | Start, pause, or resume |
| `L` | Record a lap while running |
| `R` | Reset while paused |

## 🌍 Publish with GitHub Pages

This repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. Push the project to the `main` branch of `mohamed-Mma/Stopwatch`.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Open the **Actions** tab and wait for **Deploy Stopwatch to GitHub Pages** to finish.
5. Your site will be available at:
   **https://mohamed-mma.github.io/Stopwatch/**

Every subsequent push to `main` or `master` automatically deploys the latest version. You can also run the workflow manually from the Actions tab.

> GitHub Pages must be enabled in repository settings before the first deployment. GitHub documents the workflow-based publishing process in its [Pages deployment guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## 🧰 Built with

- **HTML5** — accessible page structure.
- **CSS3** — responsive layout, instrument styling, transitions, and animations.
- **Vanilla JavaScript** — stopwatch state, timing, keyboard shortcuts, and lap history.
- **SVG** — scalable animated dial artwork and favicon.
- **GitHub Actions** — automated GitHub Pages deployment.

## 📁 Project structure

```text
Stopwatch/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   └── bug_report.yml
│   └── workflows/
│       └── deploy.yml
├── assets/
│   ├── favicon.svg
│   └── stopwatch-animation.svg
├── index.html
├── style.css
├── script.js
├── README.md
├── LICENSE
├── NOTICE
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── SECURITY.md
└── THIRD_PARTY_NOTICES.md
```

## 🤝 Contributing

Contributions, suggestions, and bug reports are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request, and follow the community standards in [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## 🔐 Security

Please do not report security vulnerabilities in public issues. Read [SECURITY.md](SECURITY.md) for the responsible disclosure process.

## 📜 License & attribution

The new implementation and original design assets in this repository are provided under the [MIT License](LICENSE), subject to the clarification in [NOTICE](NOTICE). There are no bundled JavaScript or CSS packages; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

---

<div align="center">

Made with 💚 and JavaScript · **CHRONO**

</div>
