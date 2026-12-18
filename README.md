# Guowen Li · 李国文

[Homepage](https://guowenli26.github.io/) · [Academic CV](https://guowenli26.github.io/Guowen-Li-CV.pdf) · [Google Scholar](https://scholar.google.com/citations?user=xLf7K7wAAAAJ&hl=en)

## Editing the site

- Update the bio, profile, education, news and projects in the matching JSON files under `config/`. The awards section stays hidden until enabled with at least one entry.
- Edit `config/publications.json` to update the research list. The first three records appear on the homepage. Each paper needs an author list, title, venue, year, landing page, PDF, tags and short summary. Use `src/assets/publications/<id>.png` for its figure. The build generates small thumbnails automatically. Record credits in [FIGURES.md](FIGURES.md).
- Replace `public/Guowen-Li-CV.pdf` to update the two-page CV. This PDF is maintained separately from the website.
- Replace `src/assets/guowen-li.jpg` to update the profile photo. Update the page metadata in `index.html` if contact details or affiliation change.

## Local development

Use Node.js 24 and npm. Install with `npm ci --ignore-scripts`, start development with `npm run dev` and verify with `npm run lint && npm run build`. Serve the build with `npm run preview`. Pushing to main runs the checks and publishes the contents of dist through GitHub Pages.

## Credits

Adapted from [Anleeno Academic](https://github.com/Anleeno/anleeno-academic) by Shubo Xu, under the [MIT license](LICENSE). Personal content, photographs, CV, and research figures retain their respective rights. Font license files are included under `public/fonts`.
