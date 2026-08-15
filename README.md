# Plus 2 Business Studies – Onam Exam Prep 🎓

A complete, mobile-responsive static website for **Plus 2 (Class 12) Business Studies** exam preparation, aligned with the **Kerala Plus 2 syllabus and Onam exam format**.

[![Questions](https://img.shields.io/badge/Questions-1100%2B-emerald)](./public/js/data.js)
[![Chapters](https://img.shields.io/badge/Chapters-5-teal)](./public/chapters)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

## What's inside

- **5 full chapters** of study notes, key concepts and exam tips
  1. Nature and Significance of Management
  2. Principles of Management
  3. Business Environment
  4. Planning
  5. Organising
- **1,100+ practice questions** structured like the Onam exam paper
  - Objective: MCQ, True / False, Fill in the blanks (1 mark each)
  - Short answer (2 marks)
  - Brief answer (3 marks)
  - Essay (5 marks)
- **Interactive practice test** with auto-graded objective questions and self-assessment for subjective questions
- **Local leaderboard** – enter your name after a test and see your rank (stored in browser localStorage)
- **Resources page** with downloadable question bank (JSON) and study materials
- **Contact / feedback form** that stores messages locally

## Repository structure

```
public/
  index.html              # Home page
  practice.html           # Practice question engine
  leaderboard.html        # Ranking / leaderboard
  resources.html          # Downloads and exam tips
  contact.html            # Feedback form
  css/styles.css          # Custom styles
  js/
    data.js               # Auto-generated question bank (1,100+ questions)
    app.js                # Shared UI, quiz engine and leaderboard logic
  chapters/
    chapter1.html         # Chapter study notes
    chapter2.html
    chapter3.html
    chapter4.html
    chapter5.html
  _redirects              # Cloudflare Pages redirect rules
scripts/
  generate-questions.cjs  # Generates public/js/data.js
  generate-chapters.cjs   # Generates public/chapters/*.html
src/                      # Next.js app skeleton (API health route only)
```

> The repository includes a lightweight Next.js wrapper so it can be previewed and validated with the standard Next.js toolchain. The actual educational content is fully static and lives in `public/`.

## Quick start (local)

You can view the site directly by opening `public/index.html` in a browser, or run it through a local server:

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/plus2-business-studies-onam-prep.git
cd plus2-business-studies-onam-prep

# 2. (Optional) Serve with Python
python3 -m http.server 8000 --directory public
# Open http://localhost:8000
```

### Run with Next.js preview

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
# Open http://localhost:3000
```

The root `/` route is served from `public/index.html`, while `/api/health` is provided by the Next.js API route.

## Regenerate content

The question bank and chapter pages are generated from the scripts in `scripts/`:

```bash
# Generate the question bank
node scripts/generate-questions.cjs

# Regenerate chapter study-note pages
node scripts/generate-chapters.cjs
```

## Deploy to Cloudflare Pages

1. Push this repository to GitHub.
2. Log in to [Cloudflare Pages](https://pages.cloudflare.com/) and create a new project.
3. Connect your GitHub repository.
4. Use these build settings:
   - **Build command:** (leave empty or use a static-site generator of your choice)
   - **Build output directory:** `public`
5. Click **Save and Deploy**.

Cloudflare Pages will serve the files directly from `public/`. The included `_redirects` file provides clean URLs for the main pages.

## Onam exam marking scheme used

| Question type                              | Marks |
| ------------------------------------------ | ----- |
| Objective (MCQ / True-False / Fill blanks) | 1     |
| Short answer                               | 2     |
| Brief answer                               | 3     |
| Essay                                      | 5     |

## Technologies

- Semantic HTML5
- Tailwind CSS (via CDN) + custom CSS3
- Vanilla JavaScript (ES6)
- Browser `localStorage` for ranking data
- Cloudflare Pages `_redirects`
- Next.js (minimal wrapper for preview / health endpoint)

## Data storage

All ranking data, contact messages and quiz progress are stored **locally in the user's browser** using `localStorage`. No backend database is required for the educational website.

## License

This project is open source and available under the [MIT License](./LICENSE).

---

Happy studying and all the best for your Onam exam! 🏆
