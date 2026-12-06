# Adding a page

SharePages is a static site. A new research note is a folder with `index.html`, plus one entry in `pages.json`.

1. Copy `templates/page-template.html` to `category/short-slug/index.html`.
2. The template assumes two folders of depth, like `flights/del-bkk-dec-2026/`. For a page one folder down, change `../../` to `../` on the stylesheet, scripts, favicon, and home links.
3. Set the title, description, canonical URL, and Open Graph tags. Keep the shared header and the footer link back to all research.
4. Add a `pages` entry in `pages.json` with `title`, `href`, `category`, `summary`, `updated` (`YYYY-MM-DD`), and `tags`.
5. Commit to `main`. That branch is what GitHub Pages serves.

Do not add a passenger name, passport number, date of birth, email address, or phone number in page content or commit messages. Call the traveller “1 adult”.

Full layout notes are in the [README](README.md).
