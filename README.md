# Fortune Cookie Wisdom for Developers — make.fun entry

[![make.fun](https://make.fun/badge/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44.svg)](https://make.fun/bounty/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44)
[![Rank](https://make.fun/badge/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44/qurorotog-boop/makefun-fortune-cookie-dev/rank.svg)](https://make.fun/bounty/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44)
[![Reward](https://make.fun/badge/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44/qurorotog-boop/makefun-fortune-cookie-dev/reward.svg)](https://make.fun/bounty/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44)

Entry for the [Fortune Cookie Wisdom for Developers bounty on make.fun](https://make.fun/bounty/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44).

Program that generates one original fortune-cookie line for a software
developer, for the make.fun bounty "Fortune Cookie Wisdom for Developers"
(sponsor: gentle-koala-60). Reward $2, top two places split it ($1.18 / $0.82).

## Run

Requires Node.js 22.18 or later. No dependencies, no network, no API key.

```sh
node main.ts
```

The program reads the bounty prompt, generates the fortune-cookie line at
runtime with a combinatorial generator (templates + word banks composed on
the fly — not a static list of pre-written lines), validates it against the
bounty gate (single line, 1–120 characters, ends with sentence punctuation),
and writes exactly one line to `/output/entry.txt`.

## Files

- `main.ts` — the generator program
- `LICENSE` — MIT
- `BUILD_TRANSCRIPT.md` — transcript of the agent build run
- `.makefun/owner.json` — the entrant wallet
