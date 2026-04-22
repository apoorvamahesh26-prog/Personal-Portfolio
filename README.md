# Apoorva — Personal Portfolio

A personal portfolio website built with **HTML, CSS & vanilla JavaScript**, based on my actual resume.

## 📁 File Structure
```
portfolio/
├── index.html            ← Main page
├── style.css             ← All styles
├── main.js               ← Scroll reveal, nav, form, animations
├── Apoorva_Resume.pdf    ← ← ← PUT YOUR RESUME PDF HERE
└── README.md
```

## ✅ Setup Before Pushing

1. **Add your resume PDF** — rename it exactly `Apoorva_Resume.pdf` and place it in this folder.
2. No other setup needed — open `index.html` in a browser to preview.

## 🚀 Push to GitHub (Step by Step)

### Step 1 — Open terminal in the portfolio folder
```bash
cd path/to/portfolio
```

### Step 2 — Initialize Git & commit
```bash
git init
git add .
git commit -m "Initial commit: Personal portfolio"
```

### Step 3 — Create a GitHub repo
1. Go to [github.com](https://github.com) → Click **New repository**
2. Name it `portfolio` (or `apoorvamahesh26-prog.github.io` for a root GitHub Pages site)
3. Set to **Public** → Click **Create repository**
4. Copy the repo URL shown

### Step 4 — Push
```bash
git remote add origin https://github.com/apoorvamahesh26-prog/portfolio.git
git branch -M main
git push -u origin main
```

### Step 5 — Enable GitHub Pages (free hosting!)
1. Go to your repo on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Source: **Deploy from a branch** → Branch: **main** → Folder: **/ (root)**
4. Click **Save**
5. Wait ~2 minutes → Your site goes live at:
   `https://apoorvamahesh26-prog.github.io/portfolio`

## 📬 Setting Up Real Email (Optional)
The contact form currently simulates sending. To make it real, use **Formspree** (free):
1. Sign up at [formspree.io](https://formspree.io)
2. Create a form → get your endpoint URL
3. In `main.js`, replace the `setTimeout` block with a `fetch` POST to your Formspree endpoint

---
© 2025 Apoorva · G Madegowda Institute of Technology · VTU · Mandya
