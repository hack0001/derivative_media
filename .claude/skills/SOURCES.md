# Project skills: where they came from

Copied in on 7 December 2026. To update, re-copy the folder from the source repo.

| Skill(s) | Source | Commit | Licence |
|---|---|---|---|
| impeccable | github.com/pbakaus/impeccable (plugin/skills/impeccable) | d94baf8 | Apache 2.0 (LICENSE + NOTICE.md in folder) |
| security-audit | github.com/cloudflare/security-audit-skill (skills/security-audit) | c1c8a8c | MIT |
| product-marketing, copywriting, copy-editing, cro, seo-audit, ai-seo, schema, site-architecture, programmatic-seo, cold-email, prospecting, free-tools, lead-magnets, link-building, marketing-psychology, pricing | github.com/coreyhaines31/marketingskills (skills/) | b985a4d | MIT |

Marketing skills chosen for a local web design business; the rest of that pack (paid ads, SaaS paywalls, app stores, SMS, churn and so on) was left out on purpose. Their eval folders were removed. The marketing skills keep their shared context in `.agents/product-marketing.md` (create it with the product-marketing skill first).

Notes:
- impeccable's launcher (`scripts/impeccable`) downloads a checksum-verified engine binary on first run. If that is blocked, the skill falls back to reading PRODUCT.md / DESIGN.md directly.
- security-audit writes full audit reports outside the repo (~/security-audit-skill/...) and only runs the full workflow when explicitly asked for an audit.
- Marketing skills are written from a US perspective: check cold email against UK PECR (companies fine with opt-out; sole traders need consent).
