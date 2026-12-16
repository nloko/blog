# nloko.ca

Personal site and blog, built with [Astro](https://astro.build) and deployed to GitHub Pages.

```bash
npm install
npm run dev                      # http://localhost:4321
npm run new -- "My post title"   # new draft in src/content/posts/
npm run build                    # type-check + build to dist/
```

- Posts live in `src/content/posts/YYYY-MM-DD-slug.md` and are served at `/blog/YYYY/MM/slug/` (the old Jekyll permalinks).
- Set `draft: true` in front matter to hide a post from production builds.
- Static files (images, old demos) go in `public/`; `public/blog/images/` keeps the old `/blog/images/...` paths working.
- Pushing to `master` deploys via `.github/workflows/deploy.yml`.
