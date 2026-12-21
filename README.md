# Lizlo Photo — draft

Plain HTML/CSS/JS, no build step, so it runs as-is on GitHub Pages.

- `index.html` — intro animation, one large photo at a time with a counter, then color blocks (slate stories, cream statement, olive inquiry).
- `about.html` — the whimsical page with the big script greeting.
- `personal.html`, `portraits.html`, `commercial.html`, `events.html` — category galleries (Work menu and the home page photo cell link here).
- Reviews live on the home page (`#reviews`): a wine panel with one review at a time and a matching photo.
- `css/style.css` — colors and fonts are at the top (`:root`).
- `images/` — placeholder photos. Swap in real ones with the same names, or edit the `<img>` tags.

Add `?nointro` to the URL to skip the intro while editing. The intro plays once per browser tab.

## Your details
Your email, phone (for the text icon), Instagram link and handle are set in the generator (build.py constants EMAIL, PHONE, IG_URL, HANDLE). To change them by hand, search the .html files for the current values and replace.

## Live Instagram feed
GitHub Pages can't pull your feed by itself. Make a free feed at behold.so or lightwidget.com, connect your Instagram, and paste the embed code where the comment "Live feed" sits in each page (it replaces the six placeholder tiles).

## Contact form
`contact.html` has an inquiry form. Until it's connected, pressing Send opens an email to you with the answers filled in. To receive submissions directly: make a free form at formspree.io, copy its ID, and replace `YOUR_FORM_ID` in contact.html.
