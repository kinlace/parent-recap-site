---
name: short-link
description: Make a short link on parentrecap.com (like parentrecap.com/li) that sends visitors to the home page with our UTM parameters, so PostHog shows which post, group, person or creator they came from. Use when someone wants a short, trackable link to Parent Recap for a post, comment, group message, DM or creator.
---

# Short links on parentrecap.com

`links.csv` lists every short link. `scripts/shortlink.py` adds a row and writes the page `<slug>/index.html`, which redirects to `/?utm_source=…&utm_campaign=…&utm_content=…`.

## UTM rules (same as kinlace/growth#24)

- `--source` is the platform: `linkedin`, `wechat`, `whatsapp`, `facebook`, `xiaohongshu`, `creator` (a creator's own link), `instagram`, `tiktok`, `telegram`, `email`, `x`, `other`.
- `--campaign` is the push, such as `yle`.
- `--content` names the group, person or creator: lowercase letters, digits and hyphens, no spaces or Chinese (pinyin for Chinese groups, such as `fenlan-huaren-baoma`; the account name for a creator, as in `utm_content` of kinlace/growth `creators/creators.csv`).
- Once a group or person has a `content` value, always reuse it, or the visits split into several rows.
- `--owner` is who posts it: `zhao` or `xiaoxi`.

## Steps

1. Pick a short slug: lowercase, easy to type, not already used (`python3 scripts/shortlink.py list`). Never reuse or change a slug that's been shared.
2. Run `python3 scripts/shortlink.py add <slug> --source … --campaign … --content … --owner … --note "where it's used"`.
3. Commit `links.csv` and the new folder, open a PR and merge it (rebase). Pushing to `main` deploys in about a minute.
4. Check `curl -s https://parentrecap.com/<slug>/ | grep location.replace` shows the right target, then give the person the short link `https://parentrecap.com/<slug>`.

Don't edit generated pages by hand: change `links.csv` and run `python3 scripts/shortlink.py build`.
