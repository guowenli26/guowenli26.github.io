# Guowen Li · 李国文

[Homepage](https://guowenli26.github.io/) · [Academic CV](https://guowenli26.github.io/Guowen-Li-CV.pdf) · [Google Scholar](https://scholar.google.com/citations?user=xLf7K7wAAAAJ&hl=en)

## Editing the site

- Update the bio, profile, education, news and projects in the matching JSON files under `config/`. The awards section stays hidden until enabled with at least one entry.
- Keep one entry per paper in `config/publications.json`. Assign one primary `area` from `weather`, `federated-learning` or `domain-adaptation`. Use `status` = `preprint`, `accepted` or `published`. When a preprint is accepted, update its existing entry with its venue and year. The site groups accepted and published work by author order and the optional `equal` list of joint first authors.
- Add each acceptance once to `config/news.json` by paper ID. Group papers at the same venue in a single announcement. The newest announcements appear first.
- Use a framework or workflow diagram in `src/assets/publications/<id>.png`. Include the figure number and description in `figure.label` and `figure.alt` and record the source in [FIGURES.md](FIGURES.md). The build generates the thumbnails.
- Replace `public/Guowen-Li-CV.pdf` to update the two-page CV. This PDF is maintained separately from the website.
- Replace `src/assets/guowen-li.jpg` to update the profile photo. Update the page metadata in `index.html` if contact details or affiliation change.

## Local development

Use Node.js 24 and npm. Install with `npm ci --ignore-scripts`, start development with `npm run dev` and verify with `npm run lint && npm run build`. Serve the build with `npm run preview`. Pushing to main runs the checks and publishes the contents of dist through GitHub Pages.

## Credits

Adapted from [Anleeno Academic](https://github.com/Anleeno/anleeno-academic) by Shubo Xu, under the [MIT license](LICENSE). Personal content, photographs, CV, and research figures retain their respective rights. Font license files are included under `public/fonts`.
