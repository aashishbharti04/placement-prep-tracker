<div align="center">

# 🎯 Placement Prep Tracker

### Track your off-campus job hunt — applications, OAs, interviews & offers — in one board.

A zero-dependency, dark-neon web app you **fork, host on GitHub Pages, and make your own.**
Your data stays in your browser. No backend, no sign-up, no spreadsheets.

<p>
  <img alt="Vanilla JS" src="https://img.shields.io/badge/Vanilla-JS-00E5FF?style=for-the-badge&logo=javascript&logoColor=white&labelColor=0D1117">
  <img alt="No deps" src="https://img.shields.io/badge/Dependencies-ZERO-FF2E97?style=for-the-badge&labelColor=0D1117">
  <img alt="Pages" src="https://img.shields.io/badge/GitHub-Pages%20ready-9D4EFF?style=for-the-badge&logo=github&logoColor=white&labelColor=0D1117">
  <img alt="License" src="https://img.shields.io/badge/License-MIT-00FFA3?style=for-the-badge&labelColor=0D1117">
</p>

</div>

---

## ✨ Features

- 🗂️ **Kanban board** by stage — Wishlist → Applied → OA → Interview → Offer / Rejected
- 📊 **Live stats** — total, active, interviews, offers, and your **offer rate**
- ➕ **Add / edit / move / delete** applications right in the browser (one click to change stage)
- 🔍 **Search** across companies and roles
- 💾 **Auto-saves** to your browser (localStorage) — refresh-proof
- ⬇️ **Export to JSON** to back up or commit to your fork
- 📱 **Responsive** + dark-neon UI, **no build step, no dependencies**

## 🚀 Use it in 60 seconds

1. Click **`Use this template`** (top-right) → create your own repo.
2. Go to **Settings → Pages → Source: GitHub Actions**. It deploys automatically.
3. Open your site, hit **`+ Add`**, and start tracking. Done. 🎉

Prefer offline? Just **download the repo and double-click `index.html`** — it runs locally.

## ✏️ Make it yours

- Edit [`assets/js/seed.js`](assets/js/seed.js) to change the starter sample data, **or**
  just add entries in the app (they save in your browser).
- Tweak the theme colors at the top of [`assets/css/style.css`](assets/css/style.css)
  (`--cyan`, `--magenta`, …).
- Use **Export** to download your `applications.json` and commit it so your data is in
  the repo too.

## 🧱 How it works

| File | Role |
|------|------|
| [`index.html`](index.html) | Layout + modal |
| [`assets/css/style.css`](assets/css/style.css) | Dark-neon theme (CSS variables) |
| [`assets/js/seed.js`](assets/js/seed.js) | Editable sample data |
| [`assets/js/app.js`](assets/js/app.js) | All logic — render, persist, export |
| [`.github/workflows/pages.yml`](.github/workflows/pages.yml) | Auto-deploy to GitHub Pages |

No frameworks. No bundler. Just open and go.

## 🤝 Contributing

Ideas welcome — drag-and-drop between columns, CSV import, reminders, calendar view.
PRs are great for your first open-source contribution.

## 📄 License

[MIT](LICENSE) © Aashish Bharti

<div align="center">
<sub>⭐ Star it if it helps your placement season — and good luck out there! 🍀</sub>
</div>
