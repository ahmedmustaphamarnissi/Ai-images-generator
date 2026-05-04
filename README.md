<div align="center">

# 🤖 AI Images Generator

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Unsplash API](https://img.shields.io/badge/Unsplash%20API-000000?style=for-the-badge&logo=unsplash&logoColor=white)

A minimal, dark-themed web app that fetches and displays **3 real images** from the **Unsplash API** based on any text prompt you type — built with pure HTML, CSS, and JavaScript.

**👨‍💻 Author:** Marnissi Ahmed Mustapha &nbsp;|&nbsp; **📅 Last Updated:** May 2026

[![GitHub](https://img.shields.io/badge/GitHub-AhmedMustaphaMarnissi-181717?style=flat-square&logo=github)](https://github.com/AhmedMustaphaMarnissi)

</div>

---

## ⚡ TL;DR

Type any keyword → click **Generate** → get 3 relevant images from Unsplash instantly. Previous results are cleared on each new search. Zero dependencies, zero frameworks — just HTML + CSS + Vanilla JS + one API call.

---

## 📸 Screenshots

| Search: *"red flower"* | Search: *"cat playing"* | Search: *"handsom guy"* |
|---|---|---|
| ![1](screenshoots/1.png) | ![2](screenshoots/2.png) | ![3](screenshoots/3.png) |

---

## ✨ Features

- **Text-to-image search** — type any prompt and get 3 matching real photos
- **Live Unsplash API** integration via `fetch()` + `async/await`
- **Auto-clear** — previous results are wiped on every new search
- **Dark theme UI** — deep navy background with a glowing title and rounded image cards
- **Minimal single-page app** — just 3 files: `index.html`, `style.css`, `script.js`
- **No libraries, no frameworks** — pure Vanilla JavaScript

---

## 🗂️ Project Structure

```
Ai-images-generator/
├── index.html    ← UI: title, image grid, text input, Generate button
├── style.css     ← Dark theme styling, card layout, glowing title effect
└── script.js     ← Unsplash API call, DOM rendering, result clearing
```

---

## 🚀 Getting Started

### 1. Get a free Unsplash API key

- Go to [https://unsplash.com/developers](https://unsplash.com/developers)
- Create a free account and register a new application
- Copy your **Access Key**

### 2. Clone the repo

```bash
git clone https://github.com/ahmedmustaphamarnissi/Ai-images-generator.git
cd Ai-images-generator
```

### 3. Add your API key

Open `script.js` and replace the placeholder with your key:

```js
const api = "YOUR_UNSPLASH_API_KEY";
```

### 4. Run

Open `index.html` directly in your browser, or use **VS Code Live Server**.

---

## 💡 How It Works

```
User types a prompt  →  clicks Generate
            ↓
fetch() calls Unsplash Search API
  GET /search/photos?query={prompt}&per_page=3
            ↓
Response JSON parsed → extract 3 image URLs
            ↓
Previous images cleared from DOM
            ↓
3 new <img> cards rendered in the grid
```

---

## ⚠️ Notes

- Unsplash free tier allows **~50 requests/hour** — use responsibly during testing
- This project is great for learning: **Fetch API**, **async/await**, **REST API integration**, and **DOM manipulation**
- No backend required — everything runs client-side

---

## 🧠 What I Learned

- Integrating a **public REST API** (Unsplash) with `fetch()` and `async/await`
- Parsing and rendering JSON API responses into dynamic HTML
- Managing DOM state (clearing old results before rendering new ones)
- Building a clean, minimal UI with a dark theme and CSS effects

---

<div align="center">

Built with ❤️ in Bizerte, Tunisia 🇹🇳

[![GitHub](https://img.shields.io/badge/GitHub-AhmedMustaphaMarnissi-181717?style=for-the-badge&logo=github)](https://github.com/AhmedMustaphaMarnissi)

</div>
