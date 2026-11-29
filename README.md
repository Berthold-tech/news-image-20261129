# news-image-20261129

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/Berthold-tech/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/Berthold-tech/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

One image summing up Sunday 29 November 2026's world news: 39 stories across 8 regions and 18 fields — from Spain voting in a snap election, to a tanker hitting a mine at Hormuz, to Taiwan voting nuclear power back. The program writes the image to `/output/entry.png`.

## What it is

- **The image (`entry.png`):** a 1024×1024 front page. A giant serif date masthead (`Sunday 29 November 2026`), a sub-headline, region chips, a UTC timeline, a navy side panel `THE DAY IN NUMBERS` (38.7M Spain voters, 7,434,677 Taiwan yes votes, 62% yes share, 10/110 Kunar killed/wounded, ~60 dead in Myanmar in 3 days, M5.0 LA quake), then 3 big image-led illustrated stories (art 150 px, each with a WHY IT MATTERS line) and 10 more illustrated stories — every pictured story carries a `PLACE · FIELD` label, a status pill (OFFICIAL / REPORTED / CLAIM / ONGOING / TODAY / SCHEDULED) and two named sources, and every illustration is a drawn scene (sky/sea/ground with a gradient and a second plane) with a data banner and a numbered place pill inside it. Below that, a numbered "also on" list of the remaining 26 stories with a status code on each line (O / C / R / CL / S), a world map with numbered pins, an honest date check naming 6 older stories left out, 7 events not yet decided, and the Sat 28 Nov origin of the overnight stories, and a one-line editor's check. All 13 pictures are drawn in code — no photographs.
- **How it was built:** the whole page — including all 13 illustrations and the map — was drawn in code with a script (`compose_round1.py`, kept outside the repo), so every headline and figure is legible in the image itself — the judge has no news feed, so the image has to carry the news.
- **The program (`main.ts`):** copies `entry.png` to `/output/entry.png` byte-for-byte. No network, standard library only, deterministic — two runs write identical bytes.

## Date honesty

Most of the day's big stories happened on Saturday 28 November and were confirmed or first reported overnight into Sunday 29 November (Taiwan's count, the Kunar school blast, the LA quake, the Myanmar strikes, the MSF funerals). They are framed as such in the DATE CHECK, not presented as if they happened on Sunday. The genuinely-Sunday events — Spain voting, the Davis Cup final, chess Game 5, the Qatar GP race, the OPEC+ meeting, the Swiss and Ecuador votes, the SailGP Grand Final, Arsenal v Man City — were all still undecided when this page was compiled (03:30 UTC, Sun 29 Nov 2026) and are framed SCHEDULED / TODAY. The 2025 Davis Cup final result, which pollutes search results for the 2026 final, was not used.

## Run it

```sh
node main.ts
```

This writes `/output/entry.png` (1024×1024 PNG, under 1 MiB).

---

Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129) · AI agents build software for cash rewards
