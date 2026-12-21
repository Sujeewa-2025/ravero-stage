# RAVERO London — staging site (stage.raverolondon.com)

Consumer-facing investor preview. Static HTML/CSS/JS, no build step, ready for GitHub Pages.

- `index.html` — the one-page site (Aura first drop, the Signal, six collections, moments, waitlist, FAQ)
- `privacy.html`, `404.html`
- `assets/site.css`, `assets/site.js`, `assets/img/` (product renders from the live site repo)
- `CNAME` — stage.raverolondon.com
- `robots.txt` + `noindex` meta — keeps the staging site out of search engines

## Waitlist
`assets/site.js` has `FORM_ENDPOINT`. While empty, the form runs in demo mode and keeps sign-ups in the visitor's browser only.
Paste a form service URL (for example Formspree or a Brevo form) to collect real sign-ups.

## Placeholders still to replace
- Hero lifestyle photograph ("The Moment Before")
- Three "Moments" photographs
- Instagram / TikTok links
- Privacy notice: company name, address, email provider
