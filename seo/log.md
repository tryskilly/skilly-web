# SEO log

One dated entry per shipped change, newest first. Times are in Cairo (Africa/Cairo).

## 2026-12-28

- Refreshed `/blender/` title, H1, description, intro, and FAQ around "Blender AI assistant". Varied the `/blender/` links on the Blender curriculum lessons, the bevel guide, and the Subdivision Surface guide. Existing trial CTAs stayed in place.
- Refreshed `/vs/clicky/` for "clicky alternative": title, H1, description, opening answer, comparison section, FAQ, and trial CTA. Clicky and HeyClicky notes stay limited to the linked sources already used on the page.
- Rewrote `/learn/davinci-resolve-deliver-and-export/` for "davinci resolve export". Steps now follow Blackmagic's Resolve 20 guides: Deliver is Shift+8, then preset, file name and location, Add to Render Queue, Start Render. Added a mid-article trial CTA and a link to `/davinci-resolve/`.

## 2026-12-21

- Refreshed `/learn/chatgpt-screen-sharing-mac/` for "how to share screen with chatgpt on mac". Title and H1 now match the query. Opening answer covers Appshots, Classic Take Screenshot, and the missing desktop Voice Share Screen control. Steps checked against OpenAI Voice, Appshots, Classic screenshots, Skydive, and Apple Screen & System Audio Recording docs.
- Added missing homepage, Clicky-alternative, and Blender links on high-traffic Learn guides, without duplicating existing buyer-page links. Clicky anchors vary by page, and the copied sentence was left off the beginner curricula. Added a mid-article trial CTA on the Premiere add-text guide and the Blender learning-roadmap guide, which had no clear trial line.

## 2026-12-07

- Homepage title is now "Skilly: voice AI helper that points at the right button" (55 characters). The H1 already starts with Skilly. Nav, footer, and learn breadcrumbs use "Skilly" as the homepage anchor.
- Internal links from the Blender curriculum and the Subdivision Surface guide to `/blender/`, and from the screen-recording guide, Houdini Karma guide, screen-safety guide, and the Mac voice-assistant roundup to `/vs/clicky/`. Premiere and DaVinci how-tos already linked to their buyer pages.
- Bevel guide title and description now lead with "Blender bevel modifier". The mid-article download (`learn_mid_article`) and the Limit Method stuck download (`learn_stuck`) were already in place, both linking to `/blender/`.

## 2026-11-02

- CTR rewrite (titles, metas, opening answer) on `/learn/enable-screen-recording-permission-macos/` (16,135 impr / 38 clicks, GSC Jul 30–Oct 30), `/learn/chatgpt-screen-sharing-mac/` (4,846 / 36) and `/learn/houdini-karma-rendering/` (3,880 / 13). Also aligned Skilly claims on those pages with `seo/context.md` (points, not clicks; canonical trial line; Live Tutor privacy wording).
- Rank check: "how to allow screen recording on mac" read #17 in tracker 22479dba on 2026-10-30 (was #4 on 2026-10-27). Live SERP on 2026-11-02 shows the same URL at organic #4; no other tryskilly.app URL appears for the query in GSC. Treat the #17 as volatility after the Oct 28 title changes (c7ac1c6, 3d0b103), not a lasting drop. Spend: about 15 OpenSEO credits (~$0.02).

## 2026-10-29

- In progress: WebMCP tools PR (`document.modelContext` read-only tools: get_pricing, get_download_link, list_supported_apps, join_waitlist). Requested by Skilly Growth after the Dedica agent-readiness scan scored 65/100.
- In progress: `public/pricing.md` fix. Add Houdini to the bundled-skills list and state BYOK as $5/month plus OpenAI usage.
- Added the `seo/` state folder (context, keyword map, backlog, log, AI prompts). Money keyword: `clicky alternative` → `/vs/clicky/`. Script-tag web embed verified (`sdk/web/README.md` in tryskilly/skilly), which unblocks the DAP and L&D pages.

## 2026-10-28

- PR #33: SEO fixes (four on-page fixes; issues #34 and #35 opened).
- PR #37: pricing/BYOK copy. Removed the price-lock-for-life and "50 seats" wording, added a 30-day price-change notice clause, and set the BYOK heading to "$5/month plus your OpenAI usage". Merge fc66e3f. https://tryskilly.app/#pricing
- PR #38: new page https://tryskilly.app/learn/how-to-add-text-in-premiere-pro/ (2400/mo, KD 0). Merge ec31aff.
- PR #39: non-Mac waitlist block and trial wording. Merge 99760ab.
- PR #40: platform-aware download switch on the remaining Mac download links. Merge a2db36f.
- PR #41: ToolPilot badge on https://tryskilly.app/builders/. Merge 6e5bec6.
- PR #42: Startup Fame and ToolPilot badges on the homepage https://tryskilly.app/. Merge 984ea19. Startup Fame re-verification needs Mohamed's login, so Growth handles it.
- ToolPilot free (backlink) listing submitted from Mohamed@tryskilly.app ($0). Approval can take up to 60 days; keep the badge up.
- koiscribe contact sent.
- AI-visibility baseline (OpenSEO run baf1d653, 10 prompts × 4 engines): Skilly appeared in 2 of 40 answers. Weekly tracker 78058fd6 set up.
