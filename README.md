# Semi-Studio — Revamp landing

This branch (revamp/landing) contains a modern, split-file refactor of the landing page for the Semi-Studio repository.

What I added
- index.html — Semantic HTML scaffold (header, hero, projects, CTA, contact, footer).
- assets/css/styles.css — Modern, well-commented CSS (variables, reset, responsive layout).
- assets/js/app.js — Minimal JS for hamburger toggle, smooth scrolling, and accessibility helpers.

Why this change
- Improves structure and maintainability by splitting CSS/JS from HTML.
- Provides a responsive, accessible, and modern starting point for your portfolio site.

How to preview locally
1. Clone the repo and checkout the branch:

   git fetch origin
   git checkout -b revamp/landing origin/revamp/landing

2. Open index.html in your browser (or use a simple static server):

   # Python 3
   python -m http.server 8000
   # then open http://localhost:8000

Notes & next steps
- Replace the placeholder visuals (.mockup) with real images or Lottie animations.
- Integrate a real contact form endpoint (Netlify Forms, Formspree, or custom API).
- Update social links and project case study URLs.

If you'd like, I can open a Pull Request from revamp/landing into main with a descriptive title and summary (I will do that next).