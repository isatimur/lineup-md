# lineup-md

[![CI](https://github.com/isatimur/lineup-md/actions/workflows/ci.yml/badge.svg)](https://github.com/isatimur/lineup-md/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/isatimur/lineup-md)](https://github.com/isatimur/lineup-md/releases)
[![Website](https://img.shields.io/badge/site-isatimur.github.io-17181b)](https://isatimur.github.io/lineup-md/)

Give your agent the squad, get lineup cards and a formation sheet to print.

![Formation sheet for a football team in a 4-3-3: orange numbered discs on a striped pitch, with the lineup, bench and tactics beside it](site/shots/touchline.jpg)

lineup-md is an agent skill for Claude Code, Cursor, Codex and other coding agents, with a zero-dependency Node CLI. Website: https://isatimur.github.io/lineup-md/

## What it does

- Turns a squad into a small JSON file, and the JSON into one print-ready HTML file.
- Draws the field for football (soccer), basketball, baseball, softball, volleyball, hockey, rugby and generic five-a-side, and places every starter by formation.
- Prints up to four pages: the formation sheet, a batting order or volleyball rotation card, a bench or dugout card with a substitution log, and a season roster.
- Treats formations as data. A test proves that no two positions overlap. `validate` rejects a double shirt number or an empty position.
- Ships five themes, each with its own type and field style.
- Escapes all user text, and sets right-to-left pages for Arabic, Hebrew, Persian and Urdu.
- Runs on Node 20 or newer with no dependencies. Playwright is optional, for PDF export.

## Install

Claude Code:

```text
/plugin marketplace add isatimur/lineup-md
/plugin install lineup-md@lineup-md
```

Cursor, Codex and other agents ([skills.sh](https://skills.sh)):

```bash
npx skills add isatimur/lineup-md
```

Command line (Node 20 or newer):

```bash
npx github:isatimur/lineup-md render squad.json --out squad.html
```

## Ask your agent

> Make the team sheet for Saturday. 4-3-3, Carver in goal, Strand captain. Print it on A4.

The skill will:

1. Ask for the squad details it does not have yet.
2. Write a small JSON file next to your notes.
3. Validate it and fix every problem it finds.
4. Show the formation sheet in every theme, so you can pick one.
5. Render the pages and open them for you to print.

The skill never invents players, numbers or match details.

## Pages

| | | | |
| --- | --- | --- | --- |
| ![Bench card with a substitution log](site/shots/touchline-bench.jpg) **bench**: substitutes and a substitution log | ![Baseball batting order with a nine-inning grid](site/shots/order-baseball.jpg) **order**: batting order | ![Volleyball rotation chart with six courts](site/shots/order-volleyball.jpg) **order**: volleyball rotations | ![Season roster in two columns](site/shots/roster-rugby.jpg) **roster**: the whole squad |

## Themes

| | | |
| --- | --- | --- |
| ![Touchline theme: orange discs on striped grass](site/shots/touchline.jpg) **touchline**: coach's clipboard | ![Programme theme: navy pitch with gold discs](site/shots/programme.jpg) **programme**: matchday programme | ![Chalkboard theme: chalk on slate](site/shots/chalkboard.jpg) **chalkboard**: dressing-room board |
| ![Blueprint theme: white linework on blue](site/shots/blueprint.jpg) **blueprint**: technical drawing | ![Scorebook theme: black and white typewriter sheet](site/shots/scorebook.jpg) **scorebook**: cheap to print | |

More in [skills/lineup-md/references/themes.md](skills/lineup-md/references/themes.md).

## Use the CLI

From a clone, run `node cli/lineup-md.mjs <command>`.

```text
lineup-md validate <squad.json>
lineup-md render   <squad.json> [--theme touchline|programme|chalkboard|blueprint|scorebook] [--paper a5|a4|letter] [--sheet formation|order|bench|roster] [--out squad.html]
lineup-md preview  <squad.json> [--themes a,b] [--out previews.html]
lineup-md pdf      <squad.html> [--out squad.pdf]    # only when Playwright is installed
lineup-md formations [sport]
lineup-md themes
```

The input format is in [skills/lineup-md/references/schema.md](skills/lineup-md/references/schema.md) and [schema/lineup-md.schema.json](schema/lineup-md.schema.json). The examples in [examples/](examples/) use invented teams.

## Develop

Run `npm install` once. It fetches [skill-kit](https://github.com/isatimur/skill-kit), which runs the checks below.

```bash
npm test             # engine, sports, XSS, CLI and repo tests (node --test)
npm run check        # manifests, versions, layout, site links, npm pack contents
npm run print-check  # every example x theme x paper prints one page per sheet (needs Playwright)
npm run site         # rebuild site/examples, site/shots and the sitemap (needs Playwright)
npm run og           # rebuild og.png, the favicons and the plugin icon (needs Playwright)
npm run shots        # screenshot the site at 1440, 768 and 390 px (needs Playwright)
```

Set `PLAYWRIGHT_PATH` if Playwright is installed where Node cannot find it. See [CONTRIBUTING.md](CONTRIBUTING.md).

## More agent skills

[presentation-md](https://github.com/isatimur/presentation-md) (slide decks), [menu-md](https://github.com/isatimur/menu-md) (menus), [invoice-md](https://github.com/isatimur/invoice-md) (invoices) and [certificate-md](https://github.com/isatimur/certificate-md) (certificates).

## License

MIT. See [LICENSE](LICENSE). Report security problems in private, as [SECURITY.md](SECURITY.md) explains.
