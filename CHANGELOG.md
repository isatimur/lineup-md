# Changelog

All notable changes to this project are listed here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-14

First release.

### Added

- Agent skill `lineup-md` for Claude Code, Cursor, Codex and other agents. The skill asks for the squad, writes a JSON file, validates it, shows theme previews and renders the pages.
- Zero-dependency Node CLI (Node 20 or newer) with the commands `validate`, `render`, `preview`, `pdf`, `formations` and `themes`.
- Fields drawn in SVG for football (soccer), basketball, baseball, softball, volleyball, hockey, rugby and generic five-a-side. Formations are data, and a test proves that no two positions overlap.
- Up to four print-ready pages in A5, A4 and US Letter: formation sheet, batting order or volleyball rotation card, bench or dugout card with a substitution log, and season roster.
- Five themes: `touchline`, `programme`, `chalkboard`, `blueprint` and `scorebook`.
- Validation for unique shirt numbers, filled positions, batting orders, and every text limit.
- Right-to-left pages for Arabic, Hebrew, Persian and Urdu. All user text is escaped.
- Website on GitHub Pages, built from real engine output.

[Unreleased]: https://github.com/isatimur/lineup-md/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/isatimur/lineup-md/releases/tag/v0.1.0
