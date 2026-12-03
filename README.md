# Strategium

Turns a Warhammer 40,000 list into printable datasheets that hold only what
that army needs:

- **Weapons:** only the ones each unit took, marked with how many models carry
  each (`7× Null mace`).
- **Stratagems:** only those from the army's detachments (plus core
  stratagems) that one of its units can actually use.
- **Squad leaders:** a weapon only the Superior, Sergeant or Nob carries is
  marked with who carries it (`1× Inferno pistol  SUPERIOR`).
- **Leaders:** every character prints on the same full datasheet as any other
  unit. A leader can go on the back of the unit it joins.
- **Army rules card:** the army rule, each detachment's rules and the
  enhancements taken, on the first card.
- **Rules reference:** the full text of every core ability, faction rule and
  weapon keyword the cards name, at the back of the deck. Rules that only
  matter while building the army (Leader, Support, Supreme Commander,
  Crucible) stay on the cards but not in the reference. On screen, tap any of
  those names to read it, and inside a rule tap the rules it names in turn: a
  keyword ("[DEVASTATING WOUNDS]") or a core rule ("assault shooting (10.05)",
  "critical hit"), with Back to return.
- **Points:** every unit priced from the current data: its size, wargear that
  costs extra (a meltagun, a multi-melta), its enhancement, and the surcharge on
  a repeated datasheet. When the list's own total differs, the army says so.

The cards follow the official 11th-edition datasheet layout and print one per
A5 landscape page.

Strategium reads lists; it doesn't build or edit them. Change a list in the
app you built it with, then load it again.

A personal tool, hosted for a local playgroup at
https://strategium-mauve.vercel.app. It reproduces Games Workshop's
rules text and faction emblems. Neither is in the repo: both are fetched into
`data/cache/` when the app runs, and built into the hosted site when it's
deployed.

## Run it

```bash
pnpm install
pnpm sync-data   # first run only: downloads Wahapedia's export (BSData: see below)
pnpm dev         # API on :8787, app on http://localhost:5173
```

Paste a list, open a roster file, or paste a Listhammer link (for example
`https://listhammer.info/list/b29e2c836943545e89`, the demo list).

## Hosting

The hosted site runs on Vercel and deploys on every push to `main`. Each
deploy runs `pnpm build:vercel`, which:

1. syncs Wahapedia, and takes BSData from the frozen copy in `vendor/bsdata/`;
2. builds the web app and every faction's data, overrides included, as static
   files;
3. bundles the API (`server/hosted.ts`) into one edge function that answers
   from those files.

Only Listhammer links are fetched live. The data stays as deployed until the
next deploy, so to pick up new data, redeploy from Vercel's dashboard; a
change to the overrides deploys with its push.

`pnpm build:site` builds the site into `dist/` on its own; add `--no-sync` to
build from the data already synced.

## Printing

A list opens on the Cards tab, which shows the deck as it will print: A5
landscape, one card per page, or two to an A4 page. Each card fills its page, with nothing white
around it: the card is laid out at the official 200 × 135 mm, and its colours
run on to the paper's edges, 5 mm at the sides and 6.5 mm at the top and
bottom. On a stratagem page the four cards reach the edges the same way, with
paper between them. Print at 100% with the margins set to none; a printer that
can't print to the edge leaves a thin unprinted border, but no text sits there.
Printed double-sided, each sheet is one card with its back. On screen, each
sheet has a flip button to show its back. The options, with their defaults:

| Option           | What it does                                                                                               |
| ---------------- | ---------------------------------------------------------------------------------------------------------- |
| Leaders          | Own card, On the back (the default) or Facing: where a character's datasheet prints. See below.            |
| Double-sided     | Every card gets a back, so each stays on its own sheet. Flip on the short edge (A5) or long edge (A4).     |
| Stratagem deck   | Four stratagem cards per page, after the datasheets. Its pages back onto each other.                       |
| Full datasheets  | Off by default: a wargear page after each unit's card, with everything else it could take. See below.      |
| Cover            | Off by default: a first page with the faction and your list's details, the army rules on its back.         |
| Army rules card  | The army rule, detachment rules and enhancements taken, on the first card.                                 |
| Rules reference  | Every core ability and weapon keyword the cards name, in full, at the end. Its pages back onto each other. |
| Number repeats   | Units that share a name become #1, #2, #3, easy to call out mid-game.                                      |
| Binding margin   | None (the default), Left or Top: room for a spiral or rings on that edge. See below.                       |
| Paper            | A5 (the default), or A4 with two cards to each page, four to a sheet double-sided. See below.              |
| Printer friendly | Off by default: black on white, with no colour, dark backgrounds or fades, to save ink. See below.         |

With a binding margin, each card keeps its size and its place on the page, and
gets 5 mm more padding inside along the bound edge. The faction-coloured header
and the dark keyword band run on into it; only the text and the rest of the
card's contents keep clear, so no text comes within about 13 mm of that edge of
the paper, room for the holes. On a stratagem page, only the cards along that edge are padded.
A back pads the opposite edge, so its padding lands on the same bound edge.
Printed double-sided on A5, flip on the short edge for a left binding and on
the long edge for a top one; on A4, the other way round.

Leaders print on their own card in list order, on the back of the unit they
join, or facing it: double-sided, the unit prints on a back and its first
leader on the next front, so an open booklet shows both side by side. The unit
takes the blank back before it when there is one, so facing rarely costs paper;
a second leader goes on the back of the first. Single-sided, a facing leader
prints right after its unit.

Full datasheets add a wargear page after each unit's card, as on the back of
the official cards: every other weapon the unit could take, with its profile,
and its wargear options as Wahapedia words them. A unit on its own gets it on
its back, which was blank; a unit and its leaders get theirs after the group,
facing each other when the leaders face the unit. A unit with nothing else to
take gets none. Wargear too long for one page carries on over the next
("Wargear · 2 of 3"), spread evenly; a page that still spills on screen gets
another.

A4 puts two cards on each page, one above the other, and double-sided runs on
to the back: four cards to a sheet, with no blank backs. A unit and its leader
share a page whenever they can, the unit on top, so Leaders offers Own card or
Same page there. When a unit with a leader would start at the bottom of a
page, a later unit on its own moves up to fill that half; only if none fits
does it stay blank. A left binding pads both halves of a page; a top one only
the half along the bound edge.

Printer friendly prints every card black on white, on screen as on paper: the
coloured header bands, the dark keyword band, the section bars and the
hatching go, and a rule marks where each was. Stat boxes, the invulnerable save
and the stratagem cost get an outline, the faint emblems behind headers are
left out, and a cover image prints in grey without its fade.

The cover shows the faction's name and emblem on its colour. When it's on, a
panel below the options sets the rest, each part optional: the list's name (the
first line of the title it came with, without the points, or one you give a
list that has none), its detachments and points, a message of up to 280
characters, and an image. An image fills the right of the cover, top to bottom,
fading into the colour on its left, with the words beside it and the
detachments and points under them. Without one, the words are centred under the
emblem, over a dark band with the detachments and points. An uploaded image is
scaled to print size and kept in this browser only; a linked one has to still
load when you print. Each list keeps its own cover, by faction and name, so
changing its units doesn't lose it. Double-sided, the army rules card's first
page prints on the cover's back, so the cover takes no extra sheet; without the
army rules card it gets a blank back.

On a phone the cards are reflowed for reading on screen. Print lays out the
real A5 (or A4) deck off screen first and prints that, with every option above.

No text is cut short. Long text shrinks to fit its card, and an army rules
card or rules reference that still doesn't fit at its smallest size takes
another page.

## List formats

Any export in use today, detected automatically:

| Format                                                                   | How it's read                                                                            |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| Warhammer 40,000 app, both dialects (about 80% of lists)                 | Its own grammar. The flat dialect loses its structure when pasted; that's handled.       |
| The app's export in German, Spanish, French, Italian, Japanese or Korean | Same grammar, translated labels. Unit names must be English (see below).                 |
| New Recruit: GW, WTC, WTC-Compact, NR, and its older GW export           | GW through the app's grammar; the rest through the faction's vocabulary.                 |
| ListForge: WTC, detailed, short, simple                                  | The faction's vocabulary. "Simple" names no wargear, so units get their default loadout. |
| Warmind, WarOrgan, Ironbuilt, 40k.app, BattleBase                        | The faction's vocabulary (BattleBase copies the app's export).                           |
| Roster files: `.ros`, `.rosz`, New Recruit JSON, ListForge share JSON    | Parsed as BattleScribe rosters, in the browser (`.rosz` is unzipped there too).          |
| Hand-typed lists and WTC headers pasted on top of any of these           | The faction's vocabulary, plus the WTC header's warlord and enhancements.                |

"The faction's vocabulary" means the list is read against the faction's own
unit, model, wargear and enhancement names rather than a fixed grammar, so
`Grey Hunters ×10 — 180 pts`, `Char1: 1x Overlord (110 pts): …` and
`5× Bolt Pistol + Ceramite Fists / 4× Heavy Bolt Rifle` all read the same way.

The formats and how common each is come from a survey of about 2,000 tournament
lists on Listhammer (October 2026).

**Writing a list by hand.** The reader takes any layout, as long as:

- the faction is named near the top (`Adepta Sororitas`);
- every unit line carries points (`Canoness (60 pts)`), since that's how it
  tells a unit from its wargear;
- units use their full names (`Dominion Squad`, not `Dominion`);
- a leader joins its unit with `+` (`Morvenn Vahl + 3 Paragon Warsuits (380 pts)`);
- wargear is named in full or not at all. A unit given only a model count gets
  its default loadout, but naming some of its wargear drops the rest of the
  defaults. So write `10 Dominion Squad (110 pts): 10 Bolt pistol, 6 Boltgun,
  4 Meltagun, 10 Close combat weapon`, not just `4 Meltagun`.

**Names that don't quite match.** Exports and the data don't always spell
things the same way, so the reader also takes:

- a slip of a letter or two in a longer name, on either side
  (`Chirurgeon’s tools` for BSData's `Chirugeon's tools`), when only one name
  is that close;
- a weapon by its official name where BSData calls it something else
  (`Master-crafted Power Sword` for `Master-crafted power weapon`). Wahapedia's
  wargear table gives the official name, and the BSData weapon with the same
  profile is the one meant;
- a model named with a word left out (`Deathshroud Champion`), and a unit
  without its "Squad" (`Vigilators`);
- a unit whose name line the export lost: its models' lines are read as that
  unit, with a warning.

`pnpm coverage` counts the lists that resolve cleanly, and separately those
whose only warning is points that changed since they were exported.

**Known limits:**

- BSData only has English names. Japanese, Korean, French and Italian exports
  translate unit names, so those units can't be found; the app says so and
  asks for an English export. German and Spanish exports mostly keep English
  names and work.
- A list that names a unit its faction's data doesn't have gets a warning, not
  a card. For example, a list marked plain "Space Marines" with Roboute
  Guilliman in it: he's only in the Ultramarines data.

## Playing from a phone or tablet

On a phone or tablet the tabs sit at the bottom: Play, Stratagems, Rules and
Army. The cards and the data are for before the game, under Army.

- **Find anything (Play):** one search box for units (by name, number such as
  "ogryn 2", model, or the character leading them), stratagems and rules, by
  name and then by text. A unit opens in Play; a stratagem or rule opens over
  the page, so you keep your place, with links to the units that can use it.
  On a keyboard, `/` jumps to it, the arrow keys move through the results and
  Enter opens one.
- **Units (Play):** tap the unit's name for every unit in a list, each with its
  main stats and any leaders; on a tablet the list stays beside the datasheet.
  The arrows and a swipe still step through them in list order.
- **Datasheet first (Play):** the unit's card, scaled to fit on a tablet or
  reflowed on a phone. Its stratagems usable right now are one tap above it:
  pick the phase and whose turn it is (or both turns).
- **Stratagems:** every stratagem the army can use, narrowed by search, phase
  and turn (the same setting as Play), the unit using it and its cost. Rows to
  tap on a phone or tablet, the printed cards on a wider screen.
- **Rules:** every rule the army uses, alphabetically: the army and detachment
  rules, enhancements, core abilities, weapon keywords and each unit's
  abilities, with the units that have it. Tap a unit to open it in Play, or a
  rule named in a rule's text to read that one.

On a phone held sideways, the search and the unit share one bar, so the
datasheet keeps most of the screen.

The app remembers the tab, the unit and the phase across reloads, and keeps
the screen from dimming in Play, Stratagems and Rules. Phones only allow that
on a secure (https) page, so it works on the hosted site, not over
`dev:lan`.

On a phone or tablet, open the hosted site's address. To use a local copy on
the same Wi-Fi instead, start the app with:

```bash
pnpm dev:lan     # like `pnpm dev`, but the app is also served on your network
```

Then open the Data tab on the computer and scan the QR code. If Windows asks,
allow Node.js on private networks.

### Not a game tracker

Strategium is a reference, the same cards on paper or on a screen. Tracking a
game is out of scope: no wound counters, command points, victory points,
turn or round tracking, or army state shared between players. The phase and
turn picker only filters which stratagems show; it doesn't record anything.

## How it works

```
BSData (catalogues)  ─┐
                      ├─► server: compile ─► faction bundle (JSON, Zod-validated, cached per data version)
Wahapedia (CSV)      ─┘                              │
                                                     ▼  GET /api/bundle (ETag, gzip)
browser: Web Worker ─ detect format ─ read list ─ resolve units ─► Army ─► React: cards, Play, print
```

- **Compiler** (`shared/compile/`). On the server, each faction's BSData
  catalogue and linked libraries plus Wahapedia's export become one bundle:
  - every unit's stats, models, options, abilities and keywords;
  - each model's default loadout and how many of it a unit takes;
  - each unit's points: its base cost, the rules that change it by squad
    size, the surcharge on a repeated datasheet, and what each costed option
    adds;
  - detachments, enhancements, stratagems and which units can use them;
  - the text of every rule, including the ones only one datasheet's weapons
    name ("Conversion", "Linked Fire"), from Wahapedia's datasheet abilities.

  The core rules other rules name ("assault shooting (10.05)", "critical hit")
  aren't in either export, so the server also reads Wahapedia's core rules
  page with each sync (`shared/coreRules.ts`): every term the page links to a
  rule, and that rule's text. The app links those names wherever a rule's
  text uses them (`shared/ruleLinks.ts`).

  BSData modifiers that depend only on the unit are applied while compiling;
  ones that depend on a selection travel with the bundle and apply when the
  list takes that selection. Both upstream formats are validated with Zod, so
  a change in either fails the compile with a clear error instead of producing
  wrong cards. Bundles are cached per compiler version, BSData commit and
  Wahapedia update.
- **Engine** (`shared/list/`, `shared/resolve/`). In a Web Worker (Comlink),
  the browser detects the list's format, reads it, fetches the faction's
  bundle, and builds the army. The server never sees a list, except to fetch a
  Listhammer link.
- **Typed API** (`server/app.ts`). Hono RPC: the web app's client is typed
  from the server's own routes, so a changed response fails the typecheck.
- **Cross-check.** Every stat line and weapon a list uses is compared with
  Wahapedia's numbers, and differences show on the Data tab. They are usually
  places where the two sources disagree, or a BSData modifier the compiler
  doesn't apply yet.
- **Points.** Each unit is priced from its bundle, so the total always reflects
  the current data, whatever points the list was exported with. The list's
  own points are kept, and a difference in the total shows as a warning on
  the Army tab. A unit with a points rule the compiler can't read is marked
  `≈`.

## Where the data comes from

| What                                                                                  | Source                                                                                              |
| ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Datasheets: stats, weapons, abilities, keywords, default loadouts, points             | [BSData/wh40k-11e](https://github.com/BSData/wh40k-11e), the data New Recruit builds lists from     |
| Stratagems, detachment rules, enhancements, which units can use them, background text | [Wahapedia's data export](https://wahapedia.ru/wh40k11ed/the-rules/data-export/)                    |
| Faction emblems on the cards and in the app                                           | [warhammer40kgroup/wh40k-icon](https://github.com/warhammer40kgroup/wh40k-icon), at a pinned commit |

GW's DMCA notice took BSData's repositories down on 12 November 2026, so
the app stays on BSData's last commit, `f015101` from 11 November
(`BSDATA_FROZEN` in `shared/config.ts`), and no longer asks BSData for
updates. That commit's files are committed in `vendor/bsdata/`, so any
checkout, Vercel's included, builds from them. Wahapedia is still checked on start and every six hours: anything
new is synced into `data/cache/`, the previous snapshot is kept, and the app
shows a "Data updated" banner. Besides the rules text, the app reads
Wahapedia's wargear options (for full datasheets), points and keywords (for
the changes report below).

### Keeping the data current

Changes since BSData froze (points lists, errata, new units) go in overrides,
one file per faction in `overrides/`, named after its bundle
(`imperium-adepta-sororitas.json`), laid over the compiled data:

```json
{
  "source": "Munitorum Field Manual, December 2026",
  "units": {
    "Celestian Insidiants": { "points": { "10": 120 } },
    "Retributor Squad": { "weapons": { "Heavy bolter": { "attacks": "4" } } }
  },
  "enhancements": { "Saintly Example": 15 }
}
```

A unit can change its points by squad size, what later copies cost, option
costs, stat lines, weapon profiles, keywords and abilities, or go; a unit the
data doesn't have can be added in full. A name that matches nothing is an
error, never skipped. The format is in `shared/overrides.ts`. An edit takes
effect on the next request, without a restart, and the compiled data is
rebuilt for it.

`pnpm data-drift` compares the data, overrides included, with Wahapedia today:
points by squad size, later copies and option costs, stat lines, weapon
numbers and keywords, unit keywords, enhancement costs, and datasheets
Wahapedia has that the data doesn't. It writes `data/drift/report.md` with
the overrides that would match Wahapedia, to check against the source before
copying. Most differences are old disagreements between the two sources, so
the report keeps the last run's and lists what's new first: a points list
reaching Wahapedia shows up there. A unit priced by which models it has (a
Kill Team) isn't compared by squad size. The GW app can be ahead of
Wahapedia: a list whose exported total differs from the app's is the other
sign that something changed.

A faction's emblem is fetched the first time an army of that faction loads,
and kept in `data/cache/icons/`. The set has no emblem for Aeldari, Drukhari,
Orks, Tyranids, Genestealer Cults, Leagues of Votann, Grey Knights, Black
Templars, Deathwatch, or either Knights faction; those keep the app's own
emblem. The mapping is in `shared/icons.ts`.

## Checks

```bash
pnpm test         # everything, on committed fixtures: no synced data needed
pnpm coverage     # every fixture against the live synced data, with a report
pnpm typecheck
pnpm lint
pnpm print-check  # with `pnpm dev` running: prints the demo deck to print-check.pdf
pnpm card-check   # with `pnpm dev` running: every fixture list, phone and desktop, every tab
pnpm data-check   # every faction's compiled data, in seconds
pnpm card-check --all   # with `pnpm dev` running: everything the data can show, rendered
pnpm card-check --full  # the same checks with full datasheets
pnpm card-check --mono  # the same checks printer friendly
pnpm data-drift   # where the data and Wahapedia disagree, and what's new
```

`pnpm card-check` fails if any text is cut short (a card's text spilling past
its box at its smallest size, an ellipsis or line clamp on screen, a phone
page wider than the screen) or the console shows an error. Run it after a
change to the cards, the layout or the compiler, and after the data updates.

The fixtures cover a fraction of the data, so two checks cover the rest:

- `pnpm data-check` reads every faction's compiled data: each unit's stat
  lines, weapons and abilities, each stratagem, detachment rule, enhancement
  and rule. It fails on what would show wrong (empty text, markup left in it,
  a blank weapon or stat column, a stratagem the phase or turn filter can't
  place) and counts what's only worth knowing (a keyword with no rule text, a
  unit with no background text); `--notes` lists those too. The server runs
  the same audit (`shared/audit.ts`) after every data update or compiler
  change, and the Data tab shows the result, so a bad upstream update shows
  up there before it reaches a card.
- `pnpm card-check --all` builds made-up lists (`scripts/synthetic-lists.ts`)
  naming every datasheet, every detachment and every enhancement, fifteen
  units to a list, and checks their decks, stratagems and rules on a phone
  and a desktop. A second pass gives each unit every weapon it could take at
  once, which no real list does, and only warns when a card can't fit that.
  It takes several minutes; name factions to check just those.

The tests run on `fixtures/`:

- `lists/`: one real tournament list for each of the 34 factions and chapters,
  and a made-up one with Aestred Thurga and Agathae Dolan.
- `formats/`: one list in each export format.
- `bundles/`: those factions' compiled bundles, trimmed to the units the
  fixtures use, with every piece of rules text removed.
- `expected.json`: how each fixture resolved last time.

`pnpm coverage --write` regenerates the bundles and expectations from the
synced data. A test fails whenever a list resolves differently, so every
change to the parsers or the compiler shows up as a diff.

## Not built yet

- Unit photos: a custom upload per unit, and a default render. The card keeps an
  emblem placeholder in that slot.
- Crusade.
- BSData modifiers inside condition groups or modifier groups, and ones that
  depend on the rest of the army.
