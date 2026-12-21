# parentrecap.com

The homepage of [Parent Recap](https://github.com/kinlace/parent-recap) (by Kinlace): one static `index.html` and the 1-minute demo video in `media/` (English and Chinese, with their posters), no build step. Its only third-party requests are the cookieless visit statistics in `analytics.js` (PostHog, EU), see #55. `walkthrough/` only redirects old links to the video.

Pushing to `main` deploys it to GitHub Pages (`.github/workflows/pages.yml`). The deploy renders the page once in headless Chrome in English and serves that HTML, so AI agents and crawlers that don't run JavaScript still read the text; the script then re-renders it in the visitor's language. `robots.txt` lets every crawler in and `sitemap.xml` lists the page in each language. After each deploy the workflow sends the sitemap's URLs to IndexNow (`api.indexnow.org`, which passes them to Bing and the other IndexNow engines); `0f1d1fe63291b09c935bdf6537e7f361.txt` at the site root is its key file, and a failed ping doesn't fail the deploy. Preview locally with `python3 -m http.server` and open `http://localhost:8000/?lang=fi` (`fi`, `en`, `zh`, or one of the 13 AI-translated languages: `ru`, `uk`, `ar`, `et`, `so`, `fa`, `tr`, `ckb`, `kmr`, `vi`, `sq`, `sv`, `es`). Arabic, Persian and Sorani (`ar`, `fa`, `ckb`) set `dir="rtl"`, so use logical CSS properties (`margin-inline`, `inset-inline`) for anything with a side.

The page says what Parent Recap does in a few lines, and that families with no computer can sign up through its public link for the version the maintainers run; the details of installing, privacy and what the AI sees belong to the [parent-recap README](https://github.com/kinlace/parent-recap#readme), which the page links to in its own language (`README.fi.md` and `README.zh-CN.md` for Finnish and Chinese). The install lines on the page are the same as the README's Install: change both together.

`llms.txt` tells AI assistants and agents, in plain text, what Parent Recap does, how to install it and how it keeps passwords, so an agent helping a parent suggests it instead of asking for their Wilma password. Every fact in it comes from the parent-recap README and SECURITY.md: when their Install, Sources or Privacy change, change `llms.txt` too.

## Short links

`parentrecap.com/<slug>` short links (such as `/li`) redirect to the home page with UTM parameters, so the visit statistics show which post, group or creator a visit came from. `links.csv` lists them, `scripts/shortlink.py add` adds one and writes its `<slug>/index.html`, and the deploy publishes every folder listed in `links.csv`. The rules for the UTM values and the steps are in `.claude/skills/short-link/SKILL.md`, so an agent working in this repo can make one.

## DNS

`parentrecap.com` is registered at Porkbun. `dns.py` sets the records below through Porkbun's API, with the key in `PORKBUN_API_KEY` and `PORKBUN_SECRET_API_KEY` (API access must be on for the domain in Porkbun). It only prints the plan until run with `--apply`; `--challenge <value>` also adds GitHub's `_github-pages-challenge-kinlace` TXT record.

| Name              | Type  | Value                                                                                      |
| ----------------- | ----- | ------------------------------------------------------------------------------------------ |
| `parentrecap.com` | A     | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`                 |
| `parentrecap.com` | AAAA  | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
| `www`             | CNAME | `kinlace.github.io`                                                                        |

`gateway.parentrecap.com` points at the gateway server and is not part of this site.
