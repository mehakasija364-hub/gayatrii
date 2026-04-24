GAYATRII FINSERV — Static Website
==================================

HOW TO RUN LOCALLY:
- Just open index.html in any browser, OR
- Run a quick server:  python3 -m http.server 8080  (then visit http://localhost:8080)

HOW TO DEPLOY ON NETLIFY:
1. Drag-and-drop this whole folder onto https://app.netlify.com/drop
   (or push to GitHub and connect the repo)
2. No build settings required. Publish directory = "." (root).

WHAT'S INCLUDED:
- index.html, about.html, offerings.html, tools.html, insights.html,
  contact.html, login.html, signup.html
- css/styles.css         (full design system, mobile responsive)
- js/main.js             (nav, calculator, contact form + captcha)
- images/logo.png        (your logo)

KEY UPDATES vs. earlier version:
✓ Logo + stacked "GAYATRII / FINSERV" Cinzel serif typography
✓ Built-in SIP & Lumpsum calculator on Tools page (works on the same page,
  no iframe — fixes the "njwealth.in refused to connect" error)
✓ Floating WhatsApp button on every page → +91 6399915666
✓ Contact form has math captcha (after message box) and on submit
  opens both WhatsApp pre-filled message AND your email client
✓ All "📍 India / location" mentions removed everywhere
✓ Fully mobile-friendly (hamburger menu, responsive grids)
✓ Phone updated everywhere to +91 63999 15666

TO CHANGE THE WHATSAPP NUMBER:
Search for "916399915666" in all files and replace with your number
(format: country code + number, no + or spaces).
