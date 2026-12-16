# Manual tests

## Nav

- [ ] Text links are underlined on home and on an article: nav, Contact pill, "Read the articles", "Read more", mail, and in-article links. Article preview cards and company logos are not underlined.
- [ ] Articles is the current page on `/articles.html`. Home is the current page on `/`.
- [ ] From articles, About, Companies, and Contact land on the matching home sections.
- [ ] Browser tab shows the animated Elmo GIF favicon on home and articles.

## Home

- [ ] At 320, 340, 360, 375 and 390px, home does not scroll sideways during any of the six hero word animations. The hero words, portrait, and email stay inside the screen, with the email on one line.

## About

- [ ] Home About section reads the Denver, startups, government contract, and DeFi sentences, then ends with "Focused on building for people, their needs, and with purpose."

## Testimonials

- [ ] Home Testimonials section shows Shane Runquist first with quote opening "I can highly recommend Alex's AI services." and photo, name, and role.

## Articles

- [ ] Home Writing shows the newest piece (December 1, 2026 Qalm built) with date, title, and dek, in the column under "Notes on...". "Read the articles" is white. The preview opens that article. The right-aligned "Read more" link and "Read the articles" both open the index.
- [ ] `/articles.html` lists thirteen pieces, newest first: Qalm built (December 1, 2026), Qalm launch, Blake P3-P1, price oracle (May 1, 2024), zkSync bootloader (February 8, 2024), mocks (October 19, 2023), then the five 2015 devbrainhack posts: file-type (November 9, 2015), Telemira, BDD (November 2, 2015), Header Grab Bag (October 7, 2015), Baking partnerships (September 2, 2015). Each row shows date, title, and dek.
- [ ] Opening a list item loads `/articles.html?slug=...` with the matching title, date, and body in the site theme.
- [ ] "All articles" returns to the index. Unknown slugs show a not-found state with a back link.
- [ ] Qalm launch piece has no LinkedIn post link; qalm.work and the media email are on-page links. New Qalm built piece shows five screenshots (four Qalm demos plus the workspace photo) with captions and third-party research links.
- [ ] Blake pieces link to blake.gitresethard.com. Mocks piece has in-article anchors and third-party reference links, and the date reads October 19, 2023.
- [ ] Price oracle and zkSync bootloader pieces show their diagrams, code blocks, and outbound reference links. Index thumbnails sit left of the date, title, and dek. Detail pages do not repeat that thumbnail above the body.
- [ ] The five 2015 devbrainhack posts show their archived images (including the TeleMira and Vim-macro GIFs) and code blocks. Links go to the original destinations, not Wayback. Detail pages do not repeat the index thumbnail above the body.
- [ ] Each Blake piece (P1-P3) shows the Blake cover image above its body, with alt text describing the cover.
- [ ] The Qalm launches piece shows the "A quieter place to work" cover image above its body, with alt text describing the cover.
- [ ] The articles index shows a full-height cover thumbnail for each covered piece (Qalm built, Qalm launches, Blake P3-P1) to the left of its date, title, and dek, with the image proportional and not squashed. The Qalm built thumbnail is a still frame from the friction-free webp (the animation loops to near-empty frames), and its detail page shows no cover image above the body.

## Work History

- [ ] Work history is linked from home and articles; `/work-history/` marks Work history as the current page, and section links return to the matching home sections.
- [ ] The timeline shows Fact and Impact for each role except Haxal. Haxal has a line naming six companies (DataAnnotation included) and a bullet list. Below the bullets, iknowai.co is Haxal's one nested entry, with its name, dates, title, Fact and Impact, inset behind a violet rule. Haxal ends the timeline as the current job, with AITV (Agentcoin) before it. Adeptry, Canvs AI, and AITV show a Left line below Impact, and the other entries have none. Adeptry's reads "Had to close business due to funding." Canvs AI's reads "COVID-19 forced layoffs." AITV's has the runway sentence. Haxal has no runway text. The page has no intro text between the Work History heading and the timeline.
- [ ] At a 390px viewport, date periods stack above their role details without horizontal overflow.

## Deploy

- [ ] A push to `main` publishes https://gitresethard.com and https://www.gitresethard.com. https://iknowai.co still loads.
- [ ] `node scripts/check-cache-headers.mjs` passes, and after a deploy an ordinary visit (no hard reload) shows the new build.
