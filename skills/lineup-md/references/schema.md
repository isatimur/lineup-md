# Squad JSON

One squad is one JSON object. The JSON Schema is in [../schema.json](../schema.json).

| Field | Required | Type | Limit | What it holds |
| --- | --- | --- | --- | --- |
| `team` | yes | text | 80 characters | The team name. |
| `sport` | yes | `football`, `soccer`, `basketball`, `baseball`, `softball`, `volleyball`, `hockey`, `rugby` or `generic` | | Soccer is football. Generic is a five-a-side field. |
| `players` | yes | list | 1 to 40 | Each player: `number` (0 to 99, unique), `name` (60 characters), `positions` (up to 3 short texts). |
| `starters` | yes | object | | Maps each position of the formation to a shirt number. Every position needs one player, and each player takes one. |
| `formation` | no | text | | A formation of the sport. Default: the sport's default. |
| `subs` | no | list of numbers | | The bench, in order. Default: every player who does not start. |
| `order` | no | list of numbers | | Batting order, baseball and softball only. Each starter once. Default: the order of the positions. |
| `captain` | no | number | | A shirt number from `players`. Marked with a C. |
| `season` | no | text | 40 characters | Shown above the team name. |
| `coach` | no | text | 80 characters | Shown on the roster. |
| `match` | no | object | | `opponent`, `date`, `kickoff`, `venue`, `competition` (all text) and `home` (true or false). |
| `tactics` | no | list of text | 6 entries of 60 characters | Printed as a checklist on the formation sheet. |
| `theme` | no | `touchline`, `programme`, `chalkboard`, `blueprint` or `scorebook` | | Default `touchline`. See [themes.md](themes.md). |
| `paper` | no | `a5`, `a4` or `letter` | | Default `a4`. Portrait. |
| `lang` | no | language tag | | Default `en`. `ar`, `he`, `fa` and `ur` set the page right to left. |
| `$schema` | no | URL | | Lets editors check the file. |

Any other field is an error.

## Formations

Run `node "ENGINE" formations <sport>` to list them. A star marks the default.

| Sport | Formations | Positions in each |
| --- | --- | --- |
| football | `4-4-2`, `4-3-3`, `4-2-3-1`, `3-5-2`, `5-3-2`, `4-1-4-1`, `3-4-3` | 11, such as `GK LB LCB RCB RB` |
| basketball | `1-2-2`, `1-4-high` | `PG SG SF PF C` |
| baseball, softball | `standard`, `infield-in` | `P C 1B 2B SS 3B LF CF RF` |
| volleyball | `5-1`, `6-2` | `P1` to `P6`: the rotation positions |
| hockey | `standard`, `forecheck` | `G LD RD LW C RW` |
| rugby | `15s`, `7s` | `LP HK TP LK RK BF N8 OF SH FH IC OC LW RW FB` for 15s |
| generic | `2-2`, `1-2-1`, `2-1-1` | five-a-side, such as `GK LD RD LF RF` |

## Pages

| Sheet | Sports | What it shows |
| --- | --- | --- |
| `formation` | all | The field with every starter placed, the lineup, the bench and the tactics. |
| `order` | baseball, softball, volleyball | The batting order, or the six volleyball rotations. |
| `bench` | all | The bench (the dugout card in baseball and softball) and a substitution log. |
| `roster` | all | Every player, marked when in the lineup, with blank columns for kit and fees. |

## Example

```json
{
  "team": "Harbour Rovers",
  "season": "2026–27",
  "sport": "football",
  "formation": "4-3-3",
  "players": [
    { "number": 1, "name": "Milo Carver", "positions": ["GK"] },
    { "number": 2, "name": "Jonas Pell", "positions": ["RB"] },
    { "number": 3, "name": "Tariq Holm", "positions": ["LB"] },
    { "number": 4, "name": "Ewan Strand", "positions": ["CB"] },
    { "number": 5, "name": "Rafe Moran", "positions": ["CB"] },
    { "number": 6, "name": "Idris Kemp", "positions": ["DM", "CM"] },
    { "number": 7, "name": "Leo Marsden", "positions": ["RW"] },
    { "number": 8, "name": "Oskar Vane", "positions": ["CM"] },
    { "number": 9, "name": "Teodor Blake", "positions": ["ST"] },
    { "number": 10, "name": "Callum Reyes", "positions": ["CM"] },
    { "number": 11, "name": "Nico Ashby", "positions": ["LW"] }
  ],
  "starters": { "GK": 1, "RB": 2, "RCB": 5, "LCB": 4, "LB": 3, "RCM": 10, "CM": 6, "LCM": 8, "RW": 7, "ST": 9, "LW": 11 },
  "captain": 4,
  "match": { "opponent": "Millbrook Athletic", "date": "Sat 17 Oct 2026", "kickoff": "15:00", "venue": "Quayside Park", "home": true },
  "tactics": ["High press after a lost ball"],
  "theme": "touchline",
  "paper": "a4"
}
```
