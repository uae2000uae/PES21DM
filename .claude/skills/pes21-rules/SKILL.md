---
name: pes21-rules
description: The PES 2021 Option Studio rule book - the standing rules (invariants) every change to this app must keep, from the option file as the benchmark to the PES 2021 game database limits (IDs, file formats, name lengths, squad size, rating ranges), seasons, the World Cup, imports, exports and the health check. Read it before changing index.html, server.py or any importer, exporter, health check or Claude-update code in this repo, before answering how the studio should behave, and whenever the user states a new general rule ("make this a rule", "from now on the app should…") so it gets added here.
---

# PES 2021 Option Studio: rule book

These are the standing rules of the app, collected from the user's decisions. A change that breaks one is a bug, even if it
looks sensible on its own. When code and a rule disagree, the rule wins: fix the code, and look for other places with the same
mistake (search for the field or function involved, not just the line you were sent to).

## Adding a rule

When the user states something as a general rule, or corrects the app in a way that should hold everywhere:
1. Add it under the right heading below, in the same shape: the rule in one or two plain sentences, then **Why** (the user's
   reason, with the date) and **Where** (the functions or places that enforce it, so the next person can check them).
2. Change the code so it holds everywhere, not only where it was noticed.
3. Commit the rule book with the change. Keep rules short; if one replaces an older rule, edit the old one instead of adding a
   contradiction.

---

## The top rule: what doesn't work in the game is not accepted in the app

**The app never accepts a change that does nothing, or the wrong thing, in PES 2021.** No button, field or choice is offered
for it; it is not explained away with a note or a warning. When a test shows the game ignores or refuses something, the app
stops offering it everywhere, and offers the way that does work instead. When a test hasn't settled it, it goes to
`docs/GAME_TESTS.md` and the app follows the answer. This rule comes before every other rule in this book. *Why:* 2026-11-22,
the user: "don't fix the wording, whatever doesn't work in the game must not be accepted in the app. make this the top rule."

Examples already in the app: a team changes league only by taking a free code of that league (*Change competition*, the
Competitions → *Add or remove teams* page, the team's info tab, Health check → *Teams without a league*; never by filing it
under another competition, which the game ignores, tests 17 to 57). A Live Update, Claude or import batch never moves a team
either: its "Competition" change goes to Process and Review only when it is the league of the team's code (or a cup, for a
team in no league); any other is left out and named in the batch's notes (`batchFromData`, `leagueNo`); a licensed team's name can't be edited (tests 58 to 60);
a team or competition the game always keeps can't be deleted; a competition is "in the game" only with a usable slot
(tests 21 to 23). *Where:* `teamMoveWhy`, `teamMoveTargets`, `teamMoveTo`, `teamFileUnder`, `leagueFreeCodes` (app-boot.js),
`ACT.teamComp`, `ctLeagueOthers` (app-pages.js), `nlPlace` (app-sources-fixes.js).

### The ledger of game rules

**Every rule about what PES 2021 lets a file change is one row of the ledger, `js/app-ledger.js`, and nowhere else** (the
user, 7 December 2026: "the tag 'fixed by PES' must come from a shared ledger that collects all game rules and apply the
rules when needed. that ledger is also the driver for 'what can change' page"). A row says who it covers (a kind of
competition, one league of the game, one team code, or a sign read from the option file's team files), what it is about,
the answer (can change, cannot, not tested, kept by the studio, does not apply) and why (the test or the user's words,
with the date). The most specific row wins: a team's, then its league's, then a sign, then its kind's. The *Fixed by
PES* tag, the locks on the pages, what the export leaves to the game and the *What can change* page read it through
`nameFixedMap` (app-game-files.js) and `gameRule` (app-boot.js). To add or change a game rule, add or change a row with
its why; never keep a game rule in a list of its own. Rules that are not "can X change for Y" keep their own code and are
named in `LEDGER_ELSEWHERE`. Moved in on 7 December 2026 with no answer changed (818 teams, 75 competitions and 686 team
codes compared before and after): the user's table by kind of 2 December, the league results (Colombian league, Thai
League), the single teams (Arsenal, Manchester United, FC Barcelona, Inter, AC Milan) and the crest sign.

**The tag and the lock ask the same question** (`ledgerTeam`, through `gameRule`): the team's own row, then its league's,
then the row for a team the game keeps the name of, then its kind's, then the row for every team. Before, the tag read the
crest sign and the lock read the table by kind, and they disagreed for 50 teams. Changed by this on 7 December 2026, and
by nothing else (the same comparison): the 28 AFC Champions League teams are name-locked (the user, asked whether a
file can change their names: "No, game keeps them"; the table of 3 December had a tick); the 20 Colombian league teams'
names are no longer locked (22 November: one took a new name); Inter and AC Milan's name and crest are no longer locked.
Rows added the same day from the game tests: a team the game keeps the name of keeps its short name and manager name and
takes a stadium name, rival teams, banners and a team sheet; Arsenal, Manchester United and FC Barcelona keep their home
ground; every other team takes colours, rivals, banners, a team sheet, sponsor boards and kit pictures. The team page
locks *Short name* and *Stadium* from these rows (`infoTab`). The *What can change* page lists every such row with its
reason under the table (`ledgerNotesHTML`). Detailed Settings asks the ledger for every section too (`tdLock`): colours through the
sign row for a file that leaves its strips to the game, the team sheet, rival teams and banners through `gameRule`.

**The ledger is edited in the studio** (the user, 7 December 2026: "make the ledger editable from the studio in game codes
page"). Game codes → *What can change* → *The ledger of game rules*: every row has its answer (Can change, Cannot, Not
tested yet) and its reason to change; a rule can be added for one league or one team; a league's or team's row can be
removed and put back; the marks of the table by kind are edited in a grid; *Put the whole ledger back as it ships* drops
every edit. An edit applies at once to the tags, the locks, the export and the page. A rule needs its reason: an empty
one is refused. The rows in `js/app-ledger.js` are the ledger as it ships (`LEDGER_BASE`); your edits are kept in the
project, `settings.ledgerEdits`, by the row's key (who|what), and `LEDGER` is always the two together (`ledgerSync`). The
two sign rows are switches: while a sign's row says Cannot, the sign counts. A rule the user states in chat is still added
to the file, so it ships with the studio. *Where:* `ledgerSync`, `ledgerEdit`, `ledgerKey` (app-ledger.js);
`ledgerNotesHTML`, `CH.lgSet`, `CH.lgWhy`, `ACT.lgAdd`, `ACT.lgDel`, `ACT.lgBack`, `ACT.lgBackAll` (app-boot.js).

### In the game, or not: one rule

**A team or competition is in the game when it holds a confirmed game ID, and not in the game when it holds none. There
is nothing in between** (the user, 7 December 2026: "the rule is any change that renders a file with no confirmed game ID
is not in-the-game. the ID must be removed from the file, it should be that simple. when it's given an ID the system
writes it in the file. no other rules apply. no other types of any kind").
- A confirmed game ID is a code the game has (`codePlaced`): for a team, one of the game's team codes or the option
  file's, or one set on Game codes; for a competition, a code with a usable slot.
- An ID that is not confirmed is **taken off its holder as soon as it is seen** (`codeSweep`): a team code neither list
  has, a code marked *Not in my game* on Game codes, a competition code with no usable slot. The file then has no game ID.
  The sweep says what it did, is in the history, never runs before the game's code lists are read, and never strips more
  than a fifth of the holders at once.
- One tag, **Not in the game**, with *Give a game ID*. Nothing is written to the game for such a file; when Game codes
  gives it a confirmed ID, the next export writes that ID into its file.
- The mark *Not in my game* on a code is about the game's list of codes, not a kind of team: a team holding the code
  loses it.
- The export option *Leave out files not in the game* is gone: there is nothing to choose.
*Where:* `codePlaced`, `compPlaced`, `placeTag`, `codeSweep`, `ACT.codeNIG` (app-boot.js), `ofPlan`, `ofInGameOnly`
(app-option-file.js).

### Never a made-up ID

**New team codes do not exist, and an eFootball number is never a game ID: tested** (`docs/GAME_TESTS.md` 55 and 56, 11
December 2026, console on `WEPES.zip` alone). A team file on a code no team of the game has is refused ("prohibited"):
5661, above every club code, and 4039, a gap in the game's list, without and with players; and the game has no option to
create or copy a team. A player written on the eFootball number another club's player holds (117068) took that player
from his club (O'HIGGINS went from 31 to 30). A player written on an eFootball number no option-file team holds (175377)
was accepted and showed by name, in one test of one player: it does not open the lock, because whether the game's own
database holds that number is not known. A created player in the game goes to a list of created players and cannot be put
in a team, so the game exports no file of one (54).

**THE LOCK ON NEW IDs** (2026-11-25, the user: "make sure the app never offers or creates new IDs till we test this
thoroughly"). Until `docs/GAME_TESTS.md` 25 has been run in the game and its result is written here, the studio **never
offers and never writes a player under an ID no game file already holds**: not an ID a source gave him (eFootball's),
not an edit ID, not a number of its own. A team file lists only players a game file holds, his own record or a free one
he was given (*Allocate free IDs*); anyone else is left out and named in the notes. The options that could do
otherwise are not shown and are ignored if a saved setting has them on: *Also write players no game file has* (Export
Option File; Partial Export follows it) and *Use their real game ID*. The switch is `NEW_IDS_TESTED` in
`js/app-game-files.js` (false); it is set to true only when test 25 has passed and this rule says which IDs work. No
new feature may add another way round it. *Evidence so far (2026-11-26):* a downloaded league imported on top of the
option file brought 81 players on created IDs the option file had no record for, and all showed by name
(`docs/GAME_TESTS.md` 25). That is another maker's file, not the studio's test: the lock stays until the five points
listed there are tested. Where the text below speaks of writing a player under his real game ID, read
it as locked.

**The studio never gives anything an ID it made up**, a team code, a competition code or slot, or a player's game ID
(2026-11-22, the user: "the system must never give a made up ID for anything"). An ID comes from the game: the option
file's files, PES 2021's team and slot lists, the code book (codes freed by a team, competition or player that left), or
one you choose on Game codes. A record without one **stays without one** ("no code", "no game ID") and is not written to
a game file until it gets a real one: a player through *Allocate free IDs* (his own record, then his code's, then his
league's, then any free one, `pcPlanMake`), a team through a free code (Game codes, *Change competition*), a
competition through the add-competition flow or Game codes. When none is free the studio says so and offers *Make room*;
it never falls back to a number of its own. IDs the studio made up before this rule (players in 0x40080000–0x400EFFFF
with no game record) were cleared once on 2026-11-22 (22 in the test project) and are read as no ID (`pcRealId`). A
number a source gives (eFootball's player ID) is not made up, but is not known to be the game's either (`docs/GAME_TESTS.md`
5a): it is written only with *Use their real game ID* ticked. *Where:* `assignIds`, `genTeamFile`, `genCompFile`,
`needsCompFile` (app-images.js), `TED.build` (app-game-files.js); `newPid` and `randomFree` are gone.

**An 8-digit player ID is the game's only when the base option file holds it** (game test 36, 2026-11-30; the user: "make
the app fix them when imported into the system"). An option file imported on top of the base one (a source package: the
Roshn Saudi League) can list players on IDs of 10,000,000 up to bit 30, the size of eFootball's IDs. The game refused AL
ETTIFAQ with them ("This Data includes players who cannot be imported") and took the same file without them. So such an
ID that only a source package holds is read as no game ID, wherever it came from (an import, a rebuild): the player takes
a free ID the game has by himself, as any new player does (or, at export, his own record in the option file when one has
his name), and a team file still listing one is written again, never copied, without him if he has none. Nothing to press.
The export check flags such a player as Must fix. *Where:* `basePidSet`, `notGamePid`, `pcGame`, `teamPlayersFor`, `nfSame`
(app-game-files.js), `autoFreeIds` (app-boot.js), `ofPlan` (app-option-file.js), `eight_digit_ids` (check_export.py).

### Player IDs and Make room need an option file, at both ends

**Giving a player an ID, and making room for players, work only with an option file, and the app says so whenever it
matters** (2026-11-25, the user: "make room for players or assigning new ID for players will not work without importing an
option file. make that known whenever its needed"). Two things, both said in the app:
1. **In the studio:** a player's ID is the ID of a record in a team file. A project with no option file (and no imported
   team file) has no ID to give and nothing to free, so every command that gives an ID or makes room stops with "This needs
   an option file… import yours first (Import / Export → Import Option File)" instead of doing nothing.
2. **In the game:** an ID given in the studio, or room made by deleting a team or competition, is only in the studio until
   the option file is exported and imported in PES 2021. Every such command says so after it changed something, Make room
   says it at the top of its window, and the note when new players take free IDs by themselves says it too.
Any new command that gives player IDs or frees them goes through the same check and note. *Where:* `pcNoFileWhy`,
`PC_GAME_NOTE`, `pcIdSig` and the wrapper around `ACT.pcGive`, `pcAllocAll`, `pcGiveAll`, `pcFileApply`, `pcRowApply`,
`pcRoomOpen`, `roomAlloc` (app-boot.js); `autoFreeIds`.

---

## 1. Working on the repo

- **Commit and push straight to `main`.** No branches or pull requests. Every push redeploys the site (Cloud Build → Cloud Run),
  so run the checks first: `python check.py` (every Python file compiles, every `js/app-*.js` passes Node's syntax check,
  `index.html` loads them all with `js/app-boot.js` last).
- **The studio's code is `js/app-*.js`, one program** (`app-comp-add.js`, adding a competition, came on 2026-11-22; `app-admin.js`, the admin's reference pages, on 2026-11-25). `index.html` holds the page and loads them in order; they
  share one global scope, and a later file may wrap what an earlier one defined, so the order is part of the program. Code
  that runs while a file loads (a `const x=f()`, a wrapper block) can use only its own file and earlier ones; anything
  called later can use everything. Nothing is drawn before every file has loaded (`APP_READY`, set by boot). The server
  sends these files with `no-cache`, so a new version never runs with an old part. *Why:* 2026-11-22, the user chose to
  split the one script into modules.
- **The data side has its own rules: `docs/DATABASE_RULES.md`** (what is stored, how competitions, teams, players, managers,
  stadiums, sponsors and images link, IDs, saving, building, exporting and deleting). Deleting a record removes every link
  to it (`dropTeam`, `unlinkImages`); a cup copy links to its league club by id (`sameAsId`).
- **Never commit option files or anything in `data/`.** Packages live in the bucket or `data/optionfiles/`.
- **Style comes from the design-system tokens** (CSS variables), not hard-coded colours. *Where:* the `:root` tokens in `index.html`.
- **The logo** (the user's design, 2026-11-21): three stacked option-file folders, light blue at the back to the app's
  blue at the front, with rounded corners; on the front folder the back of a white shirt in real proportions (gold collar,
  cuffs and nape crest, number 10). The wordmark is "PES2021" drawn as wide heavy shapes ("PES" in the text colour,
  "2021" in the accent blue) and a blue pill reading "Option Studio". The number and letters are paths, not text, so
  they look the same everywhere. *Where:* the top bar (`.tb-logo`, `.tb-word`, `.tb-pill`) and `assets/favicon.svg`.
- **Tick boxes and option buttons are one size everywhere, 16 × 16, and never shrink** when the window is narrow. Don't size
  one in a page's own style. *Why:* 2026-11-20, the user: some tick marks shrank in a tight window. *Where:* the
  `input[type=checkbox],input[type=radio]` rule in `index.html`.

## 2. The option file is the benchmark

- **The option file the project is built from is what is installed in the game.** Once it is loaded, every question about "what
  the game has" is answered from it: which team sits at a game ID, its name, its files and images. PES's own default teams and
  slot names are never referenced. A hand-typed "replaces" name is ignored while an option file is in use.
  *Why:* 2026-11-17, the health check asked for "which default PES team" 377 teams replace, although every one came from the
  loaded option file. *Where:* `inGameTeam(t)` and `inGameComp(c)` in `index.html` (option-file `.ted` `origName` at the team's
  game ID, the `.ced`'s own name); used by the health check's "Teams in the game", the team and competition forms, the
  league arrangement guide and the Update Sheet. Teams the option file lacks are new clubs with their own team files, not a problem.
- **Every export uses one folder layout** (the user, 2026-11-23: "not only partial export, everywhere in the system"). Inside
  `WEPES/` there is a folder per competition, `<competition code> <name>/`, holding its competition file and its logo. Inside that,
  there is a folder per team, `<team code> <name>/`, holding its team file(s) and every picture that file names, beside it
  `stadium/` and `sponsors/`.
  - A team is written once, under its league; a national team goes under the World Cup.
  - Files for people go in `_Read me/`, beside `WEPES/`: notes, the Update Sheet, data, `CHANGES.txt` and extras.
  - **No empty folder is ever made**: a folder exists only when a file goes in it.
  - File names never change, because the game links files by the names inside team and competition files.
  - **The option file's own first-level folders sit above the competitions, and pictures sit beside the file that names
    them** (the user, 12 December 2026: "the first level of numbered folder is important... the order it reads them most
    probably come from the folders order. let's just add one more folder layer on top (in wepes folder) of the leagues
    level and put the leagues into each folder as per the wepes.zip file. remove the image type folders and keep all images
    in the same folder as the .ted and .ced files"). So `WEPES/<1 to 7>/<competition>/<team>/`. A league's folder goes in
    the folder most of its teams' codes have their option-file file in; a competition with no team folder goes where the
    option file has its competition file; one the option file has neither for goes in the last folder, and the plan's
    notes name it. An option file with no folder level above its files gives no extra level. No `images/<type>/` and no
    `Logo/` in a game export. **This is a test, not a tested fact about the game** (`docs/GAME_TESTS.md` 61): the full
    export of 12 December, imported in one go, lost crests, logos and the 18 Roshn teams, while `WEPES.zip` imports whole.
    *Where:* `ofFolderParts`, `ofRefPart`, `ofPlan`.
  - Export Option File writes every team and competition by its code in this layout too (one file per code; before 12 December 2026 without the numbered folders: with one file per
    code, import order decides nothing).
  - Partial Export writes this layout too, with the same names: it is Export Option File's plan of the teams and
    competitions picked (no stages or batches since 2026-12-03; see the rule below).
  - The update file holds `update.json`, with `<competition>/<team>/images/emblems/` and `<competition>/Logo/` beside it.
  - *Where:* `compFolder`, `teamFolder`, `teamCompOf` and `IMG_FOLDER` (app-core.js); `ofPlan`; `pxPlan`;
    `revUpdateZip`.
- **Partial Export is Export Option File for the teams and competitions you pick** (the user, 2026-12-03: "partial
  export must use the exact same process as exporting option file, including renaming the exported files and folder
  structure. see what else is missing."). The selection goes through the same plan (`ofPlan` with `opt.only`, mode
  First install: the complete set for what is picked) and the same writer (`ofWrite`), so every file has the path, name
  and bytes First install gives it: team files `<team code>.ted`, competition files `<code>.ced`, images under the names
  their files give, option-file files fetched byte for byte, a team under its league's folder even when the league isn't
  picked, a cup copy written once on its league copy. The Export Option File options (*Also write new files created by
  you*, *Leave out files not in the game*, kit size) apply to it. What it adds, under `_Read me/` only: README (steps,
  team-info files, notes, the file list), the Update Sheet, the CSVs and the Extras page's files. Ticks under *What goes
  in* only leave whole kinds of files out of the plan (nothing is built differently), and the notes name the images left
  out that the game doesn't have yet. Gone with the old engine: stages and batches, its own image names
  (`E_000101.png`…), leaving out images the option file has, per-file ticks, the connection check (the export check
  script reads the files the game's way), and setting the baseline after a download for a project without an option
  file. **It records nothing**: no waiting export, no install marks, no baseline; confirming a partial set would replace
  what the game has for every code it doesn't hold and rebase the whole project on it, so Changes only keeps these
  teams until an Export Option File export is confirmed. *Where:* `pxPlan`, `pxScope`, `pxReadme`, `ACT.pxCheck`,
  `ACT.pxGo` (app-option-file.js), `ofPlan` (`opt.only`), `ofWrite` (`plan.partial`), `VIEWS.export`.
- **An option file is files and their links, never folders** (the user, 2026-11-23: "Option File export must not track
  installs by the option file's own paths, only using code. Baseline option file must not include folders in the first
  place. The system only reads files and their links").
  - Only team files and competition files are read, with the images they name, found by name anywhere in the option file.
    Folders, parts and USB folders are never looked at. A file no game file names is not read.
  - **One team per team code, one competition per competition code.** When one option file has two files for a code, the
    last by file name is used (the game reads files ticked together in file-name order, the last one winning). Health check
    → *Two files for one team code* lists them, and your pick is read at once and on every rebuild (`settings.ofPick`).
  - **One picture per image name.** When one option file has two pictures for a name, the first found is used. Health check
    → *Two pictures for one image name* lists them: tick one and press *Keep selected* (2026-12-08, the user: "change the
    command to 'keep selected' and delete the other image file"). The other picture is deleted from the project, not from
    the option file (packages are read-only): `settings.ofImgDrop[ref]` marks it, `ofImgOf` and `ofImgClashes` never use or
    list it again (never every picture of a name), image records that showed it show the kept one, and the mark is kept
    through a rebuild from the same baseline. Asks first; brought back in Settings → Hidden and remembered. *Where:*
    `ofImgLive`, `ofImgOf`, `ofImgClashes` (app-option-file.js), `ACT.ofPickImg` (app-health.js), `HID_KINDS` `ofimgdrop`.
    Each row names the teams and competitions whose file names the image, and under each picture the team whose file
    sits in its folder, else the folder it is stored in (the user, the same day: "also add the team name for each
    file"; `ofPicWho`).
  - **Installs are tracked by code and image name only** (`settings.ofInstalled`: teams and competitions by code, images by
    name).
  - Nothing reads meaning from where a file sits; `o:<package>|<where>` only fetches its bytes.
  - *Where:* `ofRead`, `ofPickOf`, `ofImgOf`, `ofBuild`, `ofPlan`, `ofApplyInstall`; docs/DATABASE_RULES.md 5a.
- **Files and images are named by code** (the user, 2026-11-23).
  - Every export writes `<team code>.ted` and `<competition code>.ced`, in the competition and team folders.
  - A new image is named by type and number: `E` crest, `K` kit, `M` manager, `S` stadium, `P` board, `C` logo, then 4
    digits from 0000. It takes the next free number, kept once given.
  - *Make a coded copy* turns an option file into one with no folders, named this way: images numbered in the order of the
    original files, and the team and competition files naming the new names. That copy becomes the baseline.
  - In PES the coded names are all new, so delete the imported images before installing it.
  - The game's own leagues have no known competition code (no file names one), so their folders carry the name only: never
    a made-up code.
  - *Where:* `ofCodedCopy`, `ofNewCode`, `ofImgCode`, `ofPlan`, `pxPlan`; docs/DATABASE_RULES.md 5b.- **Option files imported since are read again on every rebuild** (the user, 2026-11-23: "redesign the system so in
  rebuilds imported option files as well").
  - Team and competition files installed through Import files (or sent to Process and Review), with the images they name,
    are kept as a package marked `source`, which is never the site's baseline (`settings.ofSources`, in order).
  - Before a rebuild, the codes their teams and competitions hold now are noted (`ofSourceCodes`).
  - A rebuild reads the base option file, then each source in order. A later file for a code replaces an earlier one, and a
    later picture replaces an earlier one of the same name, as importing it into the game does. A team left without a code
    isn't read.
  - Anything else changed in the studio is not kept by a rebuild, and the start-over warning says so.
  - *Where:* `impSourceCapture`, `impKeepSource`, `ofSourceCodes`, `startFresh`, `finishFresh`, `optionfile.py`
    (`kind: "source"`).
- **Exports reproduce the option file's files, name for name, as one USB folder** (in the layout above). *First install*
  writes every team and competition by its code, with the images their files name. *Changes only* writes what differs from
  what the game has, code by code and image name by image name, with `CHANGES.txt` in `_Read me/`, which also lists the codes
  no longer exported. A team or competition you didn't edit goes out byte for byte; deleted ones are left out. **One
  exception: a team file the option file has broken** (a squad place with no entry, a player listed twice, a place the
  squad list leaves out) **is written again by every export**, from the project's players, edited or not (2026-11-29, the
  user: "ACTUALLY repair the files"; `ofBadCodes`, marked `|rebuilt`, so a confirmed install doesn't write it again). *Why:*
  2026-11-18, the user: "this must be one export, either in full or only changes". *Where:* `ofPlan`, `ofChangesText`.
- **Images no game file names are not read** (2026-11-23, replaces the "images named by no file" list and its *Allocate*
  fix): the option file is files and their links, so an image nothing names is not part of it.
- **A team file never goes out without the pictures it names.** *Changes only* writes a changed team's crest, kits,
  manager photo, stadium and board pictures beside its file even when the game already has them; a team that is not
  written again sends none. *Why:* game test 48, 7 December 2026: HAMBURGER SV's own file with five colour bytes changed,
  imported with no image file in the folder, left the team without crest and kits (the user: "No, pictures gone"). A test
  or restore set of team files carries their image files too. With the files beside the team file the pictures came
  back (HAMBURGER SV, SOUTH AFRICA; the same day, steps 2 and 3). *Where:* `ofPlan` (`imgOut`,
  `hold`).
- **A competition file goes out with its logo picture too**, for the same reason as a team's pictures: on 3 December
  2026 a league's logo was gone after its file was imported alone, and on 7 December it stayed with the picture in the
  import (`docs/GAME_TESTS.md` 32). *Where:* `ofPlan` (`chold`).
- **Handing a picture back to the game works** (game test 7, 7 December 2026): a crest (number 0xFFFF, no name, mark off),
  a kit (blank header and name) and a sponsor board (blank name) each showed the game's own picture, with the team's
  other pictures still there.
- **A sponsor board is written with its name, a number and two marks** (game test 50, 7 December 2026; the user set
  boards in the game and exported OLIMPIA to compare). A name alone, or a name and a number, did not show; with bits 5
  and 6 of byte 113 as well it showed on three teams that had no boards. The number (4 bytes at 116, 120, 124) goes
  with the picture: the one the option file gives that picture name, else one of the studio's own above every number in
  use, kept per name (`settings.spNums`). One picture can be the board of many teams (the user: "we should be able to
  use one image for multiple teams"; LDU QUITO took OLIMPIA's three boards). A board handed back loses its number, and
  the marks go when the team has no board left. The teams of the option file that name boards without a number show
  none in the game. **They are not repaired by themselves: Health check lists them and offers the repair** (the user, 7
  December 2026: "don't repair them, make the system health check them and offer a repair"): Option files → *Sponsor
  boards the game does not show* (Should fix), *Repair* per team and *Repair all*. The repair is `team.det.spFix`: at
  export the missing numbers and the two marks are written over the team's own file and nothing else (`TED.detWrite`,
  through `TED.detPatch` for an untouched team); it is in the history and can be undone. Only a board with no number is
  listed, which is what the game was seen not to show; a file with numbers and one mark is not judged. *Where:*
  `spNumFor`, `SP_NUM`, the `TED.build` wrapper, `spBroken`, `spBrokenHTML`, `ACT.spFix`, `ACT.spFixAll`
  (app-images.js), `X['x:spnum']` (app-health.js).
- **A team fixed by PES keeps its short name and manager name; its stadium name follows its file** (game test 17, 7
  December 2026, Liga Argentina). The team page locks *Short name* with *Team name* (`infoTab`).
- **A player on a placeholder ID of a downloaded package is refused** (game test 46, 7 December 2026: FRANCISCO TRINCÃO on
  64906, an empty record in the Roshn package's file; refused alone, with and without the player whose callname is
  that number). Since that day the ID of a nameless record that only a source package holds is no game ID, whatever its
  size (the user: "yes, fix it"): the player is treated as one on an 8-digit ID is (see "An 8-digit player ID is the
  game's only when the base option file holds it"). The export check flags it as Must fix when given the package with
  `--source`. *Where:* `placeholderPidSet`, `notGamePid` (app-game-files.js), `placeholder_ids` (check_export.py).
- **What Health check hid or picked belongs to the baseline option file** (the user, 7 December 2026: "i'd rather keep all
  hide settings linked to the option file used in the session. a new option file, or a rebased version must start with
  nothing hidden"). Deleted team files, *Use this file* picks for teams, competitions and pictures, and files given
  another code come along when the project is built again from the same baseline; built from another one, none do.
  Option files imported on top do not change this: the settings follow the baseline. *Where:* `startFresh`
  (`keep.base`), `finishFresh` (app-jobs.js).
- **Two option files never share a name** (the user, 7 December 2026: "don't allow a same name. make the system change it
  if is"). An option file is told apart by its name and size, so an upload or a coded copy whose name is taken gets the
  date added, then a number, and never replaces the one already there. *Where:* `_free_name`, `upload_part`,
  `save_upload`, the coded copy (optionfile.py).
- **Two files for one team code are a Must fix, in three kinds, each with its own offer** (the user, 7 December 2026:
  "make subgroups"; "those are all a must fix"). Health check → Option files:
  - *The same file twice* (the files are byte for byte one file): **Delete all duplicates**, or one at a time.
  - *An older and a newer file* (one team, two squads): **Delete the older versions**. The newer file is the one the
    option file's ZIP dates later (`mt` in the package manifest), which is often not the file in use: the last by file
    name was the older one for 6 of the 10 pairs of the WEPES option file. Where the dates are the same the file in use
    is kept. A team being read from the older file is read again from the newer.
  - *Two different teams* (their names differ): a code is one place of one league of the game, so both are teams of
    that league whatever folder the maker filed them in, and the game can have one. The team not in use is offered **a
    free code of that league**; when none is free, **to be deleted**, or **to replace another team of the league**,
    which is deleted with its file. A file given another code is read at that code from then on, rebuilds included
    (`settings.ofFileCode`, by the file's reference). **The offers follow the pool rules** (the user, 12 December 2026:
    "make sure it offers the right alternative based on the new rules"): when the code is a pool's and the file carries
    a country of another continent, no code of that pool and no team of it to replace is offered, the row says the game
    refuses it there, and it is offered a free code of its own continent's pool (*Send … to …*) or to be deleted; a
    team whose league has no free code is offered its continent's pool too. A file's continent is its country number's
    (the national team with that number in the option files); a number no national team has stops nothing
    (`ofFileCont`, `ofContPool`).
  All ask first, take a snapshot and are in the history. The option file itself is never changed. *Where:* `ofTwoKind`,
  `ofTwoNewer`, `ofTwoSameHTML`, `ofTwoVerHTML`, `ofTwoDiffHTML`, `ACT.ofDupAll`, `ACT.ofOlderAll`, `ofOtherPlace`
  (app-health.js); `ofRead` (`mt`, `ofFileCode`); `optionfile.py` (manifest `mt`).
- **A code is part of what was installed.** *Changes only* writes a team or competition again when its code changed since the
  last confirmed install, not only when its data did: a new club or league confirmed once with a code the game refused, then
  given a game code on Game codes, must go out again. *Why:* 2026-11-19, the user's changes export held 510 option-file team
  files and none of the added teams or competitions. *Where:* `ofSig`, `ofCSig` (data, code and image names), `ofCompHash`
  (a slot set on Game codes), in `ofPlan`.
- **The export options sit together above both export boxes and apply to both.** *Also write new files created by you* (the
  project's teams and competitions the option file doesn't have), *Leave out files not in the game* and *Also write
  players no game file has* are one "Options" card; neither box has an option of its own. Changing one works both First install and Changes
  only out again (plan, size estimates, file-set status). *Why:* 2026-11-20, the user: the first sat inside the First
  install box although it also decides what Changes only writes. *Where:* `VIEWS.optionfile`, `ofOptSet`.
- **Leave out files not in the game** (export option, ticked unless unticked; 2026-11-29, the user: "add the option to leave
  out files that the project does not include as in-the-game, and make it ticked by default"). Ticked, both exports leave
  out every team and competition the project shows as "No place in the game" (`placeTag`: `codePlaced` for a team,
  `compPlaced` for a competition), with the images only they would write; a team "In the game in <another league>" is in
  the game. It is judged on the project's own team and competition, before the relay's view. Teams and competitions with
  no code or kept out of the game were never exported and stay so. *Check the file set* and *Check the changes* adapt to
  it (the user, the same day): the checked result names what it left out on its own line, the notes and the Overview's
  *Changes to export* say so, and a code a confirmed install holds that is now left out is listed as no longer exported
  (CHANGES.txt gives it as a reason). A team's place needs the game's team list and the baseline read; until then no
  team is left out by it and the notes say so (`ofPlaceReady`). Unticked, the export is as before. *Where:*
  `ofInGameOnly`, `ofPlaceReady`, `skip.notGame` and `left` in `ofPlan`, `ofPlanHTML`, `tocStatus`,
  `settings.ofInGameOnly`.
- **An export that can't be saved says so, and on this computer there is always a way to save.** When the studio runs from
  this computer, both export boxes have *Save on this computer*: the studio's own server writes the files as a folder
  (`LOCAL_EXPORT_DIR` in `.env`, else `data/exports/`; a new folder each time, never over an earlier export). It is the way
  to save where the browser can't open a save dialog (the browser pane inside the Claude app). It does not exist on the
  website. A save dialog that was closed or could not open ends with "Nothing was saved…", never silently. Reading a
  package file and writing a file are each tried again (7 tries over a minute) when the connection drops, and the local
  server queues 128 connections, not Python's default 5, which had stopped a 526-file export at file 383. *Why:*
  2026-11-20, the user could not save an export from the local test app. *Where:* `ofWrite` (`how==='local'`),
  `LOCAL_SAVE`, `ofFetchRetry`, `server.py` (`_local_api`, `request_queue_size`).
- **The export never leaves a team or competition out silently.** Its notes name every added team or competition that is not
  written and why: the *Also write new files created by you* option is off, it has no place in the game and *Leave out
  files not in the game* is ticked, it is unchanged since the confirmed install, it has no competition file, or it has no
  slot. *Why:* 2026-11-19, the user imported a changes export
  with none of the added teams or competitions and nothing said so. *Where:* `skip` in `ofPlan`.
- **The baseline moves only when the user confirms PES imported the export**, through two warnings; writing an export never
  records the install by itself, and the previous option file stays the baseline until then. *Why:* 2026-11-18, the user.
  *Where:* `ofSetPending`, `ACT.ofConfirm`, `ofApplyInstall`, `ofPendingHTML`.
- **Changes only can be exported again and again until the import is confirmed**, and each export holds every change since the
  confirmed baseline (it replaces the one waiting before it). **Confirming rebases the whole project** on that export: the
  install marks of every team and competition it wrote (a First install: all of them) *and* the project's baseline snapshot,
  which is the project as it was exported. With no edits since, Changes only, Summary and Partial Export's "changed since the
  baseline" then show nothing; edits made after the export stay changes, and the confirmation says how many. A Partial Export
  never moves the baseline and records nothing (no waiting export, no install marks; since 2026-12-03 for every project,
  with or without an option file). *Why:* 2026-11-22, the user. *Where:* `ofSetPending`
  (`p.snap`), `ofMarks`, `ACT.ofConfirm`, `ofDropSnap`, `ACT.pxGo`.
- **Game codes: every competition and team sits at a code** (competition ID, team ID). The *Game codes* page (menu), tabs
  Competitions and Teams, is one table: **Code · In PES · In Option File · Your Update · [Apply]**.
  - *In PES*: what PES 2021 has at that code (team codes: PES Master's list, with the league). *In Option File*: what the installed option
    file's own team or competition file puts there, read from the baseline (`settings.baseline`), never the session, so a club or
    competition deleted or moved in the studio still shows; the baseline's codes count as in the game (2026-11-19, the user;
    `codeOptBase`, `placeSets`). *Your Update*: who holds the code in the studio now.
  - *Your Update* is a list: the holder now, *— Free —*, and every competition or team **without a place in the game** (no
    code, or a code the game doesn't have). Choosing another shows that row's **Apply**; applying gives it the code (`codeSet`,
    written into its file at export: team ID at 80 and in the squad block, competition ID at 80; a league folder given a code gets
    a competition file) and the one that held it loses it (`noCode`: not exported, never given a made-up code), so it shows in
    every list until it gets another. *— Free —* takes the code from its holder. A snapshot is taken first; undo from history.
  - **A competition that loses its slot asks: keep or delete.** Applying another competition (or *— Free —*) on a slot its
    holder had asks what happens to the old competition and its league clubs. *Keep them*: the competition, its clubs, their
    players and images stay in the studio with no code (`noCode`, `parked`: kept out of the game), are left out of every export
    and of the health check, and can be given codes again. *Delete them*: the competition, its clubs (and their cup copies),
    players and images are deleted (a snapshot first). The World Cup can only be kept. *Why:* 2026-11-19, the user.
    *Where:* `codeLoseAsk`, `codeRetire`, `ACT.codeRowApply`.
  - **Deleting a competition on the Competitions page asks the same question**: *Delete everything* (the competition, its
    teams, their players and images) or *Competition only* (its teams stay, in no competition), or Cancel. A snapshot is
    taken first. **Whatever is deleted leaves its place free**: the competition's slot, the team codes and their image
    names go into the code book (also when one team is deleted on the Teams page), and the deleted teams' file paths stay
    there so their players' codes stay readable as free player codes after the baseline moves (`pcFileList`). The World Cup
    can't be deleted. *Why:* 2026-11-19, the user. *Where:* `ACT.delComp`, `codeRetire`, `ACT.delTeam`, `codeRecord`.
  - **Free codes keep their image names.** Only a code the game has can be free: a made-up code (no place in the game) that
    a record gives up is just dropped (2026-11-19, the user). Whenever a record loses a code the game has, the code and the image file names the game has
    there (its own file's, or those it had taken over) go into the code book (`settings.codeBook`, `codeRecord`), so they
    outlive the record, kept or deleted. A code no record holds is a *free code*: the *Free codes* tab lists them (code, PES
    team, freed from, image names) with *Give it to*; the Teams and Competitions tabs tag them "free code", and *Allocate a
    slot* lists them first. A club or competition given a free code writes **all** its images under those names at those paths
    at export (`codeImgName`, falling back to the code book); an option-file club given another code than its own file's is
    exported like a new club under the new code's names (`codeMoved`), so two clubs never write the same image name; its old
    code becomes a free code.
  - **Only the code and the image names are reused, never the old file.** The file of a team or competition that lost or
    moved its code is left out of the export: ignored when kept out of the game, removed with the record when deleted. It is
    never listed to delete (the game can't delete a team or competition file; it keeps it until a file with that code
    overwrites it). The code's new holder writes its own file under a new name, with the code inside and the code's image
    names. The code book keeps the old holder's file paths (`files`). *Why:* 2026-11-19, the user. *Where:* `codeRecord`,
    `ofPlan` (`codeGone`). *Why:* 2026-11-19, the user; a later redesign will name images in a logical sequence instead of by
    team. *Where:* `codeBook`, `codeAvail`, `codeFreeHTML`, `codeMoved`, `ofPlan`, `pkgName`.
  - A find box, and on Teams a competition filter (codes whose club, now or in the option file, plays in that competition); the
    line above the table names what has no place in the game.
  - **The app shows only the number that matters, never the word "Code" in the trees:** a team's code, a competition's slot
    (the game places a competition file by its slot; the files still carry code and slot as a matching pair). Trees (Project
    structure, Option file contents): "2517" for a club, "41" for a competition (opens it), "game code" for a league folder with
    no competition file, "none" without one; with "no place in the game" and *Allocate a slot* when the game doesn't have it. A
    cup copy shows its league club's code. The lists' tags read "In the game · 41" for a competition. Game codes → Competitions
    lists **Slot** (sorted by slot; codes are in the tooltips), Teams lists **Code**. *Why:* 2026-11-19, the user: "keep them as
    a matching pair but only show in the app the number that matters". *Where:* `slotOf`, `shownNo`, `tocTeamId`,
    `tocCompId`, `placeTag`, `VIEWS.codes`.
  - Competitions and Teams lists tag each one "In the game · code" (a code the game knows, or one set here) or "No place in the
    game" with *Allocate a slot*, which opens Game codes (*Give a code…*).
  - File names don't carry the code: `32_Bundesliga.ced` holds competition 50 (PES 2021's fictional PEU League renamed),
    `50_FIFAWorldCup.ced` holds 34.
  - **Database diagram:** `docs/DATABASE_RULES.md` §2 shows `GAME_CODE` (built by the page, not stored), `PES2021_TEAM_LIST`
    and the `codeSet` / `noCode` fields; keep it in step with this page.
  *Why:* 2026-11-18, the user. *Where:* `VIEWS.codes`, `codeRows`, `codeUncoded`, `ACT.codeRowApply`, `codeAssign`, `placeTag`,
  `ofPlan` (`teamId`/`compId`, `noCode`).
- **The game's team groups** (the user, from the game, 2026-11-23).
  - **28 groups with allocated teams, leagues and cups.** 26 are usable as leagues. Two are usable as cup competitions: the
    AFC Champions League group and the international cup group.
  - **3 pools:** Other Teams (Europe), Other Teams (Latin America), Other Teams (Asia). They hold teams but are not
    competitions.
  - **Classic Teams** is a pool with two teams (THE LEGENDS, THE ICONS). There is no group or league called legends teams.
  - Konami League and Konami Cup are not counted. Their files, exported from the game (2026-11-24): KONAMI Cup is code 47,
    slot 37; KONAMI League is code 99, slot 86; neither names a logo. Both are in the studio's slot list (`COMP_SLOT`,
    `KNOWN_COMP_IDS`, the user, 2026-11-24: "Yes, add them"), so Game codes → Competitions shows them as free slots 37 and
    86 that a competition can be given.
  - **Every other cup has no teams of its own:** it takes the league teams, filtered by region. A cup's team list in the
    studio is never written to any file, and no team can be added to such a cup by a file.
  - The 26 leagues in the studio's code list: Premier League, Championship, LaLiga, LaLiga 2, Serie A, Serie B, Ligue 1,
    Ligue 2, Eredivisie, Liga NOS, Jupiler Pro League, 3F Superliga, Scottish Premiership, Swiss League, Russian Premier
    League, Süper Lig, Brasileirão Série A, Série B, Liga Argentina, Campeonato Chile, Liga BetPlay, CFA Super League,
    Thai League, and the three fictional PES leagues the option file renames (PEU: Bundesliga, PLA: MLS, PAS: BRI Super
    League).
  - The international cup group is not in the studio's code list yet: its name and teams are to be read from the game.
  - **Only 9 cups can be picked in the game** (the user, 2026-11-23). Every other cup is built into the game and runs by
    itself when certain leagues are played. **The studio leaves cup files as they are:** it doesn't add, remove or replace
    them on its own, and doesn't flag the built-in ones.
  - **The option file's cup files don't make cups; they retitle the game's own** (read from the 2026-27 option file,
    2026-11-24). Sydbank Pokalen (code 142, slot 129) and Thailand Champions Cup (code 165, slot 141, the game's last
    slot) are on slots the game already has, like all 54 of its competition files: the game's Danish cup and Thai super
    cup, given a title and a logo. A cup file is 852 bytes and holds no team list. Besides code (80), slot (104), title
    (114) and logo (804), only fixed fields differ between files, all copied from the game's own file for that slot:
    - 106 (2 bytes): **not fixed by the game.** In the option file it runs 0 to 57 (UEFA Champions League 0 … Thailand
      Champions Cup 57), but the same competitions exported from the game on 2026-11-24 carry other numbers (UEFA Champions
      League 47, FIFA Club World Cup 24 where the option file has 4) and KONAMI Cup and KONAMI League have 0xFFFF. So it is
      a number the file's maker set, not the game's order; leave it as the file has it.
    - 110 (2 bytes): the kind: 0x0180 for domestic cups and super cups, 0x1041 to 0x1182 for leagues, 0x0100 for UEFA's
      club cups, 0x0184 for national-team cups.
    - 108 (2 bytes): **not a country** (checked 2026-11-24 against the country numbers of all 637 team files): England's
      cups and the Championship have 711, Denmark's cup 721, the French cups 801 and 803, while team countries are below
      256 (ENGLAND 204, DENMARK 203, THAILAND 36). Read as one byte it still doesn't match (England's 199 is BULGARIA's).
      It is shared by unrelated competitions (140: Copa del Rey, KNVB Beker, Croky Cup, Swiss Cup, MLS, BRI Super League;
      22: World Cup, LaLiga Hypermotion, Piala Indonesia), so it is more likely a presentation setting (ball, stadium or
      broadcast style); not known.
    - 112 (2 bytes): not known (national-team cups 0x02e0 to 0x03e0, club competitions 0x0060 to 0x01e2).
    So the cup runs by itself with the teams of the league on its region (3F Superliga for 142, the Thai League for 165).
    **A competition file carries no country and no league.** The game knows a competition only by its slot (with its code),
    and which country, league and teams go with that slot is the game's own data. The file's name means nothing: the user's
    exports `Zirrat.ced` and `Ztuff.ced` are Turkey's cups only because they hold slots 120 and 121 (checked 2026-11-24:
    their byte 108, 203, is also the Africa Cup of Nations' and the Colombian cups').
    Which league is not in the file: game test 27.
  - **The three Other Teams pools don't show up as leagues in the game, and the studio shows them as pools:** a Pools filter on
    Competitions, a Pools section in the trees, "Pool" on their cards. Their clubs are in a pool, never "without a league".
    *Where:* `OTHER_POOL_KEYS`, `isOtherPool`, `compKindLabel` (app-core.js).
  - **The FIFA World Cup goes on the international cup.** The option file's FIFA World Cup file is code 34 (slot 27), the
    code of the game's own World Cup sample (`WordCup.ced`). So it is most likely the international cup's place, renamed by
    the file: a competition's title and emblem change by its file (tested). To be confirmed in the game: question 23.
  - **Not yet done in the studio:** the AFC Champions League group is filed as a league.
  - *Where:* `assets/pes21-teams.json` (groups by code), `slotComp`, `isCupComp`; docs/GAME_TESTS.md "Already answered".
- **A team file holds the team's country: byte +14 of the team block** (team block at 80, so byte 94 of the decrypted
  file; 2 bytes, values below 256 so far). Found 2026-11-23 by comparing all 650 team files of the 2026-27 option file.
  - **The country decides which pool a team with no league lands in** (the user, 2 December 2026: "Polls will take left out
    teams that are no longer linked to a league using the country code stored in that team"). How to use it on
    purpose is `docs/GAME_TESTS.md` 42. Game test 24 (1 December 2026) changed a league team's number from 145 to 135
    and the user saw nothing change in Edit.
  - The country numbers are the game's: each national team's file carries its own (ENGLAND 204, SPAIN 236, ITALY 215,
    FRANCE 208, NETHERLANDS 224, IRELAND 214). 102 national teams name 102 numbers. A few numbers have no national team in
    the option file: 32 (most PAS league clubs: probably Indonesia), 9, 10, 21 and 38.
  - Real leagues agree with their country (Premier League and Championship 204, LaLiga and LaLiga 2 236, Serie A and B 215,
    and so on).
  - **The three fictional PES leagues don't.** Their clubs kept the countries of the PES teams whose codes they took:
    - Bundesliga (PEU) clubs show Italy, Greece, Turkey or Spain.
    - MLS (PLA) clubs show Peru, Bolivia, Brazil, Chile, Ecuador, Colombia, Paraguay, Uruguay or Venezuela.
    - BRI Super League (PAS) clubs show Iran, Japan, the UAE, Uzbekistan, Saudi Arabia and others.
    - AD CEUTA (LaLiga 2) shows Denmark.
    - A club that takes such a code, like the Saudi clubs on MLS codes, takes that country too: the studio doesn't write
      this byte (`TED.build` keeps the template's).
  - The pools and the AFC group hold clubs of many countries, each with its own (Other Teams (Europe): Italy 10, France 5,
    England 4…).
  - What the byte does in the game (the region a club is drawn from for cups, the flag shown) is game test 24.
  - *Where:* `TED.TEAM`; docs/GAME_TESTS.md question 24.
- **THE LEGENDS (2703) and THE ICONS (2704) are the teams of the game's Classic Teams pool; the studio keeps no competition
  for it** (the user, 2026-11-23: "make the system ignore the icons and the legends from teams who are not in a
  competition"; 2026-11-24: "the group (pool) is called Classic teams, hosting the icons and the legends … drop the group
  and keep the teams").
  - The teams stay, in no competition (`compId` empty). They are found by code, never by name.
  - They are never listed, counted or offered as teams in no competition or without a league; the trees, Team Files and
    the export lists show them under *Classic Teams*.
  - Exports put them in `WEPES/Classic Teams/<code> <name>/` (`teamDirComp`, `CLASSIC_POOL`).
  - The group the studio made for them on 2026-11-23 is removed from a project when the World Cup is checked
    (`ensureLegends`), and so is "Legends Teams", a competition made from nothing but the option file's folder
    "30. Legends Teams" (no file, code or league: `folderOnlyComp`); the teams leave it first. Game codes → *What can change* shows the pool as its own row, from the two teams.
  - *Where:* `GAME_NO_LEAGUE`, `gameNoLeague`, `inNoComp`, `teamDirComp` (app-core.js); `ensureLegends`
    (app-game-files.js); `codeRulesHTML` (app-boot.js).
- **A deleted team's players are free IDs, with or without a baseline snapshot** (fixed 2026-11-23: the user deleted teams and
  no free IDs showed up). Every team file of the option files counts as being in the game, read by code (`pcFileList` from
  `ofRead`). That includes teams deleted in the studio, teams that lost or changed their code, and a code's second file. So
  their players count as players the game has, and those no team now holds are free player codes. Before, a deleted team's
  file counted only through the baseline snapshot or the code book's paths, which the code-only model no longer keeps.
  Game codes → Free codes opens on the first part that has free codes (Teams, Players…), not on an empty Competitions part.- **An export never hangs, and a folder export can continue** (the user, 2026-11-23: the online download stopped at 89% and
  69% and never moved again).
  - Each file is read with a time limit (`OF_STALL_S`, 90 s). A read that stalls (no answer, or the bytes stop) is retried up
    to 7 times, and the progress bar says which file it is waiting for. Only when every try fails does the export stop,
    naming the file and the reason. A file the server says is missing (404) stops at once.
  - **Write to a folder continues where it stopped:** run it again into the same folder, and every file already there at its
    full size is kept, not read again. The size is the file's own: for a file the studio builds (a rebuilt team file, a
    resized kit, an image of yours), the bytes already made, never the option file's size. Before 2026-11-23 those were
    compared with the wrong size and written again every time. Choosing the `WEPES` folder itself works too. The progress
    says how many files were already there. Tested with a stand-in folder: stopped after 25 of 50 files, the next run wrote
    the other 25, and a third wrote none.
  - A ZIP can't be added to once it stops, so the stop message points to Write to a folder.
  - *Where:* `ofFetchBytes`, `ofContents` (its `skip` set), `ofWrite` (folder), `ACT.ofGo`.- **Fixed codes can't be changed on Game codes** (the user, 2026-11-23, from the game tests).
  - **The relay decides what is fixed** (the user, 2026-11-24: "make a relay to automatically tag them based on the What
    can change rules … also apply this automatically on editing competitions, teams, players and their assets (aka PES
    Default) based on the relay"). `gameRule(o, what)` (app-boot.js) answers for a competition or a team from the *What
    can change* table (`CR_GROUPS`): `logo`, `name`, `teams`, `nteams`, `tnames`, `temblems`, `players`, `nplayers` →
    can change, cannot, not tested, kept by the studio, does not apply. Everything below asks it, so a mark changed in the
    table changes them all; never add a lock or a tag that reads something else.
    - A competition answers from its own row. A team answers from the row of **its place in the game, its code's league**,
      never the competition the studio files it under.
    - **Only ✕ locks.** The hourglass (not tested) locks nothing.
    - **One answer per league of the game** (`nameFixedMap`, `leagueNamesFixed`): a league is fixed when at least half of
      its codes that have an option-file team file keep the game's own crest; then **every** code of that league is fixed,
      with or without a file. The Thai League has no file and is fixed by test 61. There is no "name may be fixed" any
      more: this replaces the levels 2 and 1 described under "The studio marks those codes" and "Edit only what the game
      lets change" below (`nameFixed` now answers 2 or 0). Changed by this on 2026-11-24 in the 2026-27 option file: 16 codes with no file became fixed (Monaco,
      Marseille, PSG, Lyon, Montpellier; Juventus, Lazio, Fiorentina, Roma, Atalanta, Napoli; América Mineiro; four AFC
      codes), 20 "may be" became fixed (Inter, AC Milan, Brescia, CD Nacional, Cúcuta Deportivo, 15 Thai League codes),
      18 "may be" in the two big pools became not fixed.
    - **A test on one team decides its league, before the file sign** (the user, 2026-11-25: "why is this team or any
      team in its league marked fixed? If one team can change, the whole league's teams will"). `LEAGUE_NAMES_TESTED`:
      the Colombian league is **not fixed** (Cúcuta Deportivo's place showed the option file's ATLÉTICO HUILA on 22
      November), although Santa Fe kept its name in test 30 and JUNIOR was still in the game after being deleted; the Thai
      League is fixed (test 61). Add a league there whenever a test shows one of its teams changing or keeping its name
      against the file sign.
    - **Single teams the user saw in the game come before the league's answer** (the user, 7 December 2026: "in Premier
      League, only Arsenal, Manchester United cannot edit the team name and emblem and home ground, while all other teams
      are editable. but i have two other same teams setting in other europ. the same in Laliga EA, for FC Barchalona
      only, another editable version is setting in Bundesliga. in Serie A TIM, Inter Milan and AC Milan are fully
      editable."). So in the two leagues a file can edit, the clubs PES holds a licence for (codes 100, 101, 108) keep
      the game's name, emblem and home ground; the option file carries a copy of each that can be edited, on a code of
      Other Teams (Europe) or of the Bundesliga slot. In Serie A TIM, Inter (119) and AC Milan (121) are not fixed.
      `TEAM_NAMES_TESTED` (app-game-files.js) holds these; the crest of the three fixed ones is locked as their name is
      (`gameRule`, `temblems`). Home ground is not edited in the studio for any team yet, so nothing is locked for it.
    - **The game's own team at a code** (`gameOwnTeam`: the team the option file's own file for that code holds, or one
      under the game's name) is what gets locked (`teamFixed`, `teamRuleLock`): name, delete, move, another code. A club of
      the project put on a fixed code (Kalba on Monaco's 112, Ajman on Buriram United's 1493) is not that team: it stays
      free to rename, move or delete, and its team page says which name the game will show. On Game codes its row is
      like any fixed code's: **Fixed by PES** beside the game's team, with a picker (2026-11-29, below).
    - **Editing:** competition name and logo (`compNameLock`, `compLogoLock` via `compRuleLock`); team name (`infoTab`);
      players: no add, edit or remove where *Players* is ✕, no add or remove where *Number of players* is ✕
      (`ACT.addPlayer`, `editPlayer`, `delPlayer`, `savePlayer`); crest: not chosen or designed where *Team emblems* is ✕,
      and the slot shows **PES default** (`ofOwnSlot`).
    - **Imports, Live Update and Claude updates** (2026-11-25, the user: "do them"): all are applied by `applyBatch`
      (Process and Review's Apply, Apply all, Install). A change the relay forbids (a team's name or crest, a
      competition's name, short name or logo, a player added, removed, moved or edited) is left out and counted; the
      toast says how many, and the rest of the batch goes in. Fixes made straight from the health check, and reading or
      rebuilding from an option file, do not pass through it.
    - **The export arranges files; it does not apply the marks** (2026-12-03, the user: "exporting shouldn't handle the
      fixing, only file arrangement"). Until then both exports asked `ruleView` and silently left out a crest, or wrote
      the old name, where a mark is ✕. Now they write what the project holds, and say so in the export's notes when the
      project still holds something the game keeps. The project is put right by a command: Game codes → *What can
      change* shows "N teams or competitions in the project hold a name or crest the game keeps for itself" with
      **Leave these to the game…** (`ruleKept`, `ACT.ruleGiveBack`): it lists them, asks, takes a snapshot, clears the
      crest link or puts the game's name back, and is one entry in the change history. The pictures stay in the image
      library. No crest or logo is drawn again for a team or competition whose mark is ✕ (`needsCrest`, `needsLogo`).
      Checked on the test project, 3 December: with 13 such teams the export differs from the one before only in those
      13 crests and team files; after the command it is the same, file for file; undo brings the 13 back.
    - **The editor refuses what a team file cannot hold** (2026-12-03): a player is not added or moved to a team that
      already has 40, the team a player is moved to is asked for its *Players* marks as well as the team he leaves, and
      *Save & next* is asked like *Save* (`ACT.savePlayer`, `ACT.peStep` wrappers in app-boot.js).
    - **Still done by the export, and why** (3 December 2026; the user wants these moved into the data too):
      - Which game record each player is written from is worked out at every export (`teamPlayersFor`): a player on an
        ID the game refuses is written under the game's own entry for him, a player with no link is matched by name in
        his team's file. On the real project of 28 November that is 51 players on refused IDs in 24 teams. Storing those
        links when a team is saved was tried on 3 December and taken out again: run beside *Allocate free IDs* it left
        one club with 8 players whose records another club's players had been given.
      - Players no game file has are left out of their team's file and named in the notes (31 teams on that project).
      - A team file the option file has broken is written again (the 4 national teams).
      - **The player code book was being wiped, and that is what made the squad check and the *free IDs* step differ from
        one start to the next** (found and fixed 3 December 2026). The code book says, for every player given an ID, which
        file his record is in; its player part is stored apart from the settings (`pbook-0` … `pbook-23`).
        - *Boot saved the settings before the code book was loaded.* The clean-up of 29 November (`sqFix`) called
          `saveSettings` one line before `pbookLoad`, with the player part still empty in memory: 24 empty parts were
          written over the stored ones. The project worked until the next start, then every player ever given an ID
          looked like a player with none (0 entries instead of 1,646 on the project of 28 November). **Rule: nothing saves
          the settings before `pbookLoad` has run** (`PB_READY` in app-core.js; boot loads the code book first).
        - *Loading a project (restore, transfer) never wrote the code book to the new storage* (`xferImport`: `pbookLoad`
          marked every part as already stored). Fixed: every part is written, and the file names in the code book follow the
          files to their new place.
        - *A lost code book is put together again* (`pbookHeal`, once after the game files are read): the player carries
          the ID and the game files say which file holds it. Only missing entries are added (1,629 of 1,646 came back on the
          test copy; the rest sit in files that did not load there).
        - Also closed the same day: a team file that failed to load is no longer read as "no record" (`GF_READ_FAILS`,
          `NOFILE_FAIL`, `pcAllRead`), and a player the studio already gave a record is never given another.
        - Checked: with the fixes, two starts in a row give the same code book and the same squad-check list.
      - **The automatic *free IDs* step stays switched off** (`AUTO_FREE_IDS` false in app-boot.js) until it has been seen
        to give the same result on repeated starts of a clean project; the test copy has five team files that do not load,
        and the step rightly does nothing while a game file is unread. *Allocate free IDs* in the health check works when
        pressed. This sets aside "a new player takes a free ID by himself" (30 November) until then.
    - **A competition slot is fixed by its own row** (2026-11-25): the World Cup's, and any competition whose *Which
      teams* is ✕ (`codeFixedWhy`). Whether a competition can be deleted is still `compLockWhy` (it holds one of the game's
      fixed teams).
    - The tag on Game codes reads **Fixed by PES** (2026-11-28, the user; was "fixed"), once per row. On Teams it sits
      in *In PES*, beside the game's team (2026-11-29); on Competitions it stays in *Your Update*.
  - **A fixed league carries the tag too** (2026-11-28, the user: "I don't see a tag beside the leagues that are
    fixed. check the relay"). `compFixedWhy(c)` is the relay's answer for a competition (`gameRule(c,'teams')` ✕, or the
    World Cup), with or without a slot. The fixed leagues are the game's own (Serie A, Ligue 1: no competition file,
    no slot), so no table listed them: Game codes → Competitions now lists the game's own leagues under the slots
    (slot "—", no picker), each **Fixed by PES** or "its teams can be replaced" (Liga BetPlay); they count in the
    Fixed by PES filter. The same tag (`compFixedTag`) is beside the competition on What can change and on the
    Competitions page (`placeTag`). The Competitions table waits for the team files like the Teams table.
  - **Fixed team codes:** a code the game keeps under its own name (a licensed team: `nameFixed` 2, tests 58 to 60; JUNIOR,
    22 November). It is never freed into the code book and never chosen by the studio on its own (the automatic team
    file, Make room, suggestions), but **you can give it on Game codes → Teams** (2026-11-29, the user: "the fixed teams
    should not stop me from giving their codes to teams without codes. Move the fixed by PES tag to the teams and allow
    the code select"): every fixed row has a picker and Apply, and *Files with no Codes* offers the fixed codes of the
    team's league that no one holds, after the free ones and never suggested ("fixed by PES: the team plays under this
    name"). Apply asks once (`codeFixedAsk`): the game keeps its name at that code, the team given it plays under that
    name with its own players, and the team holding it loses it. Competition slots stay as they are.
    When the team holding or chosen for a fixed code is not the game's own (by name), *Your Update* says so under the
    picker with a red tag (`t-rem`), **Mismatch** (hover: "In the game <team> plays as <PES name>: PES keeps that name
    at this code, with its own players"), and the tag follows the picker as you choose (2026-11-29, the user: "add a
    comment to the update column whenever there is a difference between teams that are fixed by PES and the selected
    team", then "replace the comment with a red tag" and "give it a normal tag theme. Just put one statement. Mismatch"; `fxNote`, `fxTag`). The Teams tab's *Which codes*
    filter has **Mismatch (N)** for those rows (2026-11-29, the user: "add mismatched rows to the filter"; `isMis`).
    **A mismatch is judged by name only, the same test as the health check's *Name in the game*** (`fxNameDiffers`: not the
    same name, a name score under 0.6, not the same words), never by whose team file the club holds: the option file's own
    file for Brescia's 187 holds COMO 1907, and the game still shows Brescia (2026-11-29, the user: "why is it not in game
    codes as mismatch?"). So Mismatch and *Name in the game*'s "the game fixes that team's name" rows are the same clubs.
    That's 438 codes in the 2026-27 option file, the national teams included.
  - **Fixed competition slots:** a slot held by a competition that can't lose it (the World Cup; a competition holding a
    licensed team).
  - Fixed competition slots keep no picker and no Apply, and the Apply actions refuse them. Fixed team codes: see above.
  - **A fixed code is never a free code** (2026-11-28, the user): `codeFreeAll` leaves it out, so it is not listed on
    Free codes, not counted in "N free" or in the tab's count, and not offered to a team with no code, also when its
    holder was deleted (Monaco's 112, PSG's 114 and six more were listed as free).
  - **The table filters** (2026-11-28): *Which codes* is Free / Fixed by PES / All, with the count of each, on Teams
    (opens on Free) and Competitions (opens on All). The competition filter lists only competitions that have teams and
    keeps the codes of that competition's league in the game (`codeInComp`: a team's league is its code; the World
    Cup's are the national teams' codes) plus the codes its teams hold, so free and fixed codes of the league show too.
    Free codes → Teams has the same filter and offers a code only to teams of its league (`codeLeagueOk`), and the
    tab's count is the sum of its four tables, free player codes included.
  - Until the option file's team files are read no code is known to be fixed, so the team tables wait
    (`codeFixWaitHTML`): a fixed code never shows as free, with a picker, for a moment.
  - *Where:* `codeFixedWhy`, `FIXED_TAG`, `codeInComp`, `codeFreeAll` (app-boot.js); `codeKindHTML`, `codeFreeHTML`, `ACT.codeGive`, `ACT.codeRowApply`,
    `ACT.codeFileApply`, `ACT.codeApply2`.- **A game league takes its teams by their codes, whatever the studio files them under** (the user, tested 2026-11-23:
  "the fixed league will read the team file code regardless what league you put it in in the system"). AMÉRICA DE CALI
  (1257) and JUNIOR (2285) are in Liga BetPlay in the game although PES Master's list of team codes has neither. **The game
  is the authority on which league a code belongs to; the list in `assets/pes21-teams.json` only mirrors it.** A code the
  game shows in a league that the list misses is added to the list with where it came from (`"from"`, the test). After
  that, the only option-file codes the list has no league for are THE LEGENDS (2703) and THE ICONS (2704), which have none.
  *Where:* `assets/pes21-teams.json`, `slotLeagueOf`; docs/GAME_TESTS.md question 22.
- **Competitions come from game files; a club is in its team slot's league. The option file's folders decide nothing.**
  A competition is a competition file (.ced), or one of the game's own leagues (no file: `gameLeague`, the PES 2021 league
  key). An option-file club is placed in the league of its team slot in the game (`assets/pes21-teams.json`, PES Master), the
  way the game itself places it; a competition file stands for a game league by its code (`LEAGUE_OF_CODE`), and a game league
  without one gets a competition named after it (`LEAGUE_NAME`). National teams join the World Cup; a club whose slot PES 2021
  doesn't list (The Legends, The Icons …) gets none. Folders are still where the export writes a team's files. A project built
  while folders decided was moved once, with a snapshot (`settings.slotLeagues`): clubs the folders placed went to their slot's
  league, clubs you had moved yourself stayed, and folder-only competitions left empty were removed. *Why:* 2026-11-21, the
  user: "make the system ignore the folders completely", choosing the team slot over the folders' season line-up (Coventry
  City is in the Championship, where its slot is). Three leagues the folders had split in two were merged, and cups and
  play-offs read as leagues were marked as cups (`CUP_RE`: play-offs, Schaal, Piala, Ascenso). *Where:* `slotLeagueOf`,
  `slotComp`, `LEAGUE_OF_CODE`, `LEAGUE_NAME`, the build (`ofBuild`) and the one-time move after `extBoot`.
- **Leagues in the game are arranged by hand: Edit → Competition Structure.** Competition files hold no team lists, and a team
  file keeps its club's own team slot, which PES 2021 places in a league; importing never moves a club between leagues. Any
  club can be moved to any league in the studio, and the studio lists the moves to make in the game, league by league
  ("Competition Structure in the game" on Import / Export → Summary and in the health check, on the team's competitions
  dialog, and in CHANGES.txt). Since clubs start in their slot's league, the list holds only the moves you make. *Why:*
  2026-11-18, the user. *Where:* `csPlan`, `slotGuideHTML`, `csMoveNote`, `csText`.
- **Never copy package images** into browser storage or baselines; refer to them as `o:<package>|<path>`. *Where:* `ofRef`, `ofBuild`.
- **An option file is full or partial, and a project is built only from a full one** (the user, 8 December 2026:
  "identify the partial and full option files in import option file page, so that you don't rebuild the system from a
  partial option file").
  - **Told by what is inside, never by the name**: a full option file holds 300 or more team files (`FULL_MIN_TEAMS`); a
    partial one fewer (a league, a few teams, an update with none). One imported on top of a project (`kind: "source"`) is
    always partial, and so is one whose ZIP cannot be read. Measured that day on the nine stored option files: the full
    ones hold 553 to 679 team files, the partial ones 0 to 28. The counts are read once from the ZIP's list of files and
    kept on the package's registry entry (`teds`, `ceds`).
  - **Import Option File tags every stored option file Full or Partial**, with its team and competition file counts and,
    for a partial one, the reason. Only a full one has *Build the project from it*, *Make a coded copy* and *Make it the
    site baseline*; a partial one points to *Add to Option file*. An upload says which kind it was added as.
  - **The guard is in the command, not only on the button**: `startFresh` refuses a partial option file whatever asked
    for it, and the server never gives a partial one as the site's baseline (`baseline`) nor accepts one (`set_baseline`).
  - **Partial option files imported since are still read on every rebuild** (`ofSources`): that rule is unchanged.
  - **Settings → Start from scratch is one button that opens a choice** (the same day: "show a popup of a list of all
    stored full option files to choose from"): every stored full option file, with *in use* and *site
    baseline* marked, and *Start empty*. Partial ones are not listed (the popup says how many there are). Nothing is
    deleted by the popup: a pick goes on to the build command, which shows the risk and asks for the tick (`askRisk`). A
    visitor who is not signed in is offered the site's option file only.
  - *Where:* `is_full`, `_count`, `_counted`, `packages`, `baseline`, `set_baseline` (optionfile.py); `ofKindTag`,
    `ofPartialWhy`, `ofNotFullWhy`, `VIEWS.optionfile` (app-option-file.js); `startFresh` (app-jobs.js); `ACT.startOver`,
    `ACT.soPick` (app-settings.js).
- **Building from an option file starts over with a clean slate.** The site's baseline and a user's own upload alike: the
  whole project is deleted first (teams, competitions, images, snapshots, review queue, history, stored files and the
  `pes21.*` lookup caches; online through `POST /api/wipe`, which keeps the account's own uploaded option files), the page
  reloads empty, and the option file is the only source. Nothing of the old project is kept or merged; `ofBuild` refuses
  a project that still has teams. The user is warned first when there is anything to lose. *Why:* 2026-11-18, the user
  ruled out merging with cached data. *Where:* `startFresh`, `wipeProject`, `finishFresh`, `cloud.wipe_project`.

## 3. Game files, names and IDs

- **Any file name works for any file type.** Files are tied together only by the names inside team (`.ted`) and competition
  (`.ced`) files. Never decide what a file is from its own name or folder when a game file names it; name and folder guesses are
  a fallback for loose images only. *Where:* the importer (`Import links files by the names inside the game files`).
- **Every team and competition has its own game file** (imported, option-file or generated). Real files always win over
  generated ones: re-importing a real file replaces the generated one and its IDs.
- **Nothing has ID 0.** A team without a free slot gets a random unused number in PES 2021's team range; a competition a random
  unused competition number; a player without a game ID a random unused edit-player ID (bit 30 set).
- **A cup copy of a club shares its league copy's team ID, player IDs and file**; it has no file of its own.
- **Pool leagues are leagues, not cups** (2026-11-21). AFC Champions League and the game's "other teams" pools
  (`afc-champions-league`, `other-teams-asia`, `other-european-teams`, `other-teams-latin-america`) are leagues of their own;
  every club in them is its own team at its own slot, and having clubs that also play in a domestic league is the norm. A
  competition with a `gameLeague` is never a cup (`isCupComp`). When a pool club has a namesake in a league the game does not
  have (one added to the option file, e.g. a Saudi league), the health check (More checks → "Cup copies of league clubs")
  offers **Update from …**: the pool club takes the league club's details, kits, crest and squad, and each copied player takes
  a code of his own (a player is in one club only), the pool club's own codes first, then free ones. Names must match word for
  word ("Al", "FC"-type suffixes and a country word aside); clubs of the game's own leagues are PES's own distinct clubs
  (Guaraní/Guarani, PSG/Paris FC, Manchester United/City) and are never paired (`poolTwins`).
- **Add to Option file has three ways to apply, and no more** (the user, 2026-11-26): *Only add what is missing* (the default: nothing you have changes), *Replace what I have* (values from the files overwrite yours, for everything set to Update), and *Install as new* (every team file becomes a new team with all its players; no team or player of the same name is looked for, when the changes are worked out, shown or applied: `_asNew` → `notSame`). Install as new changes nothing you have; a player who is also in another team is added again on the same game ID and the Health check lists him under shared game IDs. "Fill missing values" is gone (a saved `fill` reads as `add`).
- **Import defaults to "Only add what's missing"** and says what happened to every file added; changes go to Review first.

## 4. The PES 2021 game database: limits and formats

These are the game's own limits. Data that breaks them is cut, rejected or misread by the game, so the studio clamps or
flags it before export instead of writing it as is. *Where:* `TED`, `CED`, `GF` (file formats), `normPlayer` (player values),
`healthIssues` (what the health check flags), `genTeamFile` / `genCompFile` (IDs), `TED.build` / `CED.build` on export, and the export check script (pes21-export-check).

### IDs
- **Team IDs** (4 bytes, team-file offset 80, repeated in the squad block at 756). Real clubs keep PES 2021's own ID; an option
  file's own slots are adopted (Arsenal 2517, Man Utd 4077, Bayern 4938 …). A team without one takes a **free slot**: never one
  the option file or another team uses; national teams only national slots; fictional leagues first (`pas-league`, `peu-league`,
  `pla-league`), then leagues the project doesn't use, classic teams last (`assets/pes21-teams.json`, from PES Master). If none
  is free, a random unused number in the team range, which has **no place in the game** (below). *Where:* `freeTeamSlot`, `usedTeamSlots`.
- **Competition IDs** are small: the option file uses 1–165. A new one without a game competition's code gets a random unused
  number up to 199 (`COMP_ID_MAX`), which has no place in the game and isn't exported (below).
- **The game only overwrites; it never adds a team or a competition.** Import Team and Import Competition put a file on a
  team or competition the game already has. A team file with a code the game doesn't have is refused: "This data cannot be
  imported. Either the team to import data to does not exist, or editing the team is prohibited" (PS5 test 6, team 9101 with
  18 existing players and no gaps). A new club or league
  therefore always takes the code of one the game has (Game codes → Allocate a slot), and that team or competition is replaced.
  Both exports leave out every team whose code isn't a game team's (`codePlaced`) while *Leave out files not in the game*
  is ticked (the default), and name it; unticked, they write it and say so. They always leave out every competition file
  whose code isn't a game competition's. *Why:* 2026-11-19, the user's PS5 test: 8 teams with codes 9101–9108 and their players
  never appeared, and the competition with code 188 landed on the Premier League.
- **A competition file's slot index goes with its code.** The game finds a competition by the 2-byte slot index at 104, not by
  the code at 80; each code has its own slot (Premier League 17 → 9, World Cup 34 → 27, Bundesliga 50 → 39; slots 1–141, all
  held). Writing a code always writes its slot (`cedSetCode`), and no competition file is written whose code and slot don't
  belong together, or whose code the game doesn't have (`cedProblem`, in `CED.build` and both exports): a file with a
  template's slot would overwrite that template's competition. The slots come from the site option file's competition files
  (`COMP_SLOT`), the built-in files and any other option file's own files (`compSlots`). Team files have no such index: a team
  is found by its code alone. *Why:* 2026-11-19, a new league built on the built-in Premier League file (slot 9) replaced the
  Premier League's logo in the game. *Where:* `CED.SLOT`, `COMP_SLOT`, `compSlots`, `cedSetCode`, `cedProblemD`.
  - **A team file names its own team code in six places, and a change of code writes all six** (2026-12-03, the user's import
    of the ADNOC Pro League: every team file, built on the generic template, was refused, "doesn't exist or prohibited", and
    SHARJAH and other AFC clubs changed instead). All 679 team files of the option file agree: the team block (80), the squad
    block (756), the tactics block (1040), three team references at 128, 132 and 136 (code × 16384 plus a small number), and
    each kit record that is set (1668 + 132 × kit, same form). The studio wrote only 80 and 756, so the files still named
    SHARJAH (71212). *Where:* `tedSetTeamId` (every `TED.build` with `teamId`), `tedTeamIdOff`; the export check's "Team file
    names another team inside".
    Every club's stored file follows on its own (2026-12-03, the user: "make any created updated or imported team do the
    same. make sure this also happens within the competition update we fixed earlier, and when applying a new code for a team
    in Game Codes page"): each save of a club, and one pass after the project loads, writes its file again at its code
    (`teamFileToCode` through the save hook, `tfcSoon`); an option-file club keeps its own file's code.
    Health check → Game IDs → *Team files naming another team* lists, as **Must fix**, a club whose stored file is written
    for another code or names another team inside, with **Fix** (2026-12-03, the user: "add this as a sub group to health
    check game codes group, as a must fix"). Rows stay only while a file waits or could not be written (`tfcIssues`,
    `ACT.tfcFix`, problem key `tfcoff`).
  - **A file the studio made is made again when its code changes** (`needsCompFile`, 2026-11-24). ADNOC Pro League's file
    was made on 2026-11-20, before made-up codes were banned: code 194, which the game doesn't have, so `cedSetCode` found no
    slot for it and the built-in template's slot 9 (the Premier League's) stayed. Game codes later gave the league code 55
    (PIALA INDONESIA's place, slot 44). The export already wrote 55 and slot 44, but the stored file kept 194 and slot 9.
  - **A team code can be marked "Not in my game"** (2026-12-03, the user: "add it"). The game's team list (pesmaster) and the
    option file named 2496 and 2497 (NEW YORK RED BULLS and TORONTO), which the user's PES 2021 does not have: every file on
    them was refused ("doesn't exist"), even the option file's own, so SHABAB AL AHLI DUBAI and SHARJAH never came in, and
    DC UNITED (2694) and MINNESOTA UNITED (2695) stayed in the league. A marked code is never offered as a free code and is no
    place in the game (export and health check treat a team on it as not in the game); the mark can be taken off. Only the
    user marks a code (the user, the same day: "don't mark the codes"); the studio never marks one on its own.
    *Where:* `notInGame`, `ACT.codeNIG`, `settings.notInGame`, `codeFreeAll`, `placeSets`.
  - **A team file names only pictures the club has; no picture means no name** (2026-12-03, the user: "why does the system add
    a reference to an image that does not exist?"). The studio named M_, S_ and P1-3_ pictures for every file it made, and
    exports kept a stale crest, manager or stadium name from an imported file: 11 such names in the ADNOC Pro League export,
    34 in the Roshn one. Now a name is written only for a picture the club holds; otherwise the name is cleared (an
    option-file club keeps its own names). *Where:* `teamFileNames`, the `clearImgs` of `genTeamFile` and `ofPlan`.
  - **No picture: only the name is cleared; the default image code stays** (2026-12-03, the user: "there is a code for default
    images. the default image code must stay"). The crest number (88) and stadium number (92) keep the starting file's value
    when the club has no crest or stadium picture; the stadium was 0 only because a stadium picture name was written without a
    picture. *Where:* `clearImgs` 'emblemName' in `TED.build`.
  - **A file built on a built-in template gets a manager of its own** (2026-12-03, the user: "make the system set one at
    random"): drawn from the managers of the option file's team files whose code no team holds now, the same one for the same
    club every time; never one a club in the game has. The template's own (SHARJAH's 102246) is no longer written.
    *Where:* `freeCoachFor`, `TED.build` `coachId` (bytes 84 and 668).
  - **Similarly named teams → Copy from … writes the team data only; every code stays** (2026-12-03, the user: "only copy the
    needed parts of the file not everything else. it should update the team data and not the other codes. also the check for
    identical data tag has to be updated accordingly"). Copied: name, short name, country, stadium name, manager, formation,
    playstyle, colours, notes, each kit's colours and design (by slot), and the players' details. Kept: game code and place,
    league, team file, source IDs, kit codes, pictures (no longer deleted), and the players' IDs and records (a player both
    squads have keeps his; the others take the code's free records). Identical info compares exactly the copied parts.
    **The players are copied without game IDs** (the user, 12 December 2026: "players must be
    copied without player IDs, old players IDs will have to be freed and their names will show needing new player IDs as
    it should"): the other club's old players go, so the IDs they held are free again (no player holds them), and every
    copied player has no game ID and no record, so he is listed under Players with no game ID; none is given an ID by
    the copy, and none keeps an old player's by his name. This replaces "a player both squads have keeps his, the
    others take the code's free records" wherever this rule book still says it.
    *Where:* `SIM_COPY`, `SIM_KITKEEP`, `simKit`, `simSame`, `ACT.simCopy`.
  - **RULE: a file that was not changed stays exactly as it is, in both exports** (2026-12-03, the user: "files that were not
    changed must stay as is in both exports. make this a rule."). Export Option File and Partial Export (one engine, `ofPlan`)
    copy every team file, competition file and picture the project has not changed byte for byte from the option file: never
    rebuilt, renamed inside, re-laid out or "repaired". Only what was changed is written again.
  - **An untouched club goes out exactly as the option file has it** (2026-12-03, the user: "the system has to export the
    untouched files exactly as they were ... Keep files as they were"). A club of the option file whose data is its file's is
    copied byte for byte, also when an update only filled in a stadium name the file leaves blank (twelve AFC Champions League
    clubs, F.C. TOKYO's "Ajinomoto Stadium" among them), when the option file's own squad is broken or lists players on IDs
    only it has, and when its kits have no pictures (none is drawn for it). *Where:* `ofUntouched`, `keepFile` in `ofPlan`.
  - **A team file keeps its starting file's squad order layout and byte 14816** (2026-12-03, the user's imports). The game
    took every file written in its code's own layout and refused each written in another: MLS files (only the filled places
    listed, byte 14816 at 0) refused with all 40 places and 1 (test Y2; the files built on the SHARJAH template), AFC
    Champions League files (all 40, 1) refused with filled places and 0 (the AFC export of the evening, only the byte-for-byte
    copies came in). So TED.build lists all 40 places when the starting file did, only the filled ones otherwise, and leaves
    byte 14816 alone; with the option file's own file for the code as the starting file, that is the code's own layout.
    GAME_TESTS 44. *Where:* `TED.build` (the order table).
  - **A team file the studio makes is the option file's own file for its code** (2026-12-03, the user: "I thought you fixed
    that!", after the ADNOC Pro League's files built on the built-in SHARJAH file were refused). The code's own manager,
    stadium setting, team settings and kit records stay; the club's name, players and image names are written. Built-in
    templates only when the option file has no file for the code; a file made from one before is made again once.
    *Where:* `genTeamFile`, `ofTeamFileFor`, `teamFileStale`, `teamFileInfo`.
    The same for an option-file club given another code (`codeMoved`: AL AIN of the AFC Champions League on 2494 of the ADNOC
    Pro League, 2026-12-03): it is written from the option file's file for its new code, never its old code's file, whose
    manager the game still gives to the club there (the game kept the old club on 2494). *Where:* `teamFileInfo`,
    `ofTeamFilesWarm` (the package's file when that code's option-file club is no longer in the project).
    And in general (2026-12-03, evening: the four clubs, their AFC club's file already moved to the new code, kept that club's
    tactics, kit settings and team bytes, and still did not show): **every club's file goes out from the option file's own file
    for its code whenever the file it holds is not that one** (imported, taken over from another club, or moved), with the
    club's name, players and pictures written in. Only an option-file club on its own code keeps its own file.
    *Where:* `teamFileNotCodes`, `teamFileInfo`.
  - **A competition the studio makes is the option file's own file for its slot, with only the name and logo changed**
    (2026-12-03, the user, after comparing ADNOC Pro League and UAE President's Cup with MLS and MLS Cup: "yes, find where
    else this is needed. applying a code from free codes in game codes is one of them"). Both had been copies of the built-in
    Premier League file: the President's Cup carried a league's settings (bytes 110-111: 4161; cups have 384), and ADNOC lost
    MLS's two stages ("Primera fase", "Segunda fase") and bytes 84 and 88. `genCompFile` now starts from the file of the
    option-file competition built on that code (kept in the project with no code, or holding it), else the package's own
    file for the code (`ofRead`); the built-in template only when the option file has none. Every way a competition gets a
    code reaches it: replacing a competition (`compAddFinish`), Game codes (Free codes, *Allocate a slot*, *Give this code*),
    and any save of a competition without a file (`needsCompFile`). A file made earlier from the template is made again once
    when the option file has a file for its slot (`c.ced.base`, `c.ced.ofTried`). The exports' fallback for a competition
    with no file of its own is the same file (`compFileInfo`). What these fields do in the game is still open (question 32).
    An imported competition file (Add to Option file, a package) is rebuilt from the option file's file for its slot in the
    same way, keeping only its name and logo (2026-12-03, the user: "imported files be rebuilt from the option file's
    file"); it is kept as imported only when the option file has no file for the slot (`cedImported`, `cedOfOwn`).
- **Player IDs** (4 bytes, unsigned: 1 to 4,294,967,295, `validGameId`). Players the game has keep their real ID. Players created
  in a file are **edit players**: bit 30 or bit 31 set (0x40000000 and up; option files use 2,147,483,648 and up for their own), as
  the game gives them (`isEditId`). The studio makes them in 0x40080000–0x400EFFFF from the team and player, so every export gives
  the same player the same ID (`newPid`, `EDIT_LO`/`EDIT_HI`). Only IDs beyond 4 bytes (special eFootball cards, 11–14 digits) are
  too long for the game and cleared. An ID above 2,147,483,647 is not a special card: never clear it.
- **No ID 0, and no ID twice:** one team file per team ID (two files for one team block the export), one entry per player ID in a
  squad. A cup copy uses its league club's IDs.

### Files
- **Team file (.ted): exactly 14,820 bytes. Competition file (.ced): exactly 852 bytes.** Both have an 80-byte header (type
  0x18 team / 0x19 competition, body size at byte 8, SHA-256 of the body at 48–79) and a body masked with that hash. Always write
  them through `TED.build` / `TED.encrypt` / `CED.build` so the hash matches; never patch bytes after encrypting.
- **Text is UTF-8, zero-terminated, cut to fit its field in bytes** (accented letters take two). `TED.writeStr` trims whole
  characters. Team file: name 70 bytes (team block +104), short name 3 capital letters (+174), stadium 120 (+178, file offset 258), coach 46 (file offset 677).
  Competition file: ID at 80, name 61 bytes (60 + terminator) at 114.
- **Image names inside game files are 33-byte fields** (32 characters + terminator). Exports write plain ASCII names of at most
  31 characters, extension included (`pesName`, `PES_NAME_MAX`). Offsets: crest 503, stadium 536, sponsor boards 569/602/635,
  manager 723, kits 1766 + 132·k (1st, 2nd, GK 1st, 3rd, GK 2nd); competition emblem 804. Image names follow the ID:
  `E_/M_/K_<team id>`, `C_<comp id>`.

### Squads
- **At most 40 players per team** (40 slots of 312 bytes from 2328). Over 40 is a must-fix; the export drops the rest.
- **A playable squad needs 15 or more**, with at least one goalkeeper (none is a must-fix). One goalkeeper is acceptable in the game: the health check never asks for a second.
- **Shirt numbers 1–99, each once per squad** (2 bytes in the squad block); a repeated number is a must-fix.
- **A squad has no gaps.** Players fill places 1, 2, 3 … of the squad list (4-byte IDs from 760), with their records (2328 +
  312·place) and numbers (920 + 2·place) in the same order. Places 1–18 are the matchday squad (11 starters, 7 substitutes): a
  gap there makes Import Team refuse the file with "This data includes players who cannot be imported". The writer closes the
  gaps a dropped player leaves (`TED.build`). *Why:* 2026-11-19, the user's PS5 tests: of 8 rewritten clubs, the 3 whose dropped
  players left gaps in places 1–18 failed and the 5 without gaps imported; the same 3 clubs' option-file files, without gaps,
  imported; rebuilt with the gaps closed (test 5), all 3 imported.
- **Import Team only changes players the game has; it never creates one.** A team file that lists a player ID the game
  doesn't have is refused with the same message ("This data includes players who cannot be imported"). New players are made
  in the game first (Edit), then written by their IDs. *Why:* 2026-11-19, PS5 tests 2 and 6: test 6's file was the one that
  imported in test 5 plus one new edit-ID player, and it was refused. **Both exports leave out every player no game file has**
  and list them in their notes ("left out, no game file has him"); the squad closes up around them. Only with *Also write
  players no game file has* ticked (off by default: `settings.ofNewPlayers` on Import / Export → Export Option File, which Partial Export
  follows) are they written under their edit IDs, for IDs the game already has, such as unregistered players.
- **(Replaced 2026-11-23: one file per team code, see "An option file is files and their links".)** Before, a team slot's second file got the same squad as its first. The 2026-27 option file has two files for 29 team slots, 9
  with different squads (some for a different club at the same slot: Sheriff / Le Mans at 4240, Jobazavar / Charlotte at 4040,
  Schalke 04 twice, Inter Miami twice, Republic of Korea twice). Both are written with the team's data, so a player whose
  record is only in the first file is written into the second from the first file's record, never left out. *Why:*
  2026-11-19, the user's export notes still listed 7 clubs with players left out after every player had a code: all 7 were
  second files. *Where:* `teamPlayersFor` (a record missing from the file being written comes from the team's other file).
- **The export notes, the health check and Game codes give the same answer about players no game file has.** They are worked
  out with the export's own `teamPlayersFor` for every squad (a player can carry a game record link whose record no file holds,
  so the link alone proves nothing; only a club exactly as its option-file file has it is skipped: `nfSame`), in the background
  and only while Health check or Game codes is open. The health check lists them one row per player ("Players no game file
  has": Should fix, or Must fix with *Also write players no game file has* ticked, since the game then refuses the team).
  *Why:* 2026-11-19, the user's Changes only export listed 41 clubs with players left out while the health check and Game codes
  showed nothing. *Where:* `noFileScan`, `noFileOf`, `noFileFind`, `healthIssues` ("Not in the game").
- **Player codes: a player no game file has takes over the code of a player the game has that no squad uses any more.** A
  player's code is his game ID. Giving a code only sets his link to that record (`p.ted`, `p.gameId`, `p.codeSet`; the old
  values in `p.codeWas`): the export then writes him like any player a file has, over that player (name, age, height,
  position, ratings, nationality; the look stays the replaced player's until edited in the game). The export itself is not
  changed, except that a given code's record is also found once its club is gone from the studio (`settings.codeBook.player`,
  read by `recFromAnyFile`).
  - **The codes are read from the team files themselves**: the studio's and the baseline option file's, so clubs deleted
    since still count (`pcFileList`, `pcLoadAll`, `pcGame`). A team slot's second file (`t.of.copies`) is read too: the
    game imported both files, so the players only it lists are in the game (33 in the 2026-27 file: 16,775 player IDs in
    all 679 files, 16,742 in one file per team; the user, 2026-11-19). A code is **held** by the player the export writes under it
    (`pcHeld`; a squad not checked yet holds every ID its players carry, so a held code is never given away) and **free**
    otherwise. Clubs kept out of the game (`noCode`) hold nothing.
  - **Game codes → Players**, the same two tables as Teams: *Game Codes* (Code · In Option File · Your Update · Apply; free
    codes by default, *All player codes* on request) and *Players with no Codes* (Player · Team · Status · Give him a code ·
    Apply, with *Give the suggested code to all*). *Free codes* has a Players table too. *— Free —* takes a code from its
    holder; choosing a player with no code gives it to him and the old holder loses it.
  - **The suggested code** (`pcPlanMake`), in this order: his own ID when a file has it and no one uses it; for a national
    team, the record he has at his club; a free player of the same name; a free player of the team the game has at his club's
    code, same position first, then same line; then a free player of a club no longer in the game; then any free player.
    The free players of the team's own game league come after its code's and before a club no longer in the game: a
    preference only, since a player moves between clubs freely in the game (tests 1 to 5 and 11).
  - **New players take free IDs by themselves** (2026-11-22, the user: "the system must automatically use ID from free ID
    already existing in the system"). After any change that adds players (Process and Review, an import, a player added
    by hand, Live Update), every player with no game record is given a free ID by the order above, one undo step, with a
    toast; whoever is left (no free ID) shows in the health check, where *Allocate free codes* and *Make room* are. A
    player who has an ID is never given another player's; never a made-up ID. *Where:* `autoFreeIds`, `autoFreeIdsSoon`
    (app-boot.js, after `ensureGameFiles` and on any team save with a player lacking a record).
  - **A team that takes a code takes over its players**: on every Game codes command that gives a team a code, the team's
    players with no code take over the free players the game has at that code (`pcTeamTake`, the first four steps above only).
  - **A team update gives the new players the removed players' IDs** (2026-11-25, the user: "every team update replaces the
    removed players with the new ones and if more IDs needed, push the rest to players missing IDs"). After every apply that
    changes who is in a squad (Process and Review's Apply and Apply all, Import's Install), the team's players with no game
    ID take over the records the removed players left free at its code (`pcTeamTake` again), and a message says how many.
    New players beyond the IDs freed stay without one and are listed under *Players with no game ID*. It needs an option
    file loaded (no option file, no game records). *Where:* `SQ_CHANGED`, `sqTakeAfter` (`js/app-comp-add.js`).
  - **What an apply never does** (audit of 2026-11-25, the user: "make sure every database update in process and review
    follows the rules"; `applyBatch`, `js/app-claude.js`):
    - *It never moves a code.* A `gameId`/`gameSlot` change on a team or competition that already has one is left out and
      counted with what the game keeps; an empty one may be filled. A code is never typed in the review either. Codes move
      on Game codes (`codeAssign`).
    - *It never loses a transferred player.* A player another waiting batch transfers is not removed by this batch,
      whatever order the batches are applied in.
    - *It never takes a player's game ID away.* See the next rule.
  - **A transferred player is moved with his ID; a player who left with nowhere to go is offered to delete**
    (2026-12-11, the user: "players who get marked as transferred in process and review after live update must be
    transferred on spot if their new team exists, or offered to be deleted. now the app just removes the IDs").
    *What was wrong:* a source's record of a player carries no game ID (eFootball's number is kept apart, `efPid`), so
    the comparison that builds a *Transfer* row (and an *Update* row matched by name) listed "Game ID → nothing" and
    "team-file entry → nothing" among his changes, and applying emptied both: he arrived at his new team as a player
    with no game ID. *Now:*
    - **A change that would empty a player's game ID or his team-file entry is never made** (`idWipe`): it is not built
      into a batch, not shown, and not applied from a batch that was already waiting. A real ID from a game file
      (an imported team file) is still taken.
    - **A Transfer moves the player's own record**: his details, game ID, team-file entry and given-ID marks go with
      him, and the old club no longer lists him. That is the whole transfer: the export writes him in the new club's
      file from the record he has (`teamPlayersFor`), and the game moves a player to the club whose file lists him. No
      Health check step is left to do. A shirt number already taken at the new team is replaced by a free one there.
    - **Where a player who left went is looked up before the batch reaches Process and Review** (`liveLeavers`, in the
      team's Live update job; clubs only, never a national team's squad): eFootball by its own number for him, the name
      on the record checked, then the Transfermarkt data by name, age and nationality, one club left deciding (the
      order of *Find his current team*, Claude left out). Transfermarkt's answer counts only when its data for that
      club is this season's: last season's club is as likely the club he came from (Sheraldo Becker, at 1.FSV MAINZ
      05 in the October 2026 option file and at CA Osasuna in Transfermarkt's 2025/26 data), and here the answer
      becomes a ticked row, not just the order of two buttons. **His new team is in the project:** the row becomes a
      *Transfer* to it, naming the source. **It lists him already, or an update waiting for it adds him:** the row
      stays an offer to delete this entry of him, and says so. **His new team is not in the project, or no source
      says where he went:** the row is a **Delete** row that says which, and what ticked and unticked do ("Ticked: he
      is deleted from your project. Unticked: he stays at <team>").
    - **The delete is an offer the user answers in the batch.** Above the rows a notice counts those players and has
      *Keep him* / *Keep all N* (`ACT.revKeepLeft`), which unticks them; *Apply all* names the count in its question.
      The rows stay ticked to begin with, because a squad update replaces the squad and the new players take the
      leavers' IDs (the rule of 2026-11-25 above); nothing is deleted before *Apply*.
    - **A team has at most 40 players.** Transfers into a full team are tried again after the batch's own departures
      (a full squad swapping three for three is fine). One that still finds no place is not made: he stays where he
      is with his ID, the message names him, and his row stays waiting in Process and Review with the reason, to apply
      again once the team has a free place.
    - **He is never listed twice**: when the new team already has a player of his name, nothing moves.
    - **Undo puts him back.** One history entry per batch as before; undoing it takes him out of the new team first
      and then returns him to the old one (`undoEntries`). Taken in saving order, undoing a transfer lost the player.
    - **The message says what happened in counts**: "Applied 19 changes: 15 players transferred with their game IDs, 4
      players who left deleted", and names anyone not moved.
    "On the spot" is read as "at Apply": a look-up's results still change nothing until they are applied (section 10).
    Not covered yet: a Claude or imported squad looks nobody up, so its leavers are Delete rows that say no source
    knows where they went.
    - **A player the source spells differently is the same player, not one who left and one who joined** (the user,
      2026-12-12: "Yes, fix it", after a Live update of 1.FSV MAINZ 05 listed "Philipp Mwene", "Philipp Tietz" and
      "Ransford Königsdörfe" as leavers and "Phillipp Mwene", "Phillip Tietz" and "Ransford-Yeboah Königsdörffer" as
      new, and the new Mwene took another leaver's game ID). Inside a team a player is found by the same name first.
      Then, among the update's players nobody matches by name (in this team or any club) and the team's players no
      one in the update claimed, two are one player when their names are close, their ages fit when both are known,
      and no other pairing is possible on either side (two candidates = nobody is paired). He is one *Update* row
      that says "The source calls him …: taken as the same player under another spelling, so he keeps his game ID",
      with his new spelling among its changes; unticked, he stays as he is. Close means: the same first name (a
      doubled letter aside, or an initial, or a second name joined on: Ransford, Ransford-Yeboah) and the same
      surname (one letter apart, two in a long one, or cut short; with only an initial to go by, the same surname or
      one cut short); middle names may be missing but may not differ; the same words in another order (Jae-sung Lee,
      Lee Jae-sung) or split another way; and a player known by one name that is the first or last word of the other
      (Silas, Silas Katompa Mvumpa), only when both ages are known and at most two years apart, since a squad can
      hold Gabriel and Gabriel Bispo. Never paired: two players who share only a first name or only a surname
      (Philipp Mwene and Philipp Tietz, Jude and Jobe Bellingham), or different first names one letter apart (Marco
      and Mario Rossi). Applies to national teams too. `editDist`, `closeName`, `closePlayer`, `batchFromData`
      (app-claude.js).
    *Where:* `idWipe`, `batchFromData`, `itemHTML`, `revLeft`, `ACT.revKeepLeft`, `applyNote`,
    `applyBatchRun` (app-claude.js); `liveLeavers`, `runLiveTeam` (app-buckets.js); `undoEntries` (app-team-files.js);
    the *Apply all* question (app-comp-add.js).
    - *It never merges two clubs on the name alone.* A new club is the project's club of that name only when their
      countries don't say otherwise (`clubVerdict`) and you didn't answer No to "Same club?" (`it.notSame`).
    - *It never leaves a dead link.* A cup's team list keeps only teams that exist; a team whose competition doesn't exist
      is left without one (it shows under Teams without a league).
    - *Filling an existing team or competition asks the relay too* (`teamRuleLock`, `compRuleLock`): a crest, logo or
      squad the game keeps is not filled in.
    - *One history entry per batch* ("Applied: <title>"). Teams changed are saved even if an item fails, and a batch that
      failed stays waiting, with a message naming it.
  - **Live Update is the other fix for a broken team file** (2026-11-25, the user: "isn't there another way to fix the
    rest?"). A Broken team files row with a place Repair can only leave out (an ID no team file holds, an ID the option
    file's maker created, a player another club holds) or with players who have no name also has **Live Update**: the
    team's Live Update (`ACT.teamLive`, it asks with the estimate), which brings its real squad. Applying it gives the new
    players the IDs of those who left (rule above); the squad is then the project's own, and its row goes. One button and one name: it was *Find the real squad* and, for a day,
    *Update the squad*. *Where:* `ofBadHTML` (`js/app-health.js`), `sqTakeAfter`.
  - **Allocate free codes (N)** in the group's header gives every player without an ID his suggested free code at
    once (a player who has an ID is left out: see "never offered another player's ID" below) (one confirmation, a snapshot first, one undo step). **When no free code is left**, the header says so and
    **Make room** opens as a popup window, on whatever page needs it (a *Make room* button on Overview and Game codes
    whenever an option file is in use (2026-11-22, the user), a player's row, the group header,
    after allocating, after updating a pool club, after giving shared-ID players new IDs; `ACT.pcRoomOpen`); it is never a section of the page. It lists the
    teams and competitions to delete, ranked by how
    many codes each would free (the codes only its squads use): classic sides (Legends, Icons) and teams in no league
    first. Each delete asks first; the freed codes are then allocated again. The players' own clubs, national teams and
    the World Cup are never offered. *Why:* 2026-11-21, the user: auto allocate them to available numbers, and if none
    are left, ask to delete unwanted teams or competitions. *Where:* `ACT.pcAllocAll`, `pcRoomData`, `pcRoomHTML`,
    `ACT.pcRoomOpen`.
  - **Health check**: for a player with **no ID**, each row's suggested action is that code ("Take over …", "Relink his own
    record", "Use his club record"), with *Game codes* opening Players with no Codes for that club; *Apply all suggested
    actions* gives them all from one plan, so no code is given twice.
  - **A player with an ID no game file has is never offered another player's ID** (2026-11-21, the user: "you cannot suggest
    giving him a new ID. it has to be to find his team from free sources or claude, or manually allocate him"). Only his own
    record or, for a national team, the record he has at his club is suggested straight away (`pcMay`); *Allocate free IDs*
    skips him. His row's fix is **Find his team** (job `plTeam`, `runPlTeam`: eFootball by his ID, the Transfermarkt dataset
    by name, age and nationality, then Claude with web search when unsure; *Find their teams (N)* does the group). The
    answer is kept per player and season in the browser (`pfStore`) and changes nothing by itself. What the row then offers
    (`pfSug`):
    - the game has a player of his name at that team and nobody uses the record: **Link his record at …** (the only one of
      these in *Apply all suggested actions*);
    - someone is already on that record: **Replace …** or **Remove him**, the user's choice, never in bulk. Replace removes
      the other entry when it is the same man; a different player keeps his place and loses the ID;
    - the game has no record of him there, the team is not in the studio, or nobody could place him: by hand only.
    Every such row has **Move to a team** (he leaves his team and joins the one picked, with his details and ID) and, when
    nothing can be linked, **Remove him**. There is no "Pick an ID" in this group (the user, 2026-11-21); Game codes itself
    still lets any code be given by hand.
  - **"Has an ID" means an ID a game file holds a player under** (2026-11-21, the user, after a Live Update of West
    Bromwich Albion: its 25 new players, pulled from eFootball with eFootball's own IDs, were listed as "players with an
    ID"; "I expect that they show in No ID since they are new"). A number only a source gave him is not a game ID: he is
    listed under *Players with no game ID* and takes a free ID. *Transferred players: the game has them in another team's file* is left for a
    player whose ID the game does know, but whose record is in another team's file or in use by another player: that is
    why its fix is "find his team". The player under that ID must be him by name (`samePerson`): eFootball's numbers and
    the option file's can meet by chance (Callum Styles' eFootball ID is M. BROWNE's in the 2026-27 file). The typical
    case is a transfer: the game has him under his ID in his old team's file, and that team's squad still lists him. The
    row then offers **Take him from …** (his old team's entry is removed and he keeps his record at the new team) and
    **Remove him**; the team "Find his team" names decides which comes first. *Where:* `pcOwnRec`, `pcHasId`, used by `healthIssues`, `pcMay`, `ACT.pcAllocAll`.
  - **The row's commands, with no look-up needed** (2026-11-21, the user): the team listing him is known, so the row offers
    at once **Move to this team** (the transfer: his entry at the original team is removed and he keeps his game record
    here; a record nobody uses, or one a national team shares, is simply linked), **Keep in <original team>** (he is
    removed from this team) and **Find his current team** (the look-up). The look-up's answer changes no data: it puts
    *Keep in …* first when he does not play here, and adds **Move to <team>** when it names a third team of the studio.
    When the record is in his country's file, the first button reads **Keep in both teams** (and the second *Remove from
    this team*): club and country share one ID in the game, they are not copies with IDs of their own. Checked on the
    2026-27 file, 2026-11-21: 1,264 player IDs are in both a national team's file and a club's (S. COLEMAN 40283: IRELAND +
    EVERTON FC); 1,174 are in a national team's file only, because the club's file doesn't hold them. Never give the
    club entry a new ID for this: that makes two players of one man.
    **For now such a player is not in this group at all** (2026-11-21, the user: "don't include in this group the players
    that match the same national team players, unless it's a different person"): a team's player whose ID the game has
    only in a national team's file, under his name (`samePerson`), is written by the export from that record
    (`natShareRec` in `teamPlayersFor`), so he is no longer "left out". He is listed under *International teams* instead.
    Whether the game accepts this is question 1 of `docs/GAME_TESTS.md`; a copy on a new ID is to be tried later.
  - **International teams** (Information group, 2026-11-21, the user): *National players in no team* lists the players of
    a national team whose ID no team of the project uses, each with **Add to a team** (a copy on the same ID joins the
    team picked; he stays in his national team); *Added to a team from a national team* lists the team players whose ID
    the game has only in a national team's file (Open, Remove from the team). *Where:* `natLists`, `natFreeHTML`,
    `natAddHTML`, `ACT.natAdd`, `X['x:natfree']`, `X['x:natadd']`.
    "The team is not known" cannot happen here: every row is a player in some team's squad. A different player sitting on
    his record gets *Replace …* instead of *Move to this team*. This replaces the earlier "look up first" order above.
  - **Every row's suggested action runs in Apply all, for any team** (2026-11-28, later the same day, the user: "there is
    no apply suggested actions to all or find their teams"; this widens the rule below, which was for added teams only):
    *Move to this team* / *Keep in both teams* when nothing says he plays elsewhere, *Keep in <original team>* when a
    look-up says he plays there. Not in the group run: two different players on one ID (*Keep it with …*), *Move to <a
    third team>*, and a row with nothing to go by. When every player has an answer, the header offers **Find their teams
    again (N)** (`ACT.pfFindAgain`) in place of *Find their teams*. The confirmation of *Apply all suggested actions*
    stays open while it runs, its Apply button showing the progress (`ask(…, hold)`, `askDone`).
  - **The row names the club that is the conflict, never his national team** (2026-11-29, the user, Jonas Wind of
    SPORTING BRAGA: "international players can be in their league and international squad. what does VFL Wolfsburg
    have to do with anything?"). His entry was in DENMARK's file and VFL WOLFSBURG's, and the studio's VFL WOLFSBURG
    squad still listed him; the row named the first file (DENMARK) while its button named Wolfsburg. It now says: the
    game has him under the ID at <the club that still lists him in the studio, else the club file that holds him>, a
    player is in one club's squad at a time, and his national team's squad is fine (club and country share one ID).
    The keep button reads *Keep at <club> (remove from here)*.
  - **For a team added to the project, Move to this team is the suggested action and Apply all runs it** (2026-11-28, the
    user: "when a new team addition created Players the game has in another team's file, make move to this team the
    suggested action included in the apply for all automatically"). A team the option file has no team file of its own
    for (`pfNewTeam`) carries the new squad, so its players the game has elsewhere moved here: their row's *Move to this
    team* is marked (`bulk`) and *Apply all suggested actions* moves each without asking again (one confirmation for
    all, a snapshot, one history entry). Never in the group run: *Replace …* (a different player on his record), *Keep
    in both teams*, a row whose look-up says he plays elsewhere, and teams the option file has (their rows stay one by
    one). The moves of one run are all worked out before any is made, and made together at the end (fixed 2026-11-28:
    worked out one by one, each move reset who holds which record for its two teams and the next player of the team
    was refused, "11 actions started. 21 failed"). *Where:* `healthIssues`, `hcBulkList`, `ACT.hcBulk`.
  - **The section is named *Transferred players: the game has them in another team's file*, says what it is in plain
    words, and has *Transfer all*** (2026-12-08, the user: "explain this, the description fails to clarify what this is
    about. how come we don't give those players new IDs, if that fixes it?", then "rewrite the description, change the
    title to add 'transferred' and add transfer all button"). The description says: each player is in two squads under
    one game ID, mostly a transfer (this team's squad was updated, the team he left still holds his entry); a player is
    in one club's file at a time, so he is left out until one lets him go; what each command does; and why he is not
    given a new ID (he would be in the game twice, at his old team under his own ID and here under an ID with another
    player's face and details). *Transfer all (N)* in the header runs *Move to this team* for every row where it
    is the first choice: one confirmation, a snapshot, one history entry, the moves worked out
    together as in *Apply all suggested actions*. Never in it: *Keep in both teams* (club and country), *Keep it with
    …* (two different players on one ID), a row whose look-up says he plays elsewhere (a third team, or the team the game has him at) and a row with no
    move to offer. *Where:* `HC_LAYOUT`,
    `HC_WHY.notingame` / `leftout`, `PF_WHY` (app-health.js); `hcTransferList`, `ACT.hcBulk` with `data-tr` (app-images.js).
  - **Different players on one game ID have their own sub-heading and their own commands** (2026-11-28, the user:
    "different players with same ID must have its own sub heading in this section with a different set of commands. we
    offer them new IDs or free IDs. i should already have that in the health check elsewhere"). Game IDs → *Different
    players on one game ID* (`sharedid`, moved out of *Players*) lists every such pair once, with **Keep it with …** for
    each player and **Allocate free IDs** in the header. `sharedIds` now also takes the game's own player under
    the ID (the record carries his name, `pcOwnRec`) who is not linked to it because the other uses it in the studio
    (Fabio Depaoli and Luca Caldirola on 111175): the row says whose ID it is, he comes first, *Allocate free IDs*
    keeps it with him (`sharedKeeper`), and keeping it links him to the record. Such a pair is no longer a row of
    *Transferred players: the game has them in another team's file* (the entry below stays as the fallback for a holder the game files
    are not read for yet).
  - **A different player on his record is "two different players on one game ID", and the ID stays with the player the
    game has under it** (2026-11-28, the user, on Anthony Lopes of Angers SCO and Marcos Lavín of Académico de Viseu FC,
    both on 40990: "make sure this is right", "change the wording to mean that those are two different players on the
    same ID when it means that", "make sure this is not a duplicated health check"). The row says so, naming both players
    and the ID. Its first fix is **Keep it with <the game's player>** (was *Replace …*): the record carries his name, so
    the ID is his; the other player keeps his place and takes a free player ID at once (a snapshot first; with none
    left, Make room opens). The second is *Remove from this team*, never *Keep in <the other player's team>*: that team
    is not his. It is never part of *Apply all*. The pair is listed once: when both are linked to the record and so are
    a row under *Different players on one game ID*, this row is left out. The sub-group *Players the game has in another
    team's file* is under **Game IDs** (moved from Player details). *Where:* `healthIssues`, `ACT.pfReplace`, `HC_LAYOUT`.
  - **A working button shows it is working, and a long run shows its progress in the button** (2026-11-28, the user: "add
    a waiting circle to the button when applying anything … better yet, make apply button show the progress in its
    color"). Every async command's button has the waiting circle (`is-busy`, `markBusy`). A command over many items
    calls `await actProg(done,total)`: the done part of the button keeps its colour, the rest is dimmed, and the screen
    gets to draw. *Apply all suggested actions* does, and so do Process and Review's *Apply* (snapshot, batch, placing new
    clubs) and *Apply all* (snapshot, each batch, placing new clubs) (2026-11-29, the user: "apply the visual effect of the
    progress to apply button in process and review page"). *Where:* `actProg`, `progPaint` (app-core.js), `.has-prog`.
  - **A source's record at a player's game ID is his only when the name on it is his** (2026-11-28, the user: a Live update
    for missing ratings "brings information for totally different players including changing the player name"). A game ID
    is the option file's, or a free one given in the studio (*Allocate free IDs*, `pcGive`): in eFootball the
    same number can be another man's. Live update for players (`dataPlayers`) takes the eFootball record at his ID only
    when its name is his (`efNameHis`: `samePlayer` or `samePerson`); otherwise nothing is taken from that record, he is
    looked up by name in his team's eFootball squad, and he keeps his own game ID. A team's squad pull (`efDraftTeam`)
    does the same for a player whose ID was given in the studio (`codeSet`). The club look-up for *Same player in two
    clubs* reads the record by ID only under the same name check. Never rename a player from a record found by number alone.
  - **An update never changes a player's ID; eFootball's number is kept apart** (2026-12-03, the user: "make sure it does
    not change the player ID. the system can keep it if it uses this to ease the search, if not, remove it"). eFootball's
    player IDs are not PES 2021's (FRANCISCO TRINCÃO is 126673 in the option file, 64906 in eFootball). A Live update or
    squad pull writes eFootball's number to `efPid`, never to `gameId`: `efPlayer` sets only `efPid`, `efMerge` keeps the
    player's own `gameId` and team-file link. `efPid` is used only to find him again in eFootball (`efDraftTeam`,
    `dataPlayers`, the team look-ups `dpGid`) and, under the name check, to recognise his own entry in a game file
    (`pcOwnRec`). A new player from eFootball has no game ID until he is given a free one. A player an earlier update had
    given eFootball's number gets his own back when the project loads (`normPlayer`: his team-file entry's ID, else none).
    The health check's "no game ID" row offers *Allocate free IDs*, not a Live update. The one exception is *Repair the
    squad* (`sqLookUp`), where the ID is the team file's own and eFootball is only asked who he is.
  - **The studio's placeholder ID is not an ID** (2026-11-21). A created player's made-up ID (`newPid`, 0x40080000–0x400EFFFF)
    counts as no game ID everywhere the two groups are told apart (`pcRealId`, `pcHasId`): such a player is listed under
    *Players with no game ID* and takes a free ID like any other. *Why:* three players taken off a shared game ID carried
    only a placeholder and were listed as "players with an ID", which the user rightly asked about: the studio already shows
    them at their team, so what they lack is a game ID. *Where:* the "find his team" block in `index.html` (`ACT.pfFind`, `pfLink`, `pfReplace`, `pfRemove`,
    `pfMove`), `healthIssues` ("Not in the game").
  *Why:* 2026-11-19, the user: "I should be able to replace players I deleted with those players. I thought this happens
  automatically when I allocate a team on an existing code"; build it in the Game codes team-reallocation command, with a
  Players tab like Teams and Images and a recommended action per player in the health check. *Where:* the "Player codes"
  block in `index.html` (`pcGive`, `pcLose`, `pcGiveMany`), `codePlHTML`, `ACT.pcGive`, `ACT.pcGiveAll`, `ACT.pcRowApply`,
  `ACT.pcFileApply`, `ACT.pcOpen`.
- A team with no squad in the studio gets a **team-info file**, imported with *Apply player and squad data* off so the game keeps
  its own squad.
  - **Imported with the setting on, a team-info file empties the squad**: the team takes the file's name and every place
    shows "---" (game test 8, 1 December 2026: "25 places total, all show "---""). Never tell the user to import one
    with the setting on. With the setting off the user saw no change, the name included (not confirmed).

### Players
- **Name: at most 60 bytes** (61-byte field). **Shirt name: at most 16 letters** shown; it defaults to the last name in capitals.
  A changed name sets the file's "name changed" flag.
- **Too-long names are shortened the usual way** (health check "Shorten names", applied on the spot, also in "Apply all"):
  first name to its initial and the last word only (LUIGI SAN NICOLAS → L. NICOLAS); an Arabic article stays with the surname
  (FIRAS AL-BURAIKAN → F. AL-BURAIKAN); a double-barrelled surname that still doesn't fit keeps its last part
  (C. BLACKETT-TAYLOR → C. TAYLOR); a single word still too long is cut where a syllable ends, after a consonant and before a
  vowel, never inside CH/SH/TH/GH/JH/KH/PH (R. GHOOCHANNEJHAD → R. GHOOCHANN). A name over 60 bytes keeps its first and last
  words. Only the part that is too long changes. *Why:* 2026-11-17, examples given by the user. *Where:* `shortShirt`,
  `cutWord`, `shortFull`, `ACT.fixNames`.
- **Ratings 40–99** (7-bit fields; the overall override too). Weak-foot usage and accuracy 1–4, form 1–8, injury resistance 1–3,
  foot L or R.
- **Age** (6 bits; the editor allows 15–50), **height** in cm (1 byte; source data outside 140–215 is ignored), **weight** in kg
  (1 byte; outside 41–129 ignored). Empty stays empty rather than 0.
- **13 positions** (GK CB LB RB DMF CMF LMF RMF AMF LWF RWF SS CF); the registered position is always A, other playable positions
  A/B/C. Files store proficiency in two schemes (0–3 or 0–2), detected per file from the registered position (`TED.posScheme`):
  never assume one.
- **Only the game's own lists:** playing styles (21), skills (41) and COM styles (7) from `TED.STYLE` / `TED.SKILL` / `TED.COM`;
  anything else is dropped (`normPlayer`).
- **A player's appearance is shown, never written, until a game test says otherwise** (the user, 2026-11-26: "try to make sense
  of this according to the game. add it to the player edit as experimental"). The 72 bytes at 240 of his record are the game's
  appearance entry: player ID, edited parts (bits 0-3 of +4: face, hair, body, kit), boots ID (+4 bits 4-17), gloves ID
  (+4 bits 18-31), a "look taken from" player ID (+8), sleeves / socks / shirt tail (+0x14 bits 6-7, 10-11, 14), 14 body
  shapes (nibbles +0x0C to +0x12, 7 = neutral), skin colour (+0x2D, 1-6), hair and facial-hair colour (6-bit RGB at +0x35
  and +0x3D), facial-hair type, hair length, eye colour. The player editor's *Appearance* (experimental) shows them;
  `TED.build` copies the entry as it is. *Why:* the layout is community reverse engineering, checked against the option
  file but not in the game (docs/GAME_TESTS.md 31). *Where:* `TED.look`, `TED.LOOK_BODY`, `peLookFill`.
- **A team's supporter banners are shown on its info tab, read only**: four texts of 15 letters (16-byte fields at 439, 455,
  471, 487), read from the team's own file (`TED.banners`, `tfBannersFill`). A generic template's banners are another
  club's and are cleared when it is written (`TED.build`, `generic`). 118 of the 679 team files have none.

### Images
- PNG, in the same folder as the game file that names them. Sizes: crest 256 × 256, competition logo 256 × 256, manager photo
  256 × 256, kit 2048 × 2048, stadium 1024 × 512, sponsor boards 256 × 128 (`S.settings.sizes`, `kindSize`). A bigger stadium picture adds nothing: the game shows it in one place, small (the user, 2026-11-26; a downloaded league's stadium pictures ran from 529 × 292 to 1800 × 1033 and looked no better).
- **Game codes page: four tabs, the same tables in each.** Competitions and Teams each have *Game Codes* (only what the game
  has: preset slots and team codes) and *Files with no Codes* (every competition or team with none). Images has *Deleted/ignored
  images (free codes)* and *Images with no code*. *Free codes* has Competitions, Teams and Images. A code is free when no file
  holds it, whether freed on the page or never used, and every free row carries the *free code* tag. An image name is an
  image's code: free names come from codes freed on the page and from option-file images deleted or ignored in the health
  check (`settings.ofOrphan`). Apply renames an image with no code to the chosen free name: kept in `settings.imgCodes`,
  returned first by `codeImgName` so the export writes the image under it, and shown as the image's name in the library. A
  code given to a team takes its image names back from any image holding one alone. *Why:* the user, 2026-11-19.
- **An empty image box for a PES default slot says "PES default", never "none" (the logo shows it in its box, with no second tag on the competition card; 2026-11-22, the user).** The team list and header, the crest,
  manager photo and kit boxes, and the competition logos use `slotThumb(o, key, id)`, which shows the tag when the slot
  has no image and `ofOwnSlot` says the option file leaves it to the game. *Why:* 2026-11-22, the user.
- **A PES default slot is never "missing".** One test everywhere (`missCrest`, `missLogo`, `missCoach`): the Missing emblems tab,
  its count, the free sources and Claude's "fill what's missing" all leave out slots the option file leaves to the game. *Why:*
  2026-11-19, the user: Claude took the whole list, PES defaults included, and the tab said 90 where 6 were missing.
  Every way of asking for logos uses `logoWanted(x, which)` (missing / notfl / all); only *all* covers a PES default. A queued
  logo job keeps the list it was given, so it is trimmed again when the studio opens and when it runs (`logoJobTrim`): a job
  queued earlier never does the whole old list.
  - **A hand-off keeps the list it was opened with.** *Fill N missing…* on Missing emblems opens Live Update → Logos & kits
    set to exactly that list: only missing emblems, of the kind and competition shown; coaches and stadiums unticked, and a
    *Replace all* left over from an earlier run reset (it is a one-off, and asks first). *Run* shows what it will cover
    before it runs (per item, and how many PES defaults *Replace all* adds). *Why:* 2026-11-19, the user: a few missing
    images became the whole list, PES defaults included, once on Live Update. *Where:* `goArt`, `artRunTargets`,
    `artRunCount`.
  - **Kits with Claude covers only teams with a kit missing** (`missKits`: a kit slot with no image of its own that the team
    file doesn't leave to the game); *All teams* re-checks every kit, PES defaults included, only when chosen. The card shows
    the count first. *Why:* 2026-11-19, it queued all 651 teams of the 2026-27 file when 14 had a kit missing.
    *Where:* `kitTargets`, `kitCount`, `ACT.artKits`.
  - The manager photo's PES-default test reads the team file's names like the crest's (`ofGameSlot`), not only for the
    loaded package; the free-source image pull (`efImages`) uses `missCrest` / `missLogo` too.
- **PES default images (how a team file says "use the game's own").** Measured on all 679 team files of the 2026-27 option file
  (2026-11-18):
  - **Crest:** the emblem number at team block +8 (bytes 88–89) is 0xFFFF when the file names no crest (478 files) and a small
    number when it names one (201 files). The name alone isn't enough: a crest written into a default slot also sets that number.
  - **Stadium:** the number at team block +12 (bytes 92–93) is 0xFFFF with no stadium image named (631 files), a small number
    with one (48 files).
  - **Kits:** each kit has a 20-byte kit header just before its name (1746 + 132·k); a default kit is all zeros there. A kit
    written into a default slot gets the header of a working kit of the same family (outfield or goalkeeper) in that file, else
    of a built-in team file.
  - **Manager photo:** a mark and a number, found on 7 December 2026 (bit 2 of byte 676, and two bytes at 674 that are
    0xFFFF without a photo): see "A named picture carries its mark". **Sponsor boards:** no marker; the name is all.
  - The studio writes these with every rebuilt team file (`TED.build` wrapper in "PES default images"): a slot left to the game
    stays so, a slot given an image is switched off the default.
  - This matches PES 2021's edit data, where 0xFFFF in a team's emblem field means "default emblem"
    ([Rigged Wiki](https://implyingrigged.info/wiki/Pro_Evolution_Soccer_2021/Edit_file)).
- **Not every name has a file, and not every file has a name.** In the 2026-27 file, 144 names in team files point to images it
  doesn't include (left over from earlier versions: the game keeps imported images by name, so they show only for someone who
  still has them), and 590 images are named by no team or competition file (alternate kits, press-room boards, stadium and
  manager images for teams whose file names none). The health check offers the related file for a missing name (same club
  folder, same kind and kit slot, closest name: *Relink*) and a free slot for an unnamed image (*Allocate*), and a default slot
  counts as free. *Where:* `msList`, `orList`, `orPlan`.
- **An option-file image put in a slot keeps its own file name and place.** When *Fix: link it* or *Relink* gives a team an
  image the option file already has, the team file names that image as it is; no copy under a new name (`<TEAM>_stadium.png`)
  is exported. A changes export carries the image along at its own path, since a First install may have left an unnamed
  image out. Only a name that can't be used gets a new one in the team's folder: not plain ASCII of 32 characters or fewer,
  or shared by another image of the option file (the game keeps images by name and would take whichever it imported last).
  Names given the old way are switched to the image's own at the next export. *Why:* 2026-11-19, on a fresh build
  "321 images allocated" made the changes export write hundreds of images under new names; with this, 266 keep their own
  name and 6 get a new one. *Where:* `slot` in `ofPlan` (`useOwn`, `imgBase`).
- **A dead image name can be removed from its team file.** Health check → *Images the team files name but the option file
  doesn't include*: *Remove reference* per row and *Remove all references (N)* blank the name in the team file (and in the
  team's second file), and mark the slot as the game's own the way the option file does (crest number 0xFFFF, a blank kit
  header), so it shows the game's image. Nothing else of the team changes; the old name is kept in `t.of.cleared`, which
  counts as a change to the team, so the file is written at the next export. *Relink* stays the suggested action where a
  related file exists. *Why:* 2026-11-19, the user asked for a command to take those references off the files (125 names
  in 49 team files of the 2026-27 file: 108 sponsor boards, 17 kits). *Where:* `msRemove`, `ACT.msRemove`,
  `ACT.msRemoveAll`, `clearImgs` in `TED.build`, `ofHash`.
- **The Overview trees are built from the project's data, never from folders** (2026-11-21, the user: "remove any
  reference to folders from the trees in Overview. it must build the structure using data in the system"). *Option file
  contents* and *Changes to export* are laid out as Leagues and Cups → competition (its file and images) → its teams →
  each team's file (opening to its players) and the images that file names; then teams in no competition, files of deleted
  teams and competitions, images no file names, other files. A file is shown as what it is ("Crest", "Kit 1", "Team file")
  with its own file name; no folder name or path is shown, also not in *Project structure*. A file's owner comes from the
  game files (`tocIndex`); the Edited / Added / Removed tags and filters are unchanged. *Where:* `tocGroups`,
  `tocBodyHTML`, `tocCompHTML`, `tocTeamHTML`, `tocRow`.
- **Teams are not team files, and the studio says so** (2026-11-21, the user: "the file i exported has 678 ted files, why
  does the system say 649?"). The Overview tiles show the file counts under the team and competition counts ("649 teams ·
  678 team files"), and the health check has an Information group *Teams, competitions and their files*: *Teams with two
  team files* (a slot's second file, written with the same data), *Files of deleted teams and competitions* (not
  exported), *Competitions with no competition file* (the game's own). *Don't include images named by no file* is about
  images only. *Where:* `ofFileCounts`, `ofTwoFiles`, `ofGoneFiles`.
- **The Teams page's list follows the opened team** (2026-12-09, the user: "when a team is opened in the edit page,
  the league column on the left must filter to its league automatically"). Opening a team, from the list or from any
  other page (health check, quick find, Game codes, a competition), sets the competition filter of the list to that
  team's league, *Unassigned* for a team in none. It is set once per opened team: the user can then choose another
  filter, which stays until another team is opened. *Where:* `teamListFollow`, `VIEWS.teams` (app-pages.js).
- **The Overview's Competitions and Teams tiles count what is in the game** (2026-12-09, the user: "make the
  competitions and teams with IDs (a.k.a in-the-game) as the main number"). The main number is the teams (competitions)
  with a code the game has; under it "of N teams, M with no code · F free codes to give" (teams) and "of N
  competitions, M with no code · K competition files" (competitions; the game's own are in the game with no file).
  A team in the game is written one team file, so the team-file count is the main number. With no option file the
  tiles show the plain totals. *Where:* `ovTeamsTile`, `ovCompsTile` (app-pages.js), `codePlaced`, `compPlaced`.
- **The Overview's Players tile counts players with an ID** (2026-12-08, the user: "make it #####/Players/##### Players'
  IDs, where the main number only show players with allocated IDs"). The main number is the players a game file holds
  under an ID, each ID once (a player in his club's squad and his country's is one player); under it, "N Players' IDs",
  the player IDs the game has in the option file's team files. The tile's tip gives the squad places, the players with
  no ID yet and the IDs no player holds. With no option file there is no ID to count: 0. While the team files are being
  read the tile says so and redraws once. *Where:* `ovPlayerIds` (app-pages.js), `pcOwnRec`, `pcGame`.
- **Don't write a team's second team file** (export option, off unless ticked; 2026-11-21, the user: "i didn't choose to
  export files that are not needed anymore"). Ticked: a slot's second file is left out like a deleted team's file, with the
  images only it names, and a Changes only export lists it as a file to delete; the team's players whose record is only
  in the second file are written into the first from that record. Off: both files are written with the team's data, as
  the option file has them (the benchmark). Whether the game needs the second file is `docs/GAME_TESTS.md` question 4.
  *Where:* `S.settings.ofNoSecond`, `ofPlan` (`noSecond`), `ACT.ofNoSecond`.
- **Game results on codes, 2026-11-22** (the user, tests 17 to 24 of `docs/GAME_TEST_RUN_2026-11-22.md`):
  - **A team's league is its team code.** No file carries it: a competition file has no team list, a team file no
    competition. (A team no longer linked to a league goes to a pool by its country: the user, 2 December 2026;
    `docs/GAME_TESTS.md` 42.) A team code accepted another club's whole squad in the same group, in another league, on an MLS code
    and on a national team's code, and the team stayed listed where the code belongs. "Move a team to another league"
    can only mean taking a code of that league.
  - **A league's codes stay the league's, also after a team is deleted, and a team is only offered the codes of its own
    league** (2026-11-22, the user: "those codes have to be linked even after deletion. make that a database rule. and
    when allocating a team to a new league, the system only offer those codes"). The league of a code is the game's
    (`slotLeagueOf`); the league of a team is the game league its competition stands for (`teamLeagueKey`,
    `c.gameLeague`). Game codes offers a team filed under a league only that league's free codes, offers a code only to
    teams of its league, and refuses an Apply across leagues with the reason (`codeLeagueOk`, `codeLeagueStop`). A
    league cannot grow: with every code held, the row says so and a team has to give its code up first (the BRI SUPER
    LEAGUE's 20 codes are all held, which is why teams "added" to it never reached the game). **Filing a team under another
    league is not accepted** (top rule, 2026-11-22): a team is filed only under the league of its code, and joins another
    league only by a move to a free code of it (`teamMoveTo`): the team takes the code with the Game codes allocation
    (`codeAssign`, its old code to the code book, `pcTeamTake`) and is filed under that league's competition, which comes back
    if it was deleted (`slotComp`). Offered only for a team that can leave its code (not licensed, national or a cup copy)
    and only to leagues with a free code that isn't a licensed team's (`leagueFreeCodes`). Taking a team out of a league is
    not offered either (it stays there in the game); *Move…* is. A team filed elsewhere before this rule is still listed
    by the health check (*Game IDs → Team IDs*, Should fix). Details: `docs/DATABASE_RULES.md` §3 "A team code belongs to one league".
  - **The game's team list is PES Master's minus three leagues**: the console game has no J1 League, J2 League or Other
    Teams (Africa); Import Team refused a file on a code of each (tests 62 to 64; the user: "i don't have those
    competitions in the game"). `pes21Teams` drops them (`PES21_NOT_IN_GAME`), so their codes are never shown or
    offered. Never add a league to the game's list from PES Master without a file accepted in the game.
  - **Every league and group accepts another club's squad on one of its codes** (35 tried, national teams and the Thai
    League included; tests 17 to 20, 25 to 57 and 61), and the team always stays in its own league. One file did not change the players
    (Vitória Guimarães, Liga NOS, test 37): unexplained.
  - **A licensed team keeps the game's name whatever its file says; an unlicensed team takes the file's name.** Tests 58
    to 60: Brøndby (3F Superliga) kept its name even with a new name and a crest of its own in the file; ACF Fiorentina
    (Other European Teams) took the new name even with the crest set back to the game's own. In the option file,
    COMO 1907 on Brescia's code still shows as Brescia. The user's rule (2026-11-24) is that it goes by competition: if one
    team of a competition changes name, every other one will (the earlier note that Cúcuta Deportivo's place in the
    Colombian league shows ATLÉTICO HUILA while Santa Fe's kept its name is the one case seen against it). The
    crest setting is not the cause: the option file's makers simply left the game's own crest (0xFFFF) on the teams
    they could not rename, which makes "file uses the game's own crest" a good sign that a team is licensed (36 of 36
    tested). **A club put on a licensed team's code plays with its own squad under the old team's name**: the studio
    must say so wherever a code is offered or taken.
  - **The studio marks those codes** (2026-11-22, the user: "Yes, add it"). `nameFixed(code)` answers 2, 1 or 0 from
    the option file's own team files (read by `pcLoadFile`, which records `ownCrest`): **2 "name fixed by the game"**
    when the file for the code keeps the game's own crest and at least half the teams of its league in the game do;
    **1 "name may be fixed"** when the two signs disagree (a crest of its own in a league where four in five keep the
    game's: COMO 1907 on Brescia's code; or the game's crest in a league of made-up teams: CHARLOTTE on Jobazavar's
    code); 0 otherwise. Checked against the game: the 11 teams that took a new name are 0, the 28 that kept theirs are
    2. Shown as a tag in Game codes → Teams (the *In PES* column and the "give it a code" list), and as a Suggestion in
    the health check (*Team details → Name in the game*) for a team that sits on such a code under another name (the
    same club under a longer or shorter name is not listed). Wording: "is expected to" for 2, "may" for 1; it is a
    sign read from the option file, never the game's word. *Where:* `nameFixedMap`, `nameFixedTag`, `pesTeamName`,
    `healthIssues` ("Game name"), `HC_WHY.fixedname`.
  - **A team the game fixes is never deleted, nor a competition that holds one** (2026-11-22, the user: "files of name
    fixed competition must not be deleted also"). The game always has such a team under its own name, so deleting it
    in the studio only leaves its file out of the export and the game plays on with the squad it last had: JUNIOR,
    deleted in the studio, was still in the game with its 29 players, and six West Bromwich Albion players sit on IDs
    "freed" by that delete. *Delete* refuses with the reason for a level-2 team (`teamFixed`) and for a competition
    with one; *Make room* does not offer them. **A competition that can't be deleted has no Delete button at all**
    (its card, the Competitions list and Make room show a "can't be deleted" tag with the reason instead; the World
    Cup too): one check, `compLockWhy` / `compDelBtn`, used everywhere (2026-11-22, the user). The same for a team the
    game fixes: its team page shows the tag instead of *Delete team* (`teamDelBtn`). Changing the squad stays possible. A team deleted before this rule is
    flagged under *Files of deleted teams and competitions* ("the game still has this team"). Open: whether the export
    should write such a file again, which needs the players whose IDs were taken over removed from it first.
    *Where:* `teamFixed`, the `ACT.delTeam` / `ACT.delComp` wrappers, `pcRoomData`, `ofGoneFiles`.
  - **A team whose players are all taken is left with 11** (test 54: both teams that lost the squad). Which 11 is not
    known.
  - **Taking players another team has gives that team the taker's former players** (the game swaps the squads): seen
    once, described by the user; tests 53 and 54 check it.
  - **A competition file must carry the competition's own code and slot together.** A file whose code and slot belong
    to two different competitions is accepted and changes nothing. A code the game doesn't have falls back to the slot
    (19 November). So `cedSetCode` writing both from one table is right; never write one without the other.
  - **Only fixed competitions and those with a usable slot are in the game** (2026-11-22, the user: "files with no usable
    slots even if they have an ID are not in the game"). In the game: one of the game's own competitions (no file,
    `ofGameComp`), or a code in the game's slot table (`compSlots`) whose file carries that code and its own slot (or a
    slot allocated on Game codes, before its file is made). Everything else, a file with an ID included, is "No place in
    the game" on its card, under *Files with no Codes*, and not a row of the Game Codes table, which lists only usable
    codes. A code set on Game codes no longer counts by itself. *Where:* `compPlaced`, `compPairOk`, `codePlaced`,
    `placeSets`, `codeRows`.
  - **A competition is added one way, in four steps** (2026-11-22, the user; `js/app-comp-add.js`): (1) find it on Live
    Update → Competitions (the *Add a competition* card, new competitions only since 2026-11-25 (updating one is *Update
    competitions*), or the Search international competitions card, whose
    competitions go to Process and Review as new competitions and are applied through this module's step 3,
    `compAddGate`; the search of the studio's fixed list of known leagues, which only ever found what the studio
    already lists, was removed on 2026-11-25, the user); (2) a job collects its
    teams, squads and logo into Process and Review; (3) applying it opens a popup: **fill a vacancy** (a free usable slot
    of its kind) or **replace a competition** (one in the game on a usable slot that may give it up: not one of the
    game's own, not the World Cup, holding no licensed team), else leave it out or stop; a league takes only a league
    slot (`LEAGUE_OF_CODE`) and a cup only a cup slot, since whether a slot's format follows its file is untested (13d);
    (4) the slot's code goes to it with `codeAssign` (its file is made from a template at export, code and slot
    together), a league slot brings its game league (`c.gameLeague`, taken from the replaced one), and the replaced
    competition is kept out of the game or deleted (`codeLoseAsk`, `codeRetire`). The Competitions page's *Add
    competition* opens step 1; there is no hand-made competition. An imported .ced sent to "New competition", a
    spreadsheet or a package reaches the project through the same Apply (Process and Review's Apply and Apply all,
    Import / Export's Install), so it asks the same question. Step 1 has a tick box, **Will provide my own file**:
    step 2 is then the Competitions page's Updates card commands for that one competition (the web-search command for
    a Claude chat with web search, which returns a .json update file, and *Import update files*) instead of Claude
    drafting it; installing the file brings step 3. *Import update files* also takes **an exported WEPES folder,
    zipped** (2026-11-25, the user), or loose .ted/.ced files: a ZIP that holds team or competition files sends them,
    with every image in it, to Import files (`impReadFiles`), where they are read as the game reads them (by the names
    inside the files) and wait until installed, which brings step 3; an update.json in the same ZIP is still read as an
    update file and keeps the images it claims. Online (2026-11-25, the user: "files will be uploaded to the platform from there"): a ZIP over
    400 MB is never opened in the browser (its file list, read from the end of the file, says whether it is a project
    transfer); it goes to Import files as a package, uploaded in parts to the account's own storage. A guest is told to
    sign in, since Import files is for signed-in accounts. Images a discard deletes are deleted from the account's storage
    too (`Store.delBlob` → `DELETE api/blob/<id>`). *Where:* `compAddPlaces`, `compAddAsk`, `compAddGate`,
    `compAddFinish`, `ACT.addComp`, `ACT.aiRunComp` wrapper, `ACT.caOwnCmd`, `importUpdateFiles`.
  - **Update competitions brings one competition fully up to date** (2026-11-25, the user: "make it fully update the
    selected competition, add option to update logos and team emblems too. make sure it triggers available commands"):
    Live Update → Competitions, first card (it was *Every team in a competition*). One competition, the parts ticked, one
    button; each part is one of the studio's own jobs, chosen by what is reachable when it is pressed: the team list
    (`compFree`, free sources then Claude, new clubs built in full; `compCheck` without the server), every team (`team`
    jobs, free sources then Claude; `compPull` without Claude), kits (in the team jobs, or `kits` jobs), the competition
    logo and team emblems (`freeArt`, the free logo chain, only missing ones or all again; without the server the team
    jobs' crest part). What can't run is named in the confirmation. The World Cup keeps its team list and logo. Results
    wait in Process and Review. *Where:* `cuCardHTML`, `cuTargets`, `ACT.cuRun` (`js/app-live-update.js`).
  - **A replacing league's players take the IDs the replaced league freed** (2026-11-22, the user: "the new players must use
    the freed ID of the same replaced league"). When a club takes a code (a move, Game codes), its players with no game
    record take that code's free records; when its own code runs out, the free records of the other codes of the same
    game league come next, before any free ID elsewhere (`pcPlanMake`, tier `league`, also in *Allocate free IDs*). The
    hand-over never skips silently: if the background squad check hasn't reached the club, its players with no record
    are worked out on the spot (`pcTeamTake`). The Saudi league on MLS's codes: 408 players took MLS's freed records,
    none shared with another club.
  - **Replacing a league writes each club's own team file at its new code, and asks about clubs the project already has**
    (2026-12-03, the user: "fix in replacing, also add a step if teams are found in the app, offer to create new file from
    existing IDs (recommended), or to use the available team ID (mentioning the league it's in) to replace the available
    team file (warning, it might not show in the new league)"). A package club's file kept the code it was made for (AL
    NASSR on 2399 exported a file of 101, Arsenal's); now `teamFileToCode` rewrites it at the code the club takes, with the
    code's image names and no stale stadium or manager name. A club already in the project on a code of another league
    is asked (*Clubs you already have*): a free code of the new league, a new file there (recommended), or keep its code,
    named with its league, and replace the file there, with the warning that it might not show in the new competition.
    DATABASE_RULES 3, rules 7 and 8. *Where:* `teamFileToCode`, `filesToCodes`, `foundPlaceAsk` (`js/app-comp-add.js`).
  - **A club name is matched with its country** (2026-11-22, the user: "UAE has teams with similar names"). Two names
    are the same club when they are equal, or equal once "Al", "FC", "SC", "Club" and country words ("Saudi", "Dubai")
    are left out; then both countries known and equal → the same club (updated in place, keeping its code); known and
    different → a different club; one side unknown → **asked in Process and Review**, at the top of the batch, with each
    club's country and league ("Same club?": *Yes* turns the new club into an update of the project's club and records
    its country; *No* keeps it new). A club's country: its Country field, a country word in its name, else its national
    league's country (`lgKey`); the game's team list, its team files and the eFootball index carry none for the clubs that
    need it. Batches made before the check are checked when shown. **A change that waits for your answer is held** (the user, 2026-12-08: "when changes in
    process and review ask for a new team that matches an available team name, or any question needs user action,
    disable the apply button for that item and don't include it in apply all, until the user chooses"; it replaces the
    popup Apply opened since 2026-11-22). In Process and Review a held change has its tick off and disabled and the tag
    *Needs your answer*, with its question on the row and at the top of its batch; Apply and Apply all leave it out
    (the apply itself skips it, whatever its tick says), the batch's count and the Apply all question say how many
    wait, and after the rest is applied it stays in its batch. Held: a new team whose name matches a team of the
    project (asked whenever the match exists, also for a team that came into the project after the batch was made); a
    new competition with no place in the game chosen (*Choose its place…*: a vacancy, a competition it replaces, or
    *Leave it out*, which unticks it; the answer is kept on the change and checked again at apply); and a change that
    needs a held one (a new team of that competition, a game ID that goes to that new team). The questions that come
    after an apply (codes for the new clubs) stay popups with *Later*. Import / Export's Install, which has no rows to
    answer on, still asks each one in a popup first (Yes / No / Stop). *Where:* `revHeld`, `revHeldItems`,
    `revHeldHTML`, `revSameOf`, `revPlaceOk`, `revPlaces`, `revLive`, `ACT.revPlace` (app-comp-add.js);
    `applyBatchRun`, `batchHTML`, `itemHTML` (app-claude.js). When the project's club is licensed, the question says what each answer means in the game: Yes
    keeps the update on that club, which can't move, so the new league won't have it; No gives the new league its own
    club, and players in both squads must come out of one (a player plays for one club only). A country from the club
    itself (Country field, a country word in its name) is firm; one from the league it is filed under only confirms a
    match, never rules one out (FC Barcelona sat in a competition named Bundesliga). A reserve or youth side (B, II,
    U23, Reserves, Youth, Jong) keeps that marker in its name, so it never matches its first team. The candidate asked
    about is the club of exactly that name first. **Health check → Team details → Similarly named teams** (Suggestion,
    2026-11-22, the user) lists the project's own pairs the same way, with each club's country, league and code;
    *Different clubs* hides a pair (`settings.simNameOk`). Under it, **Use latest for both** (2026-11-22, the user; one
    command, no choice of direction): the more recently changed club (`updatedAt`) is copied onto the other: the target keeps its name, code and competition
    and takes the other's squad, manager, stadium, formation, colours, kits, crest and images. Its players use the
    target code's own records, never the source's: a man its old squad has keeps his own record there, the rest take the
    code's free records (`pcTeamTake`). Its old images are deleted unless something else uses them (`impDropImages`);
    at export the new images go in under its code's image names. Not offered for a pair on one code. For a club that is
    in a league and in the AFC Champions League group (two codes, two teams in the game), it keeps the two in step;
    whether the AFC cup plays with that entry is `docs/GAME_TESTS.md` question 20. *Where:* `simCopyBtns`,
    `ACT.simCopy`, `simNewer`. *Where (matching):* `clubVerdict`,
    `clubMatch`, `findClub`, the `batchFromData` wrapper, `caSameBox`, `caSameYes`, `caSameGate`, `ACT.revSame`,
    `simNamePairs`, `simNameHTML`, `ACT.simDiff` (app-comp-add.js), `X['x:simname']` (app-health.js). `lgKey` reads country-named leagues first
    (Brasileirão Série A was read as Italy, the Russian Premier League as England, until 2026-11-22).
  - **What Process and Review holds can be carried to another copy** (2026-11-22, the user: "a file to import whatever the
    system collected in my online platform"). *Export as update file* writes the ticked items as the update-file format
    (ZIP: `update.json`, mode "full", plus `images/emblems/<club>.png` and `images/competitions/<competition>.png`): new
    competitions, and each club the update is about as it would be after applying (squad, country, stadium, manager,
    colours, kit colours, its competition by name). Names link everything, never this copy's ids; a club that only loses
    players is left out (the other copy works the transfers out from the squads). The other copy imports it with *Import
    update files*, so its own country check and slot popup apply. Kit textures and manager photos are not carried. On the
    local copy it is saved through the studio's server (`final-exports`), on the website downloaded. *Where:*
    `revProjected`, `revUpdateZip`, `ACT.revExport` (app-comp-add.js).
  - A file aimed at one of the game's own competitions (no file in the option file) was refused ("…either competition
    data doesn't exist or editing is prohibited"), but its code and slot were a guess, so this is not settled.
- **Game results, test run of 2026-11-22** (the user; `docs/GAME_TEST_RUN_2026-11-22.md`):
  - **Squads of 17, 15 and 11 are accepted and playable** (one goalkeeper). There is no floor at 18; the "no gaps in
    places 1–18" rule is about gaps, not size. The health check's "too few" (under 15) is advice, not a game limit.
  - **Files ticked together are read in file-name order and the last one wins** (two files for one team: the later name
    won).
  - **A club whose file lists a player takes him from his old club**; he is never in two clubs. **A player dropped from
    his club's file stays in the game** with his data, in no team.
  - **Moving a player between clubs works**: the five moved to West Bromwich Albion show by name (the user's photo of the
    squad list).
  - **Every filled squad place must be in the team file's squad order table** (40 bytes at `ASSIGN+768`: the squad's
    places in the order the game's squad list shows them, padded with 0xFF). The game draws a place only if the table
    lists it; one it leaves out is an empty "---" row with the player's data intact. 460 of the option file's team files
    list all 40 places, 185 list only the places their squad had, so a squad that grew showed its new places empty (West
    Bromwich Albion 21 → 26; test 14 proved it is the place: the empty rows followed the last five places of the file,
    not the players). `TED.build` writes the table again: a player still in the squad keeps his turn (by ID), a turn
    whose player left goes to whoever sits in that place, every other filled place follows, and a file that listed all
    40 keeps doing so. Confirmed in the game the same day: all 26 showed at West Bromwich Albion (test 15) and the added
    31st player at Coquimbo Unido (test 16). *Why it took two days:* the empty rows were first read as "the moved players", then as "IDs taken
    over from JUNIOR". Never assume which players a "placeholder" report means: ask for the names or a photo, and compare
    the file's bytes with the option file's before theorising about the game.
  - **Squads the game can't show whole are a health-check problem, and the export repairs them** (2026-11-24, the user:
    "---" rows "must show in health check"; the game glitches when one is picked). In the option file's own files (the one
    used per code): a squad place whose player has no record in the file (Italy 119151, Germany 113281, Poland, Belgium,
    PSIM Yogyakarta 5 places), a filled place the order table leaves out, and players with no name (Chiangrai United 70931,
    14 named "-"). Health check → Option files → *Squads that will show "---"* → *Broken team files* (Should fix,
    `ofBadSquads`). The fix is offered, never automatic, and **it fills a place before it drops one** (the user,
    2026-11-25: "the empty places are actually players in the game but do not show on the team list. removing the line was
    a last resort"). **Repair the squad** (per team, or all; asks first with the names, snapshot, one history entry):
    a player the game has in his club's file is added to the squad from that record, club and country sharing one ID
    (Bellanova to Italy from Atalanta's file, Henrichs to Germany, Piątek to Poland); a second line for a player already in
    the squad is listed once; a player no team file holds is looked up in eFootball by his ID, waits in Process and Review,
    and only his place is left out; an ID the option file's maker created, or one only another club holds, is not filled.
    **Since 2026-11-29 it keeps no mark** (the user: "i want to remove the whole filter from the system and ACTUALLY repair
    the files"): it changes the squad, and that is all. Every export writes every broken team file again with `TED.build`
    on its own (`ofBadCodes` in `ofPlan`, marked `|rebuilt`), and the health check judges the file the next export writes,
    not the option file's copy (`sqStill`). `settings.sqFix`, *Keep the file as it is* and *Team files you repaired* are
    gone; a saved `sqFix` is dropped when the project loads. Not yet seen in the game: `docs/GAME_TESTS.md` 30. *Where:*
    `sqPlanNow`, `sqFill`, `sqLookUp`, `sqRepair`, `sqStill` (app-health.js). Players with no name get **Live Update** (the team job: free sources first, then Claude, results to
    Process and Review). A nameless player counts only while the project's team still has him (same ID) without a name: once
    he is named there or gone from the squad (Live Update brings the real squad, with its own IDs), the export writes the
    team again from the project's players. The option file itself never changes, so it alone can't say (2026-11-25, the
    user: Chiangrai United updated online with Live Update, still listed; `ofBadSquads`).
  - **Squads that will show "---" is split by the kind of issue, each "Teams with players …", in a group of its own,
    *Cases of "---" in squad list* (moved out of Option files: "move all these into a new group"), every sub-heading and row
    tagged Suggestion ("give them all a suggestion tag")** (2026-11-29, the user: "split
    Squads that will show --- by issue type. make it refer to teams with players..."). Since the export repairs broken
    files itself (rule above), it lists only what the next export still gets wrong: *Teams with players missing from their
    team file* (players the option file put in the squad that the export leaves out, while the squad is still the option
    file's: Repair the squad adds those the game has elsewhere and looks up the rest) and *Teams with players with no name*
    (Live update); a double line or a left-out place has no row, the export puts it right. Then *Teams with players on IDs
    the option file created* (Information). One function gives the count, the rows and the header (`sqStill`). *Where:*
    `SQ_KINDS`, `sqStill`, `sqStillOf`, `sqHTML`.
    *Teams with players on IDs the option file created* is itself three sub-headings, by how the player got there (the
    user: "you did not split those"): *on created IDs from the option file* (the ID is in the team's own option-file team
    file), *the studio gave a created ID* (he had no ID: Allocate free IDs took a created entry) and *whose ID the studio
    changed to a created one* (the ID he had is shown). The player's `codeWas` tells the last two apart. *Where:*
    `mdKind`, `MD_KINDS`, `mayDash(kind)`.
  - **Players on IDs the option file's maker created are listed, not fixed** (2026-11-24). The same section's *Players on IDs
    the option file created* (Information, `mayDash`) lists every club's players on a bit-30 or bit-31 ID. Some show in the
    game (Zechiël, Beelen, Watanabe at Feyenoord), some show as "---" (Nico González and Khusanov at Man City, Rafa Marín at
    Villarreal), so `docs/GAME_TESTS.md` 25 decides the fix. All 946 such places come from the original option file.
  - **A folder never puts a team in a league** (2026-11-24): the option file keeps Bournemouth, Brentford, Coventry, Hull,
    Ipswich, Nottingham Forest and Sunderland in its "03. Premier League" folder, but their codes are English 2nd Division
    codes, so the game and the studio have them in that league only (the option file calls it Sky Bet Championship, code
    79). Deleting that competition takes them out of every export with it.
  - **Game codes opens on *What can change*** (2026-11-24, the user): every competition of the project, in four groups
    (the user, 2026-11-24): *Usable leagues* (with a competition file, MLS among them), *Default leagues* (the game's own),
    *Pools* (the three Other Teams pools and Classic Teams) and *Cups* (the World Cup first). Marks go by kind
    (`crKind`), with a mark per column (logo, name, which teams, number of teams, team names, team emblems, players, number
    of players): tested yes, no, not tested yet (hourglass), kept by the studio, does not apply
    (`CR_GROUPS`, `codeRulesHTML`). When a game test answers a question, change the marks there and say which test.
    Each competition shows its **slot** left of its title, sorted by slot within its group; the code is in the tooltip
    (2026-11-24, the user).
    - A competition whose teams sit on other leagues' codes (one the studio made: ADNOC Pro League) says under its title
      where its teams play in the game (`crNote`, by `slotLeagueOf`).
    - A row's teams are the competition's members (`compMembers`), so the World Cup counts its national teams. A
      competition made from nothing but an option-file folder whose teams are all in the World Cup ("National Teams") gets
      no row (`crDouble`): it is the World Cup's teams over again.
  - **THE MARKS ARE THE USER'S OWN TABLE** (2 December 2026: the user edited the table cell by cell, "Use this table for
    the What can change page", then answered the waiting cells the same day). One fixed mark per kind and column
    (`CR_GROUPS`); nothing is worked out per competition. Change a mark only when the user says so.
    Columns: logo, name, which teams, number of teams, team names, team emblems, players, number of players.
    - Leagues with a competition file, MLS: ✓ ✓ ✓ waiting ✓ ✓ ✓ ✓
    - The game's own leagues: ✕ ✕ ✕ ✕ ✕ ✕ ✓ ✓
    - Pools: ✕ ✕ ✓ ✓ ✓ ✓ ✓ ✓
    - World Cup: ✓ ✓ ✕ ✕ ✕ ✕ ✓ ✓
    - AFC Champions League (a row of its own, `crKind` 'afc'): ✕ ✕ ✓ ✕ ✓ ✓ ✓ ✓ (the user, 3 December 2026: 32 teams,
      "they can swap teams. logo and name not editable in the game"; the game cannot export it; game test 43)
    - Classic Teams: ✕ ✕ ✕ ✕ ✓ ✓ ✓ ✓
    - Other cups: ✓ ✓, the rest does not apply (a cup holds no teams of its own)
    A ✕ runs through the relay (`gameRule`, `ruleView`): editing is locked and the export leaves that part to the game.
  - **The user's rules behind the table** (1 and 2 December 2026, in their words):
    - **A league has one answer, the majority's**: "One team is not a rule. If the majority do not accept a change, make
      that the rule for that league." A team that behaves unlike its league (MILAN took a file's name on 1 December;
      Cúcuta Deportivo's place on 22 November) changes no mark and is never written as a rule of its own.
    - **The game's own leagues**: title, logo, teams, team names and emblems do not change (title and logo: "we did that
      many times"). Players and number of players do (tests 25 to 57 and 54, 22 November). Test 54 left two teams with 11
      players: "This was an error in the uploads. It indeed proves that number of players can change. But we haven't
      figured out why this problem happened" (`docs/GAME_TESTS.md` 41).
    - **Pools**: "Polls will take left out teams that are no longer linked to a league using the country code stored in
      that team … Teams that did not go into Saudi Pro League ended up in other teams Asia." How to put a team into a pool
      on purpose is not known (`docs/GAME_TESTS.md` 42).
    - **World Cup**: "This competition can change logo and title, but teams will always be all national teams." Players
      and number of players change (test 20; 1 December). Not known: "if we can change the players in those teams or if we
      can use a player who plays in another team using only his ID" (`docs/GAME_TESTS.md` 30).
    - **AFC Champions League** (3 December 2026, game test 43): its title and logo cannot be changed, its teams can be
      swapped in the game, and it has 32 teams. Another club's whole file on one of its codes was refused.
    - **Team emblems** were tested on 19 and 22 November ("we did that 19th and 22nd"). **Cups** have no teams of their
      own except the AFC Champions League group and the World Cup. **"---" rows** need no more tests ("you know everything
      about this, no more tests").
    - **Never use**: the results recorded on 24 November (withdrawn by the user that day), and the crest tests of
      1 December (each pointed a team at another club's crest and no team showed it).
  - **The same player in two clubs is Should fix, not Information** (2026-11-24, the user: "why didn't I see that in health
    check?"): the club whose file the game reads last takes him and the other loses him. The option file has 30 such pairs
    (N. Jackson at Chelsea and Bayern, K. Imeri at Young Boys and Servette …).
- **Game results, 2026-11-22** (the user): a competition's title and emblem change with no trouble, so any league or
  cup can be given another title and emblem. Teams put in place of MLS teams were all rejected; the cause is open
  (`docs/GAME_TESTS.md` question 11: the team's code, or player IDs the game doesn't have).
- **Edit only what the game lets change** (2026-11-22, the user). A competition whose name *and* logo can't change has no
  Edit button anywhere (cards, Competitions list, health check, Missing logos), and Edit reached another way is refused
  with the reason. When only one can't change, Edit stays and the edit window disables that field (name and short name,
  or the logo buttons) with the reason. Can't change: the World Cup (only the international search changes it) and the
  game's own competitions with no competition file (`ofGameComp`, until they get a slot): the studio writes no file for
  them (`docs/DATABASE_RULES.md` §5.7), so nothing reaches the game. The game does not take a title or logo for them (the user, 1 and 2 December 2026: tested many times; ✕ in
  *What can change*). **A team the game fixes keeps the
  game's name** (tests 58 to 60), so its team page disables *Team name* with the reason; its squad stays editable
  (tests 25 to 57 changed players in licensed leagues). Its crest follows *Team emblems* of its league's row in *What can change* (✕ in the game's own leagues); its short name and kits stay editable: not tested. Only
  level 2 (`teamFixed`) is locked; "name may be fixed" (level 1) stays editable. *Where:* `compNameLock`,
  `compLogoLock`, `compEditLocked`, `compForm`, `ACT.editComp`, `infoTab`.
- **Game results, 2026-11-21** (the user, export `WEPES_full_2026-11-21_1754`): a player the game has only in a national
  team's file, added to a club on the same ID, shows in both teams (Molumby 118411: *Keep in both teams* and
  `natShareRec` are right). Five players moved to a club with *Move to this team* showed as empty placeholders although
  the exported files are right; the cause is open (`docs/GAME_TESTS.md` question 10). Until it is answered, do not treat
  *Move to this team* as proven.
- **A league keeps the team list its last update got from the sources, and the health check reads it** (2026-12-08,
  the user: "when updating a competition, the competition card must keep and show a reference for the teams that are
  allocated for that competition as per the sources. this reference should then be used in health check to show teams
  that do not belong to the league as per the update to keep or move to its league (if known) or delete. we must be
  able to control what goes into the pools for teams that has no leagues to go to").
  - **The list** (`comp.srcList`: source, season, date, each team by name with the source's ID and the project's team
    when one matched) is written when a competition update gets it (Live update from the free sources, or Claude),
    whatever is then applied or discarded: it is what the source says, not a change to the project. Leagues only. It
    is not part of the competition's data (`COMP_PATHS`): no change since the baseline, no export. Entries are matched
    to the project's teams when read, so a team added, merged or renamed later still matches. The next update of the
    competition replaces it.
  - **Buttons of one row start with different verbs, and a same-named team is named by its competition** (the user,
    15 December 2026: "the commands seem similar. rename the buttons. also for teams with the same name, instead of the
    team name in the button, write the competition name it's in"). Transferred players: *Transfer him here*,
    *Transfer him to X*, *Leave him at X*, *Give the ID back to X*, *Remove X from here*, *Look up where he plays* /
    *Look up again*; header *Look up where they play* / *Look up all again*. Earlier texts of this book that say
    Move to this team, Keep at, Keep it with or Find his current team mean these. A team's name on a button is the
    competition it is in when another team of the project has the same name (`teamBtnName`, app-health.js).
  - **A description is five lines at most** (the user, 15 December 2026: "shorten every long description like this into
    5 lines max. use skills to have good clear strait forward language"). The text above a health check group, a
    panel or a list says what it is, why it matters to the game and what the fix does, in about 300 characters, so it
    is five lines or fewer on a narrow window. What each button does belongs to the button and its row. (`HC_WHY`,
    `PF_WHY`, the `<p class="why">` paragraphs; pes21-ux, Words.)
  - **A club has one name and may have other names (a.k.a.)** (the user, 15 December 2026: "make me able to to add more
    teams with similar names so that live update does not transfer players due to their team name difference. for
    Process and review tasks that asks for transfer many of one team players to one other team, this is usually a name
    change, give me a button to store this information and dismiss the transfers. if both team names exist, the command
    must merge those teams into one. keep the other name as a.k.a. in a small (!) tag besides the team name
    everywhere").
    - *Other names* are kept on the team (`team.aka`) and are the project's own note: never written to a team file or
      an export. A source that uses one is read as that team wherever a source's club is looked for (`clubVerdict`,
      `efNameOk`, `efTeamFor`, `efClubByCode`, `dpSystemClub`, `matchTeam`, `batchFromData`), and the team is never
      renamed to its other name. eFootball's made-up names of clubs it has no licence for are built in (`AKA_EF`, by
      eFootball's team ID, each checked against the squad listed there) and need no storing.
    - *The tag*: a small **!** beside the team's name where the name is a line of a page (teams list, team page, Teams
      in competitions, the league's team list, health check rows). It opens *Other names of <team>*, where a name is
      added or removed; the team page also has *Other names…*. Never inside a tooltip, a list option or a message.
    - *Process and Review*: a batch that sends 5 or more players, and at least half of a squad, to one team shows one
      button above its rows. Both teams in the project: *Same club: merge them…*. A new team with a project team's
      players: *Same club: don't add it…* (the name is stored, the new team is not added, the ID is not taken off).
      Players leaving for one club the project doesn't have: *Same club: keep them…* (the name is stored, they stay).
    - *Merge*: when both names are teams of the project they become one team. The one that stays is the one the game
      has (a team the game keeps at its code, else the one whose game ID has a place, else the one with its own team
      file, else the one the transfers go to); two teams the game both keeps are not merged. The question lets the
      user choose which name is shown; the other becomes an other name. A player on both sides stays once, the
      record with the game ID; the others move over up to 40, and those with no place are named before and deleted
      with their team. Cup places and cup copies go to the team that stays, the deleted team's game ID becomes a free
      code, and waiting changes for it are read as the other's or dismissed. Snapshot first; the change history
      brings back both teams, their players, the team file and the game ID (cup places and dismissed rows: the
      snapshot). A name that is another team's is added only after the user answers that the two are one club. Adding, as an other name, the name of another team of the project asks for the same merge.
    (`js/app-aka.js`; `akaRevHTML` in `batchHTML`, app-claude.js.)
  - **The league's teams view shows the list** (the user, 15 December 2026: "put it as information for each league in
    their teams view for reference. now have the teams in this list also show a tick mark if they exist and an X if they
    don't, with a button that takes you to that team if it exists in the app"). Teams in competitions, under the
    competition chosen: *Teams as per <source>*, every listed team with ✓ when the project has it, ✕ when not, and ? when
    a team of the project may be it but the match is not sure (never a tick on a guess), where
    it is (this league with its code, no game ID, or filed under another competition) and *Open*. A tick means the listed team is in THIS league in the
    project (the user, later that day: "the teams in the list don't match the teams in the app listing, yet the fixed
    list mark it as ticked. and teams that exist in the app listing do not exist in the fixed list as X"): a listed
    team filed under another competition has an X and says where it is, and every team the project files under the
    league that the list does not name is listed after it, each with an X. An X row has *Move here* / *Move to <league>* (the user: "add a
    button to move the X teams to their league, if no ID is available move it without ID"): the team takes a free
    code of the league; with none free it is filed under the league with no game ID, its own code freed, asked first
    (`ACT.ctMoveHere`). The same card is on the
    Teams page when it is filtered to one league, which is where a competition's *Teams* button lands. A league with no
    list says a Live update keeps one. (`ctSrcList`, app-pages.js.)
  - **A code for…: every code of the team's league, named by its holder** (the user, the same day: "the popup should
    list all the teams in the same league not only the free ones, in addition to all other free codes. the list must
    show the current holder team name or the last holder team name not PES or option file by default"). The popup lists
    every code of the team's own league, free first, then held (taking one moves it, and the holder loses it), then the
    codes the game keeps for its own team (shown, cannot be chosen), then the free codes of the other leagues and pools
    of its continent. A code is named by the team that holds it now, else the team that held it last (the code book);
    the option file's or the game's own name only when no team of the project ever held it, and it says so. A code no
    team holds that is not one of the game's free codes says so and is listed after the held ones. A team with no game
    ID has *Give a game ID* in the teams view and in its *Move…* window, whose free codes are named the same way. The
    list of a league is matched to the project with the league's country (`srcListTeams`), as its update matched it. (`codeWho`, `ACT.codeGive`, `codeMoveOpts`, app-boot.js;
    `ctGiveBtn`, app-pages.js.)
  - **The card** (Competitions) says "N teams as per <source> (season · date)", how many teams filed under it are not
    on the list, and opens *Team list*: every listed team with where it is in the project, and the teams of the
    competition that are not listed (those kept by you can be listed again: *Stop keeping*).
  - **One group for both findings** (the user, 15 December 2026: "Teams not on their league's list and Teams that
    don't belong in their league must be one group under competitions group, combining both findings into suggestions.
    also provide 'find their league' and make it auto select the league they should move to, and delete teams that do
    not exist in the game anymore"). **Health check → Competition details → Teams that don't belong in their league**
    (Should fix) holds the teams of the project not on their league's list and the codes of a league where the game
    still shows the option file's team (`hcLeftPlaces`). Every row leads with what is suggested (the primary button, and
    "Suggested: …" in its text): *Move to <league>* when its league is known, that league chosen in the *Move to…* list;
    *Move to <its continent's pool>* when the look-up found a league the project does not have; *Delete* when the team
    is not in the game (no game ID); *Find its league* when nothing is known; for a code the game still shows a team
    on, *A code for <team>* when a team on the league's list has no code, else *Game codes*. The header has *Find
    their leagues (N)* (one look-up for every team with no answer; the league found is then chosen in each row) and
    *Delete N not in the game…* (asks first with the list, a snapshot, the same delete as a row's). Nothing is moved or
    deleted by the look-up itself. *Delete N not in the game…* takes only the rows whose suggestion is Delete. **The
    look-up asks eFootball's team list first** (`efTeamFor`, the league of its entry: second divisions too; a club among
    its "other teams" plays in no league, so its continent's pool is suggested), then Transfermarkt, then Claude when
    asked in Process and Review. This group is the stated exception to "One issue per sub-group". (`lgOutHTML`, `lgOutTarget`, `lgOutBtns`, `ACT.slFindAll`, `ACT.slDelGone`,
    app-sources-fixes.js; `X['x:lgout']`, app-health.js.) The teams filed under a
    league whose list, for this season, does not name them. Each is the user's to decide, nothing changes by itself:
    *Keep* (remembered for that league and season, `team.srcKeep`); *Move to <league>* when its league is known
    (another league's list names it, else what *Find its league* found); *Move to…* any league or pool; *Delete* (a
    game ID it holds is kept as a free code). A team the game keeps at its code is offered *Keep* only, with why.
    *Keep* also unticks a *Take ID off* row a waiting batch holds for that team (the same update suggests it, ticked),
    and the row says when one is waiting. A league or pool with no free code is shown in *Move to…* and cannot be
    chosen. *Same club? Yes* in Process and Review makes the list name the project's team.
    An earlier season's list is shown on the card and not used by the health check.
  - **Find its league answers for these teams too** (the user, 15 December 2026: "the live update does not get any
    details"). A team here has usually left a top division, and the Transfermarkt dataset holds top divisions only: it
    keeps such a club under the league it left, with its last season there. That is never taken as the answer (the
    search says `current: false`; nor is the league whose own list does not name the team): it is shown on the row as
    what is known and passed to Claude. The look-up tells these teams from the project as it is (`srcListAll`), not
    from a flag on the job, so the job that comes back from *Ask Claude* in Process and Review looks them up. A league
    Claude names that the project does not have is shown as such; "the country's only league" never stands in for it.
  - **A team can move to any editable league or pool of its own continent, and Game codes offers every free code of
    them** (the user, 12 December 2026: "it should offer all free codes in all editable leagues and pools in the continent.
    we established yesterday that we can move around teams in all editable leagues. i showed you in a video all the groups
    of each continent that any team can move within"; 11 December, of the game's Edit: "i can only swap teams between
    leagues within the same continent"). *Give a code* lists the codes of the team's own league first, then, league by
    league, the free codes of the other leagues and pools of its continent (`codeContFree`); taking one of those moves
    the team there (`teamMoveTo`: filed under that league, on that code). Left out: a code whose team the game keeps under
    its own name, national teams' codes, a code the game refuses. No league or pool of another continent is offered
    anywhere (`poolContWhy` covers leagues too; the groups are `LEAGUE_CONT_SRC`). A club whose continent the studio
    cannot tell is not stopped and is offered no other league's codes: set its country. The groups are from the user's
    words and the league list; a club's file on a league code of another continent was not itself imported as a test.
    **Every place on Game codes that gives a team a code follows it** (the user, the same day: "make sure the game code
    page follows this rule"): *Give a code*, *Files with no Codes*, the *Who gets this code* list of a free code on *Game
    Codes*, and *Free codes*. Each offers a team the codes of its own league and the free codes of its continent's other
    leagues and pools, marks a code that moves the team ("moves here from …"), runs the move with `teamMoveTo`, and
    never lists a code of another continent. A code another team holds is offered only within its own league.
    (`codeTeamOk`, `codeMoveKey`, `codeMoveOpts`, `codeContFree`, app-boot.js.)
  - **A team gets into a pool by being written on one of the pool's codes, and only a club of the pool's continent.**
    A file on a code the pool already has replaces the team on it. **A pool can grow** (the user, 12 December 2026: "the
    pool can grow. i already said that. i saw Asia pool go up to 10 teams. i think the maximum is 32"): how a team is
    added beyond the pool's own codes was not known then; it is the league being made smaller in the game (the next rule, GAME_TESTS 64). No option file on disk does it (Other Teams (Asia) is two codes
    in the game's list, 289 and 5174; `WEPES.zip` fills both, the OpGeneral file neither). **Why:** tested 12 December 2026 (`docs/GAME_TESTS.md` 52): PERSIB BANDUNG's file on 5174 showed in Other
    Teams (Asia) in AL ETTIFAQ's place, with its crest and kits, without and with its players (the pool stayed at two there, the file being on one of its two codes); `WEPES.zip` itself has AL
    ITTIHAD and AL ETTIFAQ on the pool's two codes. The same club's file on OESTE's code (Other Teams (Latin America))
    was refused, "prohibited" (11 December), and the user: "because these are from different continents"; a Latin
    American club's file was accepted there. **The studio offers a pool only to a club of its continent**
    (the user, 12 December 2026: "Yes, add it"): Other Teams (Europe) for Europe, Other Teams (Latin America) for the
    Americas, Other Teams (Asia) for Asia; an African club is offered none. A club's continent is its country when it
    has one, else its competition's country, else the league its code is in, else the game league of the competition it
    is filed under (teams seldom carry a country, so the code's league usually answers: a real club sitting on a
    fictional league's code of another continent counts as that league's until its country is set). A club the studio
    cannot place is not stopped. Everywhere a pool can be chosen says why and refuses: *Change competition…* leaves the
    pool out, *Move to…* shows it as "another continent", and Game codes, Process and Review's *Give these codes* and
    the moves themselves stop with the reason. Not known: whether the game goes by the club or by the country number in
    the file (`docs/GAME_TESTS.md` 52). *Where:* `POOL_CONT`, `LEAGUE_CONT`, `COUNTRY_CONT`, `teamContinent`,
    `poolContWhy`, `teamMoveTargets`, `teamMoveTo`, `teamFileUnder`, `ACT.codeFileApply` (app-boot.js); `srcMoveSelect`,
    `srcPoolMove` (app-sources-fixes.js); `ACT.tpOk` (app-comp-add.js).
    **A test that moves a club never takes one from a league the game fixes the teams of** (the user, 12 December 2026:
    "we established that you cannot move or replace a league team that is fixed by the game. you tried with the wrong
    team O'Higgins").
  - **Pools are chosen, never a default.** A move is a free code of the league or pool chosen (the top rule; game test
    42: a pool team is in its pool by its code), asked first, so a team is in a pool only when the user sends it there.
    The section shows the three pools with their teams and free codes; a pool with no free code takes a team only
    after one of its teams gives its code up. A pool the project has no competition for gets it with the move.
  *Where:* `srcListPut`, `srcListTeams`, `srcListOff`, `srcListAll`, `srcListHome`, `lgOutHTML`, `srcPoolsHTML`,
  `srcMoveSelect`, `srcMove`, `srcPoolMove`, `srcListLine`, `srcListModal`, `ACT.slKeep`, `ACT.slUnkeep`, `ACT.slPut`,
  `CH.slMove`, `ACT.srcListOpen` (app-sources-fixes.js); `runLiveComp` (app-buckets.js), `runCompCheck_`
  (app-export-import.js); `X['x:lgout']` (app-health.js); the card in `VIEWS.competitions` (app-pages.js).
- **Teams without a league have a search** (2026-11-21, the user): *Find its league* per team and *Find their leagues (N)*
  for the group look the team up (job `nlFind`, `runNlFind`: the Transfermarkt dataset by name, then Claude choosing from
  the project's own leagues, with web search when unsure). The answer is kept per team and season in the browser
  (`nlStore`) and only suggests: the row then shows **Put in <league>**, and the group *Put N in the league found* (one
  confirmation). A league the project doesn't have is named in the row and nothing is suggested. The league picker stays.
- **Teams without a league can be deleted, and a game ID they hold is kept** (2026-11-28, the user: "offer to delete those
  teams, and keep their game ID if they hold one"). Each row has *Delete* and the group *Delete them (N)…*: asked first
  (the list, the players, which game IDs are kept), a snapshot, then the team goes with its players, cup copies and links,
  as on its own page. A game ID the team holds goes into the code book first, so it stays a free code of its league (Game
  codes → Free codes) for another team to take. A team the game always has under its own name is never deleted (a "can't
  be deleted" tag; the group leaves it out and says so). Nothing is deleted unless the user presses Delete: the rule in
  section 5 (never remove a club a season leaves out) stands. *Where:* `ACT.nlDel`, `ACT.nlDelAll`, `nlDrop`.
- **In a team file's player list, a player on a taken-over ID is Added, not Edited** (2026-11-21, the user: "why is added
  players not listed as added in the trees?"). A player who took over another player's ID (`codeSet`) and is not that man
  by name is tagged *Added*, and the player he is written over is listed as *Removed* ("ID taken over by …"). *Edited* is
  for the same man on his ID, or a player renamed by hand. The tag compares with the team's own option-file record, so a
  player transferred in from another team is *Added* here too. *Where:* `tocPlayers`.
- **Every page and tree marks a default slot "PES default"** (team images and kits, competitions, stadiums, sponsors, managers,
  Project structure, Option file contents) instead of "none" or "drawn". *Where:* `ofOwnSlot`, `pesOwnTag`, `pesOwnNote`.

## 5. Teams, competitions and seasons

- **Detailed Settings: a team's file is edited in the studio, and only what you set is written** (the user, 7 December
  2026: "fine tune the system so that the team file can be edited in the system and provide exactly what the game looks
  for"; "add all known customizations in the system in team edit in additional popup page called Detailed Settings").
  - Teams → a team → Team info → *Detailed Settings* holds what the game's Edit → Teams menu sets and the studio knows the
    place of in a team file: team colours 1 and 2, each strip's base colour, the starting eleven, captain and kick takers,
    rival teams (up to 3) and banners (up to 4 texts of 15 letters). The places are `TED.DET` (app-team-files.js), read on
    7 December 2026 from the user's own export of DEPORTIVO ALAVÉS beside a film of its Edit menu and checked on the 650
    team files of the option file.
  - **Any data the app does not provide stays as the base file has it** (the user, 7 December 2026: "any data that is not
    provided by the app must remain as per the base file that the new team took over"). Every value shown is read from
    the team's starting file (for a new team, the file of the code it took over); only what you change is kept
    (`team.det`) and written over that file; a value set back to the file's own is dropped, and the team counts as
    untouched again. Formation, tactics, manager, home ground and commentary name are not offered and stay the file's.
  - **A colour is the game's: red, green and blue, each 0 to 63** (all 63 white, all 0 black; the user, 7 December 2026).
    The studio sets team and strip colours with three bars of 0 to 63, never a web colour.
  - **Team colour 1 is the base colour of the outfield 1st strip, team colour 2 that of the outfield 3rd strip** (the
    user, 7 December 2026: "make changing those strip base color changes the team color. make updating a team color
    actually update the strip base color"; most option files have them apart, "but what i told you is the right way").
    One control sets both. A team without a 3rd strip has team colour 2 on its own. A file where they differ is left as
    it is until you set the colour.
  - **A team the game keeps the strips of keeps its colours** (the user, 7 December 2026: "they cannot change in the
    game. the locked teams (fixed by PES) have some things that can change not the colors or the names"). Its file has
    byte 14816 = 1 and no 1st, 2nd or goalkeeper strip record (412 of 650 files; the 238 others have 0 and all three).
    Colours are not offered or written there. Its rival teams, banners, starting eleven, captain and kick takers are
    offered and written: the game took rival teams and banners (CENTRAL CÓRDOBA SDE) and a goalkeeper and captain
    (PATRONATO) from a file (`docs/GAME_TESTS.md` 47, T13 and T14, 7 December 2026).
  - **Tested in the game on teams with their own strips** (`docs/GAME_TESTS.md` 47, 7 December 2026, T01 to T09, nine
    teams of five leagues, every file accepted and every value as set): team colour 1 with the 1st strip's base colour,
    team colour 2 alone and with the 3rd strip's, the 2nd and goalkeeper's strip colours without moving the team colours,
    rival teams, banners, the goalkeeper of the starting eleven, captain and penalty taker, and all together in one file.
    The outfield places of the eleven (a substitute starting, two starters changing places) and the long, short and
    second free kick and both corner takers showed as set too (`docs/GAME_TESTS.md` 51, the same day). Pictures named in a file imported without its
    image files did not show (T10 to T12), and the teams lost the ones they had: see "A team file never goes out
    without the pictures it names". With their pictures in the import (`docs/GAME_TESTS.md` 48, the same day): a club
    with no manager photo showed the one its file named (the mark, byte 676 bit 2, and number, bytes 674-675), and a club
    with no 3rd strip showed an Outfield 3rd with the named picture (strip record, ID and list line). A national team
    did not take a crest from its file (as in test 85). A club took one, both another club's picture and a new
    picture under a new name (`docs/GAME_TESTS.md` 49, the same day).
  - **A kit is named by the strip its file says it is, never by its place** (the user, 7 December 2026: "fix the kits tab
    naming"). The Kits tab, the slot list and every label show Outfield 1st, 2nd, 3rd, 4th or Goalkeeper's 1st from the
    strip ID in the team's own file (28 of the option file's files hold their 3rd or 4th strip in the first or second
    place). The fifth kit place is an outfield strip in every file that uses it: it is no longer called "GK 2nd", a second
    goalkeeper picture is not put there, and a kit added there gets a strip record as the fourth place does. Kits are
    still kept by place (`kit.slot`); only the name shown changed. The game has at most four outfield strips; how many
    goalkeeper strips it allows is not known (the user, 7 December 2026: "4 outfield max, not sure about GKs"), and no
    option-file file has a second one. *Where:* `kitLabel` (app-team-detail.js),
    `kitPlaceLabel`, `KIT_PLACE_ID` (app-team-files.js), `kitsTab`, the `TED.build` wrapper (app-boot.js), `orKitSlot`.
  - **The backdrop colour behind the sponsor boards is set here too** (the user, 7 December 2026: "to add this feature to
    the app"): red, green and blue, 0 to 63, three 6-bit values from byte 105 bit 4 (`TED.DET.BACK`, `det.back`), for
    every team. Read from the user's own export of OLIMPIA after setting dark blue in the game (3 / 11 / 27); the
    studio's writer gives the same three bytes. Seen coming in from an imported file the same day: pink on U. DE
    CONCEPCIÓN and dark blue on LDU QUITO (`docs/GAME_TESTS.md` 50, S4, S6).
  - **A kit card shows the colours the game lets you set on a strip, and nothing else as a colour** (the user, 9 December
    2026: "in kits tab in team edit, show the right colors under each kit and remove the rest ... the number color is
    important, we must have known where its located in the .ted file. don't remove it, find it and link it"; 10 December:
    "i showed you a full video of team editing pages in the game for that reason"). The game's Edit, Strip on a strip with
    a pasted image (the user's film of DEPORTIVO ALAVÉS, 7 December 2026) has Base Colour, Shirt (Base Design, the collar,
    and Design 1 to 4), Shorts, Socks, Captain's Armband, Markings and Paste Image. On the film Shorts, Socks and
    Captain's Armband say "You cannot edit while pasting images", but **shorts and socks are set all the same** (the
    user, 10 December 2026: "you can edit shorts and socks and shoes regardless if it shows or not. similar to the
    shirt"), so both are offered. Markings has Name Print, Squad Number, Chest Number and Shorts Number, each with a Font Colour.
    So under each kit: *Base colour* (the same value as Detailed Settings; on the 1st and 3rd strip also team colour 1
    and 2), *Shorts*, *Socks* and the font colour of *Name print*, *Squad number*, *Chest number* and *Shorts number*, read from the strip's
    record in the team's own file, each red, green and blue from 0 to 63, with *As in the file* once changed. A team the game keeps the strips of shows the seven
    without controls; a kit with no strip in the file yet shows none. The web colours a card used to have (shirt, 2nd,
    shorts, socks, numbers) are gone from it; they stay stored as the studio's drawing colours. What a kit sheet
    carries is shown as *Written on the kit sheet* (shirt and shorts colour, collar number). **The shorts colour is
    looked for on the kit's picture and recorded on the kit whenever its picture changes** (the user, 10 December
    2026: "make the app look for shorts color in the images and record it when it updates the team kits"): the
    `kitCodes` job after every install, Live update or upload keeps it in `kit.codes.shorts`. **The sheet's shorts colour is set for the kit's strip by itself**
    (the user, the same day, asked whether it should be written without a button: "Yes, write it itself"): once per
    kit picture, in the same job, `team.det.shorts` takes it, so the next export writes it into the team's file. Not
    for a team the game keeps the strips of, not for a sheet whose colours could not be placed for sure, and never
    over a shorts colour set by hand (`kit.shortsAuto` is the value the studio put there; `kit.shortsFor` the picture
    it was done for). The card says "from the kit sheet". The sheet's shirt colour is still only offered beside the
    base colour, never taken by itself (`kgShortsAuto`, `kcDue`). Shorts are at byte 32 bit 6 and socks at byte 41 bit 4 of the record, read off the option file
    only (LIVERPOOL red shorts, BORUSSIA DORTMUND black shorts and yellow socks). **Where they are in a strip record** (132 bytes from 1668 + 132 x place):
    name print byte 57 bit 4, squad number byte 62 bit 2 (then the low six bits of bytes 63 and 64), chest number byte
    67 bit 0 then byte 68 bits 0 and 6, shorts number byte 72 bit 0, three 6-bit values each. The option file's ALAVÉS
    1st strip holds white, white, 47/37/19 and white there, which is what the film shows (white name, white number, gold
    chest number, white shorts number). A file with all six changed was imported on 11 December 2026 (`docs/GAME_TESTS.md` 57, FULHAM
    FC): the name print, squad number, chest number and shorts number showed in the colours set; the shorts and socks
    colours are stored and do not show while the strip has a pasted image (the user: "stored but not changed due to image
    being pasted"). Where the collar (Base Design) and the markings' position, zoom, font type and arch are
    is not known (33). **Whether a marking shows is set under each kit too** (the user, 12 December 2026: "the number on the
    chest was "off" means hidden. i need to add this to the editor so that i can turn it on or off when i need based on
    the kit image", and "short number can be left or right or off, and back name can be off"): *Markings shown* has
    *Name print* (Shown, Off), *Chest number* (Shown, Off) and *Shorts number* (Left, Right, Off), each with *As in the
    file* once changed, under the same lock as the colours; a team the game keeps the strips of shows them without
    controls. Only what differs from the file is kept (`team.det.marks`) and written by the next export. In a strip
    record: name print byte 39 bit 6, chest number byte 39 bit 7 (1 shown), shorts number byte 88 bits 5 and 6 (0 off, 1
    left, 2 right). **Why:** the game's own exports of FULHAM FC with one switch changed between each differ in that one
    byte (`docs/GAME_TESTS.md` 59, 12 December 2026). Left and right are as the user saw them (the export with value 2 showed
    "Right") and are **the player's own thigh**, not the viewer's side (the user: "right means the player's right thigh"; the
    card says so); a studio-written file with a switch changed has not been imported yet.
    `TED.MARK`, `TED.stripMarks`, `kgmHTML`, `kgmSet`, `CH.kgMark`, `ACT.kgMarkReset`. *Where:* `TED.stripShorts`, `TED.stripSocks`, `TED.stripNameCol`, `TED.stripNum`, `TED.stripChest`, `TED.stripSNum`, `TED.strips`,
    `TED.detWrite` (app-team-files.js); `kgHTML`, `kgFill`, `kgSet`, `CH.kgCol` (app-team-detail.js); `kitsTab`
    (app-pages.js); `team.det.shorts`, `.socks`, `.names`, `.nums`, `.chests`, `.snums`.
  - **Every colour control is on the game's scale** (the user, 9 December 2026: "the kit editor still use 255 value RGB
    instead of the 63 needed for the game"). The kit designer sets colours as three numbers from 0 to 63 (`col63HTML`),
    never a web colour picker. The colours its artwork is drawn from (shirt, pattern, collar and cuffs, shorts, socks,
    sponsor) are offered only while the artwork is drawn from them: with the kit's saved image they change nothing the
    game shows. *Numbers & name* there is the strip's squad number colour from the team's file, and *Apply colours*
    writes it to the squad number and the name print (`team.det.nums`, `.names`) when it was typed there; for a team the game keeps the strips of it is shown, not offered. *Where:* `kitTab`,
    `ACT.applyKit` (app-pages.js), `kdStrip`, `kdNumFill` (app-team-detail.js).
  - **A web colour from a source becomes a game colour.** Team colours that Live update, Claude, TheSportsDB or an import
    give (`team.colors`, #rrggbb) are turned into 0 to 63 once per value and set through the same linked controls. The
    studio's placeholder blue and white is never written.
  - **A team with any Detailed Setting is written again by the next export** (it is part of `ofHash`), First install and
    Changes only alike; a team without one is not touched by this.
  - **A team untouched but for its Detailed Settings is never built again.** Its own option-file bytes are taken and
    only the settings written over them (`TED.detPatch`): a chosen starter swaps turns with whoever had his, a chosen
    role points to its player's place, and nothing else moves. Checked on 1.FC KOLN on 7 December 2026: a colour, a
    rival, a banner, the goalkeeper and the captain changed 21 bytes and no other. *Why:* building again closes up squad
    places and writes every player again, and the game has refused rebuilt files whose copies it took (AL AHLI SAUDI,
    `docs/GAME_TESTS.md` 46).
  - *Where:* `TED.DET`, `TED.detail`, `TED.detWrite`, `teamDetKey` (app-team-files.js); `TED.build` (app-game-files.js);
    `TED.detPatch`; `ofHash`, `ofPlan` (`detOnly`) (app-option-file.js); app-team-detail.js (`tdFile`, `tdSetCol`, `tdFromColours`, `ACT.teamDetailOpen`).
- **The team sheet follows the squad** (7 December 2026). The squad order table's first 11 turns are the starting eleven
  in the order of the formation's positions, and turn 0 is the goalkeeper. Captain and kick takers are squad places (ten
  bytes at 1564). When a squad changes, `TED.build` keeps a goalkeeper in turn 0 (the first goalkeeper of the list, when
  the player there is not one), and each role follows its player to his new place; where he left, the captain is the
  starter with the Captaincy skill (else the oldest), a kick goes to the outfield starter with the best place kicking,
  and a "joins the attack" place becomes none. *Why:* the user's own export showed a midfielder in goal; the studio's
  ADNOC Pro League export of 3 December had an outfield player in goal in 9 of 10 files and another captain in 9. The
  export check lists both ("Outfield player in goal on the team sheet", "Captain or kick taker on an empty squad place").
- **A named picture carries its mark, and a new strip its ID** (7 December 2026, measured on the 650 files). A file that
  names a crest has bit 7 of byte 103 set (196 of 196, none of the 454 without); one that names a manager photo has bit
  2 of byte 676 set (96 of 96, none of 554) and a number at 674 (0xFFFF in all 554 without; the studio writes 0, as for a
  crest). A strip record's first number is team code << 14 plus the strip's ID (0
  outfield 1st, 1 outfield 2nd, 128 goalkeeper's 1st, 2 outfield 3rd, 3 outfield 4th): the ID says which strip it is,
  not the record's place, and the team's list of strips (ten numbers at 128) names each. The studio writes the marks with
  the names, gives a kit picture put into an unset record the settings of a working strip of the same kind, its ID and
  its line in the list (not for the fifth record, see below), and changes all ten list entries when a file's team code changes. *Not done yet:* the Kits tab
  still names kits by the record's place (the fifth, "GK 2nd", is an outfield strip in every option-file file; in 28
  files the first or second record is the 3rd or 4th strip). *Where:* the `TED.build` wrapper "PES default images"
  (app-boot.js), `tedSetTeamId`.
- **Never empty or remove a club a season leaves out.** A team absent from a season's data (relegated, left its competition,
  unknown to the source) is kept exactly as it is, with its players and memberships. PES has no team limit.
  *Why:* 2026-11-15. *Where:* `batchFromData` (zero-player source skips the club, logs "kept as is"), `compUnlisted`.
  Removals apply only when a source does list that club's squad.
- **A team with no game ID is offered a suggested code, already selected** (2026-11-28, the user: "when offering to assign
  a game ID for a team, suggest (auto select) the league that they came with"). Where the team came from says which
  league's code it gets, in order: the code it had and lost (the code book), the code of its own team file, a code it
  still carries that the game does not have. That exact code when it is free, else the first free code of the same
  league, else the first free code of the league it is filed under. It is selected in Game codes → Teams → Files with no
  Codes and in the *A code for …* popup, with the reason, and Apply is ready; nothing changes until it is pressed. A team
  filed under a league is still offered only that league's codes (the rule above). The two popups of an apply follow
  the same rule and say what they suggest (the user: "creating a competition also has a popup that offers to allocate
  IDs, as well as the new competition update in process and review changes tab. are they covered"): *Where does <the
  competition> go in the game?* selects the slot its own file names, else the vacancy a competition of the same name
  gave up; *Where do the new clubs go in the game?* selects for each club the league it came with (filed under), else
  the one competition this apply added, else the league of the code its file or source says, and that code when it is
  free there. *Where:* `codeCame`, `codeSuggest`, `compAddAsk`, `teamPlaceAsk`, `tpPick`.
- **Team IDs is six sub-headings, one per kind of issue** (2026-11-29, the user: "split Team IDs group into multiple groups
  by the type of issue", the titles agreed first): *Teams sharing one ID* (Must fix), *Teams with no ID* (Must fix; with
  *Use available competition ID* when the league has a free one), *Teams with no place left in their league*
  (Information; *Pick an ID* replaces a team of the league), **Teams not in any league of the game** (Suggestion: no ID
  and not filed under a league the game has, so no league to take one from; **Delete** per team and **Delete them all**,
  asked first with a snapshot; a team listed under *Teams without a league* is left to that section), *Teams on another
  league's ID* (Should fix) and *Teams replacing a game team* (Information). *Where:* `HC_LAYOUT`, `HC_PROBLEMS`,
  `nogList`, `ACT.nogDel`, `ACT.nogDelAll`.
- **A new club is given a code automatically only from its own league, and never one the game fixes** (fixed 2026-11-29,
  the user: "those codes shouldn't have been given away, how did they get to these new teams?"). The automatic team-file
  step (`ensureGameFiles` → `genTeamFile`, since 16 November) gave a club saved without a file the first game code no studio
  team used, fictional leagues and leagues with no project team first, never checking its league or whether the game keeps
  its own team there: 24 clubs ended up on fixed codes (Académico de Viseu on Olympique Lyonnais' 181). Now it takes only a
  free code of the league the club is filed under that the game doesn't fix (`leagueFreeCodes`, `codeSuggest`); with none,
  the club waits with no ID and no file, and the health check offers *Use available competition ID* or *Pick an ID*. A
  national team keeps the rule among national team codes, never a fixed one. Clubs already placed are left as they are.
  For a club already on a code the game keeps whose own team is in the project, *Teams on another league's ID* offers
  **Give <code> back to <team>** and **Give the codes back (N)** (the user: "only if you can give them back to the original
  team", then "yes, give them back"): the own team moves into the code's league, takes the code and the players at it, and
  its old ID becomes a free code; the club keeps its players with no ID (its made-up team file dropped). The others are
  left as they are. *Where:* `gbOrig`, `gbApply`, `ACT.gbOne`, `ACT.gbAll`.
  It waits until the option file's team files are read (`fixedReady`, `pcReady`): until then no code is known to be
  fixed, and right after a reload it put Havre AC on Marseille's 113 and Le Mans FC on PSG's 114 (fixed 2026-11-29).
- **Teams on another league's ID can release it, per team and for all** (2026-11-29, the user: "add a command to release
  the ID from all and keep it free"). *Release the ID* on each row and *Release all IDs (N)* in the header: asked first with
  the list, a snapshot, then the same as *— Free —* on Game codes: the ID goes into the code book as a free code of its
  own league, and the team keeps its players with no ID (Game codes → Files with no Codes offers it its own league's
  codes). An ID the game keeps for its own team is never released; its row says so. *Where:* `wlList`, `wlRelease`,
  `ACT.wlFree`, `ACT.wlFreeAll`.
- **A team with no ID whose league is full is Information, and Pick an ID replaces a team of that league** (2026-11-29, the
  user: "teams group: rename it to Team IDs. for teams with no place left in their league, Pick an ID must offer to
  replace this team with one that already has an ID in the same league. This issue should be tagged as information").
  Game IDs → **Team IDs** (was *Teams*). The row says every place of the league is held and how many of its teams can be
  replaced; **Pick an ID** lists them (holding an ID of that league, not a cup copy, not kept out of the game, not a team
  the game keeps under its own name; those filed under another competition first). The one picked is kept in the studio
  with its players, out of the game (`noCode`, `parked`, its ID in the code book), and this team takes its ID and the
  players at it, after a snapshot. In a league PES fixes nothing can be replaced and the row and popup say so. *Where:*
  `tidSwapCands`, `ACT.tidSwap`, `ACT.tidSwapOk`, the `noplace` row.
- **A team with no ID in a known competition can use one of the competition's free IDs from the health check** (2026-11-28,
  the user: "add use available competition IDs for all and for each ... for the teams that competition of is known").
  Health check → Game IDs → Team IDs: a team with no ID that is filed under a league the game has gets **Use available
  competition ID (N)** as its first fix, and the header **Use available competition IDs (N)** does every such team (asked
  first). Each team gets its own ID, the suggested one first (`codeSuggest`); a league with fewer free IDs than teams
  serves them in name order and the others' rows say none is left. It is the Game codes allocation: a snapshot, the code
  is the team's, and the team takes over the players at that code. A licensed team's code is never offered. *Where:*
  `tidPlan`, `ACT.tidUse`, `ACT.tidUseAll`, `tidApply`.
- **A competition update fills the places of the teams that left with the new teams that have no ID** (2026-11-28, the
  user: "teams with no ID must not show as in-the-game, and their ID must be given to a new team. any competition update
  must treat new teams with no ID by filling the slot of the one that is removed"). The teams of this season's list that
  have no game ID (already in the project, or new with the update) each take the place of a team that left, in name
  order: the *Take ID off* row then reads "… and X takes it", and the notes list every pair. Applied, the team that left
  is out of the game (kept in the studio) and X holds the code, is filed under the league and takes over the players at
  that code (`applyBatchRun`, `op: 'codeoff'` with `toTeam`; `pcTeamTake` after the apply). A club placed this way is not
  asked about again in the new-clubs popup. New teams left over when no more places are freed are named in the notes.
  **A league PES fixes is the limit**: its teams keep the game's own names and none can be replaced, so nothing is
  freed there and the notes say the new teams cannot take a place in it (Liga Argentina: 26 places, all fixed). A team
  filed under a league on a code of another league is tagged "In the game in <that league>", not "In the game": it is
  not one of this league's teams there (`placeTag`).
- **A club's name is compared and looked up in its short form, in any language** (2026-11-28, the user: "Fußballclub
  Heidenheim 1846 is FC Heidenheim 1846, the commands need to ignore the first word or translate it ... or teams with
  similar language issue"). Two faults kept such a team from being found anywhere: letters with no accent to strip (ß,
  ø, æ, œ, đ, ł, ı, þ, ð) became a gap in the name, and a long-form word was never the short form the sources use. Now
  those letters are folded to plain ones (`norm`), and long forms are rewritten to their abbreviation (`clubShort`:
  Fußballclub → FC, Sportverein → SV, Club de Fútbol → CF, Associazione Calcio → AC, Futebol Clube → FC, Spor Kulübü →
  SK …), wherever names are compared (`coreTokens`) and wherever a name is sent to a source (`srcApi`). The team's own
  name in the project is not changed. A new long form goes in `CLUB_LONG` (app-core.js), nowhere else.
- **eFootball's team ID is the game's team ID: it decides which club a source's team is, before the name** (2026-11-28,
  the user, Liga Argentina: "7 teams ... not listed for 2026/27 ... this is wrong"). Three of the seven were listed,
  under other names: eFootball's "Unión Santa Fe" (2538) is the option file's UNIÓN (2538), "C.A. Tucumán" (2719) is
  ATLÉTICO TUCUMÁN, "Central Córdoba" (4995) is CENTRAL CÓRDOBA SDE. Matching by name took them for new clubs, added a
  copy of each, and reported the real ones as gone. A competition's team list (`liveClubFor`, `efClubByCode`) and a
  team's eFootball look-up (`efTeamFor`) now take the project's team at that game ID when it is the game's own team
  there (`gameOwnTeam`) and the two names share a word (a club put on another club's code is not it: the Saudi clubs
  sit on Indonesian clubs' codes). The copies an earlier update added are named in the batch's notes as copies, with
  the club each one is, and are not counted as teams that left.
- **A competition update reports the teams that left and suggests taking their game IDs off** (2026-11-28, the user:
  "when updating a competition, report and suggest taking team IDs off the removed teams. add this to process and review
  changes page"). A league has a fixed set of team codes in the game, so a team that left still holds one a team that
  joined needs. The batch's notes name the teams that hold a game ID, with the code, and each gets a row under Changes,
  **Take ID off**, ticked by default (the user, the same day: "tick them by default"; first unticked): applying the batch
  frees the IDs unless a row is unticked, and the note says so. The rule above still stands for the club itself, which
  is never removed or emptied. Applied,
  the team is kept in the studio with its players, out of the game and of every export (`noCode`, `parked`), and its
  code is a free code of its league (`codeRecord`); it can be given a code again on Game codes. Leagues only; never a
  cup copy, a team with no ID, or a team the game always has under its own name. *Where:* `compUnlisted`, `compOffAdd`,
  `applyBatchRun` (`op: 'codeoff'`), `itemHTML`.
- **Clubs a competition update lists that the project lacks are built in full** (squad, ratings, kits, crest). *Where:* `queueNewClubs`.
- **Cups never change a club's league.** A cup only adds participants (`comp.teams`); in PES cups use the league clubs, so cup
  copies of league clubs are merged into the league club (health check "Cup copies").
- **An import reads the teams and data first, then links the images to them** (the user, 2026-11-23). Images named inside a
  team or competition file in the same import go to that team or competition, including a new one: its crest, manager photo
  and kits come with it. Files are read in any order and linked once everything is read, so an image is never "Not matched"
  only because its team is new. *Where:* `impTedStep` (a new team's kits), `tedLinkImages`.
- **Add to Option file is one page in three steps, with no tables of its own** (2026-11-26, the user: the Import files
  tab "is a miss ... rebuild it in a very confined and user friendly way (so many tables now)"; the tab's title is his).
  *1 Add files*: files, folders or ZIPs of any format the studio reads; one line says what was read. *2 What goes
  where*: one short list of folding sections. *3 Check and import*: every change in a folding tree with ticks
  (`impChangesHTML`), worked out by **Check the changes** and installed by **Import N changes**. The page is
  `js/app-import.js` (`ixPageHTML`); the reading, matching and installing are the engine that was there. The old page
  (built by patching one function's output in three other places, with the "What each file is for" table and two
  sub-tabs) is gone; its code is in `D:\PES21-local-test\archive\2026-11-26-before-import-rebuild`.
  - **A competition from a file is added or it updates the same competition, nothing else** (`ixCompSame`: the same
    competition is one of that name, never one that only holds the file's code). **Add** goes through the competition
    creation module for every new competition in turn (`compAddGate`): the place question offers only free places and
    competitions that can be replaced, and **opens on the competition whose code the file is for** (the user,
    2026-11-26: "auto select the competition that the file intended to replace by default, but keep the choices").
    A cup's file is a cup, so it is offered cup places (`impCedStep` sets the type from the code's slot).
  - **A team from a file is an update or an add.** The row offers *Update <the team it matched>*, *Add as a new team*,
    and *Update another team…* for a wrong match. A new team gets its league and code right after the import
    (`teamPlaceAsk`).
  - **Images the files name need nothing**; only images no file names are listed, in a closed section.
  - A choice changed after the changes were checked clears them, to be checked again (`ixChanged`).
- **On Import / Export, a discard deletes the imported files, after a warning** (2026-11-25, the user: "during imports, any
  discard must delete imported files with a warning", "in import export page only"). The Import tab's discards are **Clear** (beside the line that says what was read) and, after the changes are checked, **Discard** (**Close**
  when the files change nothing). The "Read N files" card and its Dismiss went with the old page (2026-11-26). Each first says what goes and asks
  ("Delete the files"): the files read for the import (held in the browser until installed) and the images the check added
  to the project that nothing uses. Discard deletes the read files too, not only the checked changes. Nothing installed is
  touched; the studio's own clear after an install asks nothing. Process and Review's Discard is not covered by this rule.
  *Where:* `impHeld`, `impAsked`, the `ACT.impClear` and `ACT.impPlanDrop` wrappers (`js/app-comp-add.js`).
- **Images are listed in three folding groups:** not matched, matched to your teams and competitions, and for new teams.
  - An image a game file names keeps the type that file gives it, and is never guessed over.
  - An image nothing points to starts at **Select type…**: never guessed as a kit from its size alone.
  - Its "Goes to" list opens once a type is chosen. Until then it is kept as an extra file, never "skipped".
  - Images for new teams show the team they come with, with no dropdown that would do nothing.
  *Where:* `impImagesHTML`, `impGuessImage`.
- **"Replace existing values too" ticks every file**, the ones already in your system included. *Where:* `impTickAll`.
- **A new competition goes through the adding-competition process, however it arrives** (Live Update, an imported .ced, an
  update file, a spreadsheet). It asks for a vacancy or a competition to replace before anything is applied. *Where:*
  `compAddGate` in every apply.
- **A new club chooses its league, then one of that league's free codes** (the user, 2026-11-23: "give the user the choice to
  select the league then carefully select the right code"). A new club takes no code when it is added. The code its file or
  source carries is only a suggestion, and no background step gives it that ID either (`assignIds` skips a club with a `fileTeamId`: that is how the Saudi clubs once took codes other teams held). Right after the apply, when a replaced competition's codes are free, one popup lists
  every new club with:
  - a league: only leagues with a free code, the new competition included;
  - a free code of that league: the suggestion when it is free there, else the next code no other club in the popup has.
  A licensed team's code is never offered, and no two clubs get the same code. The club is filed under that league and takes
  over the players at its code. A club left without a code waits in the Health check. *Where:* `teamAddPrep`, `teamPlaceAsk`.
- **The season turns over on 1 September** (2026/27 = 1 Sep 2026 – 31 Aug 2027). A hand-set label stays until the next 1 September.

## 6. National teams and the World Cup

- **There is always exactly one World Cup with every national team.** It keeps the last edition's title and logo until a newer
  edition's name and logo are published; only the international search may change them. It can't be deleted and national teams
  can't be removed from it. *Why:* 2026-11-15. *Where:* `ensureWorldCup()`, `allowWc`.
- **A footballer has separate records at his club and in his national team.** Matching never crosses that line, and a player
  stays at his club when he joins his national team. National teams get no "Keep at" suggestion in the health check.
- **National teams use their country's flag as emblem.** Except a national team from the option file: it keeps the option file's choice (the game's own crest when its file names none) unless you pick "Use flag".

## 7. Players

- **Each player is listed once per squad**; one shirt number per player per squad. Special eFootball cards are dropped from squads.
- **Two different players on one game ID are not one player in two clubs.** The option file sometimes puts two players on
  one record (M. Samuelsen at AAB and Marc Guiu at Chelsea, both 109047; 28 such IDs in the 2026-27 file). Players on one
  ID are the same man only when their names share a word (initials aside, spellings run together: "Abdullah Alkhaibari"
  and "A. Al-Khaibari"); otherwise the health check lists them under *Different players on one game ID* (never under
  *Same player in two clubs*, whose "Keep at" would delete the other man), saying which one the game ends with (the
  player in the part it imports last, WEPES/1 … 7; same part: not known). *Keep it with …* takes the ID off the others:
  they keep their place in the squad (`p.codeOff`, never linked back by name) and **each takes an available player ID at
  once** (the player-code planner; `codesFor`); his own club or national-team copy keeps it. **Allocate free IDs**
  in the group header does every shared ID in one step: the ID stays with the player the game has there now, every other
  player gets an available ID (one confirmation, a snapshot first). Anyone left without an ID opens *Make room*. *Why:* 2026-11-21, the user. *Where:* `samePerson`, `idShared`, `sharedIds`,
  `codeOff`, `ACT.sharedKeep`, `findDuplicatePlayers`.
- **The same player in two clubs** is resolved by looking up his club for the current season (one queued job, in batches) and
  suggesting that club. **Keep all at the smaller squad** (section header) is the quick alternative: each player stays
  at the club with the fewest players (counted as his turn comes; tie: the club where he is rated higher) and leaves the
  others; national teams are untouched, one confirmation, a snapshot first, one undo step (`ACT.dpSmallAll`).
  *Why:* 2026-11-21, the user.

## 8. Images

- **Keep the game's own images; every image you import takes space.** The game keeps each type of image in a store of its
  own: the seven types of Edit → Data Management → Import/Export → Import Images, which takes JPEG or PNG of 64 × 64 to
  2048 × 2048: **Strip (L)** (2048 × 2048), **Strip (S)** (1024 × 1024), **Team Emblems** (256 × 256), **Competition
  Emblems** (256 × 256), **Manager Photo** (256 × 256), **Stadium Image** (1024 × 512), **Sponsor Logo Image** (256 × 128).
  You choose the type when importing; kits can go to either Strip store. The space table names its rows the same way (the kit
  row follows the export's kit size: full size Strip (L), 1024 Strip (S)). Strip (L) holds only about 70, so kits are
  imported as Strip (S). Its own images take no space; the
  option file's and every imported image do, and once a store is full the game refuses the rest. In Edit you can delete only
  imported images, never the game's own, so deleting every imported image and importing again always fits what fitted before.
  An image whose name is already in the game is overwritten in place and takes no space; a new name takes one. So: never
  replace a game image with a made-up one, and when a club takes over a slot, reuse names already in the game where possible.
  The stores are measured in file size, not count: the game's "approximately N left" is an estimate, it may take one or two
  more or fewer, and large files fill a store sooner. Kits are kept in two stores, Strip (L) and Strip (S). *Why:* 2026-11-19,
  the user's PS5 test with the 2026-27 option file installed: Strip (L) 70 imported and full, Strip (S) 715 and full, emblems
  full in one store (20) and 10 left in another (50), manager photos 169 and full, stadium images about 11 in all, sponsor
  boards with plenty of room; the user had to delete imported emblems to fit the test's crests.
- **A new or updated image goes in only under a file name the game already has.** The game keeps imported images by name, and
  its stores are nearly full, so an image under a new name usually fails to import; one under a name the game has overwrites
  that image in place. So: an updated image of an option-file club or competition keeps its file name and path; a club or
  competition that takes over a code (Game codes) writes its images under the names the game has for that code, the old
  holder's (kept in the studio after it lost the code: `codeOrigTeam`, `codeOrigComp`, `codeImgName`), at the old holder's
  paths, and its team or competition file names them; a slot the old holder left to the game's own image gets a new name only
  when the team has an image for it, and that counts as a new image. Paths written again are not listed as removed. Both
  exports follow this (`ofPlan`, which Partial Export uses too). **When the new images don't fit** the free space (the image space
  table on either export), the user exports the complete option file (First install), deletes every imported image in
  Edit on the PS (the game's own stay), and imports it all. *Why:* 2026-11-19, the user: "updated images can only replace
  files with the same name in the game, otherwise the import will fail".
- **Image space is counted.** Room for a type = the images of that type imported in the game + the free spaces the game shows.
  *Imported in the game* is what the game says; left empty, it is the option file's images of that type and the new ones
  confirmed since. A store can hold fewer than the option file has: stadium images, about 11 in all (2026-11-19), against
  119 in the 2026-27 option file. The export cards on Import / Export → Export Option File has an *Image space in the game* table: per type, the
  option file's images, *Imported in the game*, *Free in the game* (both entered from what the game says), room in all, what this export adds and what it
  only overwrites, and "fits" or "N too many". *First install* compares its whole set with the room (after deleting every
  imported image in Edit); *Changes only* compares its new names with the free spaces. Confirming an export takes what it
  added off the free spaces, adds it to an entered imported count, and records its new names as in the game
  (`settings.imgSpace`: `imp`, `free`, `inst`; `spaceBase`). Partial Export
  shows the same table for what it adds to what the game has (as Changes only counts it); it confirms nothing, so it
  changes no count. *Where:* `SPACE_KINDS`, `ofSpace`, `imgSpaceRows`, `ofSpaceHTML`,
  `IN.imgFree`, `ofApplyInstall`.
- **A partial option file in the package list has an *Import* button** (the user, 12 December 2026: "files marked as
  partial in import option file tab should have import button to import it again"): it fetches the stored copy's files
  and reads them into Add to Option file as if its ZIP had been dropped there; what is imported is still ticked and
  applied there, so the button alone changes nothing. One whose ZIP could not be read has no button. *Where:*
  `ACT.ofReimport`, `VIEWS.optionfile` (app-option-file.js).
- **A new outfield 3rd kit starts in the team's second colour** (the user, 12 December 2026: "when the system
  automatically generates a third outfield kit, let it use the second team color"): shirt, shorts and socks in it, the
  first team colour as trim, so a 3rd kit with no picture starts from those colours ("A kit with no picture is the game's own kit"). The second colour is team colour 2
  as changed in the studio, else the team file's (read first by *Add kit*; elsewhere only when already read), else the
  team's second club colour. A kit that already exists, or one a source gives colours for, is not changed. *Where:*
  `teamCol2`, `teamKit` (app-core.js), every place a kit is made for a team.
- **A kit with no picture is the game's own kit, made of the strip's values: no picture is drawn for it** (the user, 12
  December 2026: "instead of generating a kit image, make the app generate a kit using the game variables"). At export
  such a kit gets no picture and no picture name (a name the starting file has there is cleared; the strip's own values
  stay), so the game shows its own kit from the strip record. Its values are what the Kits tab shows: the file's, with
  what you set there. Where the team's file is not its own (a template, a file the studio generated from one, or the
  option file's file of a code the team took over), the values are another club's, so they start from the kit's
  colours: base colour = shirt, shorts, socks, the four font colours = the number colour, team colour 1 and 2 with the
  1st and 3rd strip's base colour; the Kits tab marks them "from the kit's colours" and what you set wins. **Not
  written: the shirt's Base Design (collar) and Design 1 to 4**, which stay the starting file's, because where the
  record holds them is not known (`docs/GAME_TESTS.md` 33 and 60). Not written either: a strip the file has no record for, other than a 3rd made from the 1st (next rule), and any strip of a file that leaves its strips to the game. Not yet seen in
  the game (60). The kit designer still draws a kit from colours for its preview. *Where:* `TED.kitSeed`, `TED.detMerge`, `TED.hex63` (app-team-files.js),
  `kitSeedable`, `TED.build` (`kitSeed`, `kitName:`) (app-game-files.js), `ofPlan` (`names.noPic`), `tdSeed`, `tdVal`,
  `kgVal`, `kgSeeded` (app-team-detail.js).
- **An outfield 3rd kit with no picture is made from the 1st strip** (the user, 12 December 2026: "use the 1st kit as a
  template and change the variables that we know with the known color to create the 3rd. make sure the colors of the
  markings contrast with the kit color"). When the file has no 3rd strip, the export copies the 1st strip's whole record
  (so its design, collar and markings' layout are the 1st kit's), gives it strip ID 2 and a line in the team's list of
  strips, clears the picture name, and writes what is known in the 3rd kit's colours: base colour (also team colour 2),
  shorts, socks and the four font colours. Only in a file that carries its own strips, and only when a 1st strip is
  there. **A marking's colour must stand out from what it is printed on**: the kit's number colour when its lightness
  differs enough from the shirt's (the shorts', for the shorts number), else near black (4/4/4) on a light kit and
  white on a dark one; this holds for every kit filled from its colours. Colours you set on the Kits tab are left as
  set. Not yet seen in the game (`docs/GAME_TESTS.md` 60). *Where:* `TED.build` (`newStrips`), `TED.kitSeed`,
  `TED.contrast63`, `TED.lum63`, `ofPlan`.
- **The shirt colour written on a kit sheet is set as the strip's base colour by itself, as the shorts colour is** (the
  user, 12 December 2026: "Al Ittihad have kits with written color codes but none of the values got updated"; AL
  ITTIHAD's sheets were read, 7/7/7 and 59/25/6, and only the shorts had been set, the shirt colour being a button under
  the kit). Once per kit picture (`k.baseFor`), in the kit-reading task; never over a base colour you set (`k.baseAuto`
  is the value it put there), not where the game keeps the team's strips, not for a cup copy, not when the reading is
  unsure. The 1st strip's base colour is team colour 1 and the 3rd's team colour 2, so those follow. The collar number
  is still only kept with the kit: where the file holds it is not known (`docs/GAME_TESTS.md` 33, 60). *Where:*
  `kgBaseAuto` (app-team-detail.js), `kcDue`, `JOB_RUN.kitCodes` (app-kit-codes.js).
- **Every kit card with a picture has *Read kit info*, after *Open in kit designer*** (the user, 12 December 2026:
  "give me a button after open in kit designer to read kit info for each kit"): it reads that kit's picture again and
  applies it (the numbers kept with the kit, the strip's base colour and shorts), the same as *Read the sheet again*
  under the numbers. *Where:* `ACT.kcAgain` (app-kit-codes.js), the kit card in app-pages.js.
- **Tools for every team has *Read kit data from the images*** (the user, 12 December 2026: "in 'Tools for every team'
  add a command to read kits data from the images"): asked first, it marks every kit picture of every team to be read
  again and starts the one kit-reading task (settings written on the sheet, and the shorts colour for the kit's strip).
  Numbers typed by hand and a shorts colour you set stay. Also in quick find. *Where:* `ACT.kcAll` (app-kit-codes.js),
  `toolsHTML` (app-health.js).
- **A rebuilt team file always names the code its team holds** (12 December 2026). The export writes the team's code
  into every place a file names it, whatever the source record says the file's code is, and a file read at another code
  than the one inside it (`settings.ofFileCode`, the health check's *One team code, two different teams*) is never
  copied as it is. **Why:** the full export of 12 December wrote LE MANS FC and JOBAZAVAR in the folders of their new
  codes with 4240 and 4040 still inside, beside FC SHERIFF's and CHARLOTTE's files (`docs/GAME_TESTS.md` 61).
  *Where:* `ofPlan` (`teamId:code`, `reCoded`).
- **Codes 127 and 128 are never offered** (the user, 12 December 2026: "just stop the system from offering"). 128, the
  game's Bayer Leverkusen, refused FC BARCELONA's file ("prohibited", `docs/GAME_TESTS.md` 61); 127, FC Bayern München,
  is the same kind: `WEPES.zip` has a file on neither and carries both clubs on other codes. They count as codes the
  game has no place for (`notInGame`): not free, not offered by Game codes, the health check or the pools, tagged
  "takes no file" on Game codes, and a team holding one is not exported until it has another code. Other codes the
  option file leaves empty are not judged: 4110 took O'HIGGINS's file and refused two others (`docs/GAME_TESTS.md` 52, 63: open). *Where:* `GAME_REFUSES`, `notInGame`, `placeSets`
  (app-boot.js).
- **Tools for every team has *Generate missing kits*** (the user, 12 December 2026: "also add generate missing kits"):
  asked first with the counts, a snapshot taken, every team without an Outfield 1st, Outfield 2nd, Goalkeeper's 1st or
  Outfield 3rd kit gets it with no picture, so it goes out as the game's own kit from the strip's values (the rule
  above; a 3rd is made from the 1st strip). Colours: the 1st in team colour 1 with colour 2 as trim and shorts, the 2nd
  the other way round, the 3rd in team colour 2, the goalkeeper's dark, the number colour standing out from the shirt;
  team colours are the team file's where it can be read. Cup copies are left out, and so is a team whose file leaves its strips to the game (read first; the game keeps its kits); a kit a team has is never changed;
  one history entry, so Ctrl+Z undoes it. *Where:* `ACT.kmAll`, `kmKit`, `kmMissing` (app-kit-codes.js), `toolsHTML`.
- **Ctrl+Z anywhere undoes the last action, with a note** (the user, 12 December 2026: "add a general anywhere-command
  Ctl+Z to undo the last action in the app", "with a note"). It puts back the newest change of the change history that
  is not itself an undo and has not been undone, at once, and a note names what was undone and how many values; pressed
  again it undoes the one before, and the history marks the entry "undone". Not while typing in a field (the field's
  own undo) nor with a popup open. It undoes what the history records, changes to teams and their players; a value
  edited again since is left alone. Also in quick find. *Where:* `ACT.undoLast`, `undoEntries`, `historyHTML`
  (app-team-files.js), `QF_ACTIONS`.
- **The studio draws crests and logos only.** A team or competition without a crest or logo gets one drawn from its
  colours and short name (national teams: the flag), generated images are
  marked so a real one found later replaces them. **No placeholder manager photo, stadium or sponsor board is drawn or
  exported:** the slot is left empty, so the game shows its own image and no space is used. *Why:* 2026-11-19, sponsor boards
  are the scarcest store (see above).
- **Never invent a face:** a manager without a photo keeps the game's own.
- **An image name the option file leaves empty means the game's own image.** A team file that names no crest shows the game's
  built-in crest (478 of the 2026-27 file's 679 team files), so the studio draws nothing for it, never exports one, and the health
  check and Missing emblems don't list it. This includes national teams: no flag unless you choose one ("Use flag"); the health
  check doesn't suggest a flag for a national team that keeps the option file's own crest. Likewise a game league with no competition file
  (`gameLeague`) is one of the game's own competitions: no file, ID or logo is made for it. *Why:* 2026-11-18, a fresh build from the option file
  showed 3,534 "changes" the user never made: drawn crests and made-up competition files. *Where:* `ofGameCrest`, `ofGameComp`,
  `needsCrest`, `needsLogo`, `needsCompFile`.
- **A fresh build has no changes**, on every counter: Changes since baseline, Changes to export and the export's Changes only. The
  automatic steps after a build run before the baseline snapshot (`finishFresh`), one image run at a time. A second file for a
  team slot is the option file's own layout: it is kept, never shown as removed, and rewritten with the team's data when the team
  changes (`t.of.copies`). *Why:* 2026-11-18, the user found 34 "Removed" files in a project they hadn't touched.
  Starting over while signed in also clears the browser's own copy, so signing in can't carry an old project back.

## 8c. Project backup on this computer

- **When the studio runs from this computer, the whole project is also kept on disk.** A browser's own storage is not a
  safe only home: the Claude app's browser pane empties it between sessions. The backup is one ZIP (teams, players,
  competitions, team files, images that aren't the option file's, settings, the review queue, history and the baseline
  snapshot; option-file images stay references), written about 3 minutes after anything changes and on request
  (Settings → *Backup on this computer*), the one before kept beside it. An empty project is offered the backup before
  anything else. Folder: `LOCAL_BACKUP_DIR` in `.env`, else `data/backup/`. It does not exist on the website, where
  signed-in projects are saved to the cloud.
- *Why:* 2026-11-20, the user's whole local test project was lost overnight; it was rebuilt from the baseline and a
  Changes only export. *Where:* `localBackup`, `localRestore`, `bkSig`, `xferAutoOffer`, `server.py` (`_local_api`:
  `/api/local/backup`).

## 8b. A page never redraws itself in a loop

- **A background step redraws the page only when it changed something, and never from inside its own promise chain**
  (`setTimeout(rerender,0)`), and **a page asks for a background step only when that step has work to do.** A page that
  asks for a step every time it is drawn, with a step that redraws the page every time it finishes, never ends and locks
  the browser. *Why:* 2026-11-20: after any squad change on the Health check (Remove duplicates, Take over…) the page
  froze: it asked to read the player codes again while the squad was being re-checked, the read had nothing to read and
  redrew the page, which asked again, without ever letting the re-check finish. *Where:* `pcLoadAll` (returns at once when
  ready; redraws only if it read something), `noFileScan`, `healthIssues`.
- **A safety net stops any such loop:** more than 12 redraws asked for by the app in 8 seconds with no click or key holds
  redrawing for 10 seconds, says so, and records what asked (`pes21ui.loop`). *Where:* `rerender`, `RR_GUARD`.
- **The page is not redrawn while a file window is open, and no choice of files is lost.** A redraw replaces the
  `<input type=file>` the window belongs to, and the chosen files go nowhere. Redraws wait until the window closes, at most 10
  minutes. If an input was replaced anyway, its files are handed back to the page. *Why:* 2026-11-23: two ZIPs chosen at once
  in Import files did nothing online, while one at a time worked. *Where:* "file windows" in `app-boot.js`.
- **Nothing fails silently.** An empty choice, a read that stops, or any error with no message of its own gets a note
  ("Something went wrong: …"). One entry in a ZIP never stops the rest of the ZIP: before, one `.html` page stopped the
  rest and was blamed on the whole ZIP. *Where:* `impIntake` (ZIP loop), the Import files listener, "something went
  wrong" in `app-boot.js`.
- **Files that match nothing are added, never skipped** (the user, 2026-11-23). Any file the studio doesn't read goes through
  the check and Process and Review with the rest, marked "Not matched". Unless it is unticked, it is kept as an extra file at
  its path inside the package and written with Partial Export. That covers `.html`, `.cpk`, RAR, stray JSON, and an image no
  game file or name points to. Only Windows system files (Thumbs.db, desktop.ini) and files that can't be read at all are
  left out, each with a note. *Where:* `impUnmatched`, `impLooseImages`, the extras step of `ACT.impCheck`.
- **`?safe` in the address opens the Overview with nothing restored**, the way back in when a remembered page won't draw.
- **A generated team file is a shell, not a game file.** Its player records are made up: none counts as "the game has
  him", in the export or in the checks. *Where:* `teamPlayersFor` (`src.generated`), `recFromAnyFile`.

## 8a. Pages remember how they were left

- **Every page comes back as you left it** (this browser only), also after closing the studio: its tab, filters, find text and
  the team that was open; where it was scrolled to, the page and the scrolling boxes inside it; and its collapsible items.
- **Every collapsible item is closed by default** and stays as you leave it. No page opens one by itself, whatever it holds
  (a group with must-fix issues included).
- **This is one shared layer, not per-page code.** A new page gets it without doing anything: a new collapsible is a plain
  `<details>`; a new page-state value (a tab, a filter) is added to `UI_KEEP`. Only small plain values are kept, never
  plans, files or selections.
- *Why:* 2026-11-20, the user: "keep the last status and scroll location of the pages in all the pages of the app, and make
  all collapsible items collapsed by default and saved how the user left them". *Where:* the "pages remember" block after
  `render` in `index.html` (`UI_KEEP`, `uiRestore`, `uiSaveSoon`, `detApply`, `detKey`, `scRestore`, `scNote`), stored
  under `pes21ui.state`, `pes21ui.open` and `pes21ui.scroll`.

## 9. Health check

- **The plain answer first** (ready / almost ready / not ready), one button for the safe fixes, then the problems in a fixed
  layout, each with why it matters.
- **Every health check row looks the same** (2026-11-22, the user): the level's coloured dot (its name only on hover and for
  screen readers, never written in the row), the title, the explanation under it in smaller grey text, the buttons on the
  right; a tick box or thumbnail, where a section has one, comes before the dot. Every section draws its rows with the one
  helper, `hcRow` (app-core.js), and its "N more" row with `hcMoreRow`; no section has its own columns or a table. **No
  "Open" button** (2026-11-23, the user): the title opens its subject (team page, competition, player); `hcRow` takes any
  "Open…" button out of the actions and puts its action on the title, or uses `o.subject`. Where there is nothing to
  open (a deleted team's file, one of the game's own competitions), the title is plain text.
- **What the export notes, the Health check finds first, in its own place and with a fix** (12 December 2026, the user: "i
  don't see why the system can recognize issues right before export while health check is meant to be doing that and offer
  fixes for them"). The export's notes are not copied into a group of their own (tried and undone the same day): every kind
  of note has a check in the Health check, in the group the issue belongs to. Players left out because no game file has
  them: *Game IDs → Transferred players* (`noFileFind`); names and crests the game keeps: *Team details → Names and crests
  the game keeps* (`ruleKept`, fix `ruleGiveBack`); a broken squad written again: *Cases of "---" → Team files the export writes again* (Information, nothing to press); a team with no code:
  *Files not in the game*. Add the Health check's row whenever `ofPlan` or `TED.build` gains a note. **A check that could
  not finish says so**: a team whose file did not load is listed under *Teams that could not be checked* with *Check again*,
  never passed over. **A file the project no longer holds is an answer, not a failed read** (`pcBookRec`): a code-book
  entry pointing at a deleted local file means no game file has that player. Why: on 12 December 2026 the export left 37
  players of four Roshn teams out while the Health check listed nothing, because each missing file counted as a failed read
  and the whole team stayed unchecked. The export's dry run (the Export page's preview) builds no team file, so it does not
  write these notes either; only the Health check and the real export do.
- **A team or competition meant for the game that has no ID is a Should fix** (12 December 2026, the user, of FC Barcelona
  and Le Mans FC: "this is a should fix"; the sub-group's name is the user's: "teams intended for the game with no ID").
  *Game IDs → Teams intended for the game with no ID*, by the same test the export uses for its note (`hcNoCodeLost`: not
  kept out of the game; a team with players whose squad is not kept by a rule). The ones kept out of the game stay
  Information under *Files not in the game → Without a code*. Merging the two lists was tried and undone the same day
  ("undo").
- **Similarly named teams says what differs** (12 December 2026, the user: "many teams are copies from each other now but the
  health check does not recognize that"). A pair that is not identical has a line "They differ in: …" (`simDiffs`), led by
  "The same squad." when the two list the same players by name. A nationality only one club of the pair has filled is not a
  difference (the user, the same day: "Yes, ignore it"); two different nationalities are. *Identical info* is `simDiffs`
  finding nothing (`simSame`), so the tag and the line cannot disagree. Fields that say which picture a kit's colours were read
  from (`shortsFor`, `baseFor`, `baseAuto`) are links like `img`: never compared and never copied (`SIM_KITKEEP`). Any new
  kit or player field that is a link or bookkeeping goes in `SIM_KITKEEP` / `SIM_PKEEP` when it is added.
- **The Health check lists the teams the game keeps in a league of the project** (12 December 2026, the user: "the health
  check is supposed to know what team does not belong to the league it sets in"). A league in the game is a fixed set of
  codes; a code of the league that no team of the project holds gets no file, so the game keeps the team the option file
  put there (PERSITA TANGERANG and MADURA UNITED in the Roshn Saudi League after the import of 12 December 2026).
  *Competition details → Teams that don't belong in their league*, Should fix, one row per code the option file has a file
  for; a code with no option-file file is the game's own team of that league and is not listed. The "Other Teams" pools are left out (the user, the same day: "ignore teams in 'other' pools"). **No Hide or Delete is
  offered**: no file is known to hide a team (GAME_TESTS 62; HiddenAFC.ted is an ordinary team file), so the only fix is
  giving the code to a team on Game codes. Since 15 December 2026 these rows are in one group with the teams not on
  their league's list (above, "One group for both findings"). (`hcLeftPlaces`, app-health.js; `lgOutHTML`,
  app-sources-fixes.js.)
- **The number of teams of the Roshn Saudi League, the Bundesliga and the MLS is chosen in the studio, and the codes a
  league gives up count as its pool's** (the user, 12 December 2026: "add the selection of number of teams needed for those
  3 leagues. For user to choose. The others automatically move to other Asia, other Europe, and other Latin America";
  "roshn not russian"). These are the game's three leagues that can be set to 20, 18, 16 or 14 teams (PAS, PEU and PLA
  League). The choice is on top of **Teams in competitions**, in *League size in the game*, one row per league, and is
  kept in `S.settings.leagueSize` (nothing kept = 20). It records what the user sets in the game; no file carries it.
  **It is not a health check item** (the user, 15 December 2026: "League size in the game is not an issue. move it to the
  competition teams view on top"): the Health check has no section and no row for it.
  - **The last codes go to the pool by themselves** (the user, the same day: "this should automatically move the last
    codes to the 'other' pool of the same continent"). When a size is chosen, each team of the league on a code it gives
    up takes a free code that stays (the one that stays longest first) and stays in the league, so the code it leaves is
    free in the pool; when no code that stays is free, the team goes with its code and is filed under the pool, where the
    game shows it. Set larger again, a team of the pool on a code that came back is filed under the league. Only teams
    filed under the league or its pool are touched. One question first, naming every team and code; none when no team
    moves. A team that cannot change code (`teamMoveWhy`) goes with its code. *Keep … in the league…* on the row opens
    *A code for* for a team that went to the pool while a code that stays is free (`leagueSizePlan`, `leagueSizeRun`).
  - **The PAS League (Roshn) gives up two fixed codes per step to Other Teams (Asia):** 2409 and 2693 at 18 teams, 2407 and
    2408 at 16, 2401 and 2692 at 14 (the user: "No need for game test. It is proven"; the pool's own two codes, 289 and
    5174, are "the two already exist in other asia"). At the size chosen, a code the league gave up is a code of the pool
    everywhere (`slotLeagueOf`): it is not a free code of the league, it is offered as a pool code to a club of the pool's
    continent, and it is not listed under *Teams that don't belong in their league*. `slotHomeOf` is the league at full size.
  - **Those codes are given last** (the user: "those IDs will be the last to be given"): the 14 codes that stay first, then
    2401 and 2692, then 2407 and 2408, and 2409 and 2693 last, wherever a code is listed, suggested or given by itself. A
    team's own old code is not suggested when it leaves earlier than a free code of the league.
  - **The Bundesliga's and the MLS's codes that leave are not known yet** (no list like the Asian one has been seen), so
    their size can be chosen but all 20 codes stay listed in the league, and the row says so. Add their lists to
    `LEAGUE_DROP` when the user gives them (GAME_TESTS 65).
  *Where:* `LEAGUE_DROP`, `leagueSizeOf`, `leagueGone`, `slotLeagueOf`, `slotHomeOf`, `codeDropAt`, `codeGiveSort`,
  `codeDropNote`, `leagueSizeFor`, `leagueSizeSel`, `leagueSizePlan`, `leagueSizeRun`, `CH.leagueSize` (app-option-file.js),
  `leagueFreeCodes`, `codeSuggest` (app-boot.js), `hcLeftPlaces` (app-health.js), `lgSizeRows`, `lgSizePanel`
  (app-pages.js).
- **The full export in the 12 December 2026 layout imports** (GAME_TESTS 61, the user: "the import worked perfectly. no
  issues with any team"): numbered folders above the competitions, pictures beside the file that names them, imported in
  one go. The layout rule above is now a tested fact.
- **A backup or transfer packs every file the player code book names** (12 December 2026; `bookRefs`, app-jobs.js), not
  only the images and the team files in use. Why: a player given a code keeps his record in the file of a team since deleted
  or replaced; the local backup left four such files out, so after it was loaded 37 players of four Roshn teams had no
  record and the export left them out.
- **One issue per sub-group, its note right under the sub-group title** (12 December 2026, the user: "keep the note under the
  sub group title and remove this useless row. if the sub group hosts different issues make another subgroup for them").
  A section of its own (`x:` key) gets a sub-group of its own whose title is the section's title, so no second title row
  is drawn between the sub-group title and the note; a new kind of issue is never added to an existing sub-group.
- **Health check layout** (2026-11-21, the user, from the health check editor; a further round is planned). Problems are
  shown by problem only (no "By team" view), in fixed groups → sub-groups, never sorted by count: *Team size* (too many, too
  few, goalkeeper) · *Game IDs* (teams; players; same name) · *Player details* (players no game file has; missing details;
  names: too long is not a missing detail, so it has its own sub-group (2026-11-21, the user);
  shirt numbers; duplicates, with "Same player in two teams") · *Team details* (short name; name in the game; competition; league; copies of
  league teams: cup copies and pool teams) · *Crests and flags* · *Competition details* (leagues with no teams; cups with
  no teams) · *Teams, competitions and their files* (Information) · *International teams* (national players in no team; added to a team from a national team: Information) ·
  *Images* (named by no file; named but missing) ·
  *Files not in the game*. "More checks" holds only *Tools for every team*. Levels are **Must fix, Should fix, Suggestion,
  Information**; each problem has one level, set in `HC_PROBLEMS` (rows) or on its section (`X` in `VIEWS.health`); the
  layout is `HC_LAYOUT`. Information never makes the project "not ready".
  - **Only what is in the game is checked.** A team or competition kept without a code (`noCode`) gets no rows; it is listed
    under *Files not in the game* (Information) with a jump to Game codes. A team that never had an ID is Must fix ("Pick an
    ID" on Game codes).
  - **A team's ID is never typed**: Team details shows it read-only; it changes only on Game codes. So "team file is for a
    different game team" cannot happen and is not checked. Also not checked: "competition with no competition file" (the
    export writes one) and "game ID too long" (pulls and option-file imports no longer take such IDs).
  - **Problems are never combined** (2026-11-21, the user: "I selected not to combine any"). Each problem keeps its own
    key, level and rows, also when two look alike: "players with no game ID" (Must fix) beside "players no game file has"
    (option on: Must fix; option off: Should fix); "team is in no competition" (Suggestion) beside "teams without a league"
    (Should fix); "leagues with no teams" (Should fix) beside "cups with no teams" (Information); the two "same name,
    different game IDs" checks each have a key. Suggest a merge to the user; never do it unasked.
  - **A player without an ID and a player whose ID no game file has are two problems, and no player is in both.** With an
    option file in use, each player no game file has gets one row: without an ID it goes under *Players with no game ID*,
    with one under *Transferred players: the game has them in another team's file*; both rows offer the free ID to take. The per-team "N players
    have no game ID" row shows only when no option file is in use.
  - **The page must redraw fast** (2026-11-21, the user: commands froze the page for seconds). Lists that are costly to work
    out are kept until what they depend on changes: `teamsArr()` is sorted once per change (`Store.rev`, raised by every
    `Store.put`/`del`; raise it when writing `S.teams[...]` directly), and the image list (`orList`) is kept while `orSig()`
    (teams and competitions without their players, marks, ignore list) is the same. Never call a costly list more than
    once a redraw without such a cache.
  - **A click never waits for work that has not changed** (2026-11-29, the user: "Why does every click and every movement in
    the website takes very long to respond? ... make sure it's very efficient"). Every costly list is kept until what it reads
    moves, by `dataKey()` = `Store.rev` (records) + `Store.bg` (what arrived in the background) + `PCV` (player codes), with
    `keepList(make)` for a plain list. Kept this way: the whole health check (the outermost `healthIssues` wrapper, also keyed
    on `nfOn()`), `sharedIds`, `findCupDuplicates`, `findDuplicatePlayers`, `pcPlan`, `pcHeld`, `pcGame`, `pcFileList`,
    `compSlots`, `compsArr`, `diffData` (per pair of sides), `isNationalTeam` (per team), a name's words (`coreTokens`).
    - **Raise `Store.bg` whenever something a list reads arrives without a save**: the game's team list, the flags, the
      option file read (`OF_RD.r`), a snapshot loaded, a squad checked (`NOFILE.set`, even with the same answer), all team
      files read (`PC.all`), a look-up answer kept (`answerStore.save`), the import's team matches cleared. Raise
      `Store.rev` when writing `S.teams`/`S.comps`/`S.teds` directly. A new cache never uses a time limit instead.
    - **A kept list is read, never changed**: callers get their own copy of the list; the rows in it are shared.
    - The left menu's Health badge is counted after the page is drawn, never inside a redraw; the save status is drawn once
      per burst of saves; a working button is found by its own data attributes (`BUSY_ATTR`), never by reading every button.
    - Sorting by a worked-out value (overall) works it out once per row (`sortByVal`).
    *Where:* `dataKey`, `keepList`, `Store.bg` in `app-core.js`; the memo after the last `healthIssues` wrapper in `app-boot.js`.
  - **A missing shirt number is listed once**, under *Missing details*; *Shirt numbers* holds only repeated numbers.
  - **Cup copies**: a cup's team with a code of its own is *updated from its league team* like a pool team (`twinCopy`,
    each player an ID of his own); merging into the league team is the second choice and the only one for a copy that shares
    its league team's file. A team already updated is offered again only when its league team has changed (`twinSig`).
  - **The app says "team"** (2026-11-21, the user: "apply team for all the app"), never "club" or "squad", in every
    title, row, button, dialog, toast and log line. Where "squad" meant the list of players, say "players" (the team page's
    *Players* tab, "the game keeps its own players"). Left as they are: names (FIFA Club World Cup, Club Brugge), the
    game's own menu text ("Apply player and squad data"), file names and column headers of outside sources (`clubs.csv`,
    "club id"), the prompts sent to Claude, and code names.
- **One suggested action per row, and "Apply all suggested actions" on every group.**
- **Look-ups and Claude updates only suggest; coded fixes apply on the spot.** A fix that queues a task to find information
  (Claude update, Claude ratings, eFootball, Transfermarkt, flags, crests, logos) never changes the data itself: its results wait
  in Process and Review to be checked and applied, wherever it was started from, the health check included. Fixes the studio works
  out by itself (shirt numbers, duplicate entries, game IDs, short names) are applied at once and can be undone from the change
  history. *Why:* 2026-11-17, a health-check Claude update applied its squad without Review. *Where:* the health check's
  `finishBatch` wrapper (`CUR_JOB.autoApply`), `queueRun`.
- **A fix for missing details fills only what is missing.** Claude is asked about exactly the players with gaps, named with their
  club, position and what is already known, for only the fields they lack (age, height, weight, nationality). Only empty fields
  are filled; nothing a player already has changes, and players Claude can't identify are named in Review. Never use a
  whole-squad update to fill gaps. *Why:* 2026-11-17, the squad-wide fill left the gaps empty and rewrote other details.
  *Where:* `runPlayerDetails`, `detailsPrompt`, job type `details`.
- **Random fill is the last resort for missing player details.** "Random fill" (after the look-ups, before Open, never the
  row's suggested action, so "Apply all" doesn't run it) fills only the empty fields of the players with gaps, in code with no
  look-up and after a confirmation: age around 26 (17–36, goalkeepers to 38), height by position (160–205 cm), weight from height
  (55–100 kg), nationality from the club's country or one already in the squad (a national team: its own country), a free shirt
  number by position, and ratings at the squad's median level shaped by position (40–99, the overall matching the level).
  Applied at once and undoable from the change history. The group's header also has "Random fill all (N teams)", next to
  "Apply all suggested actions": every team in the group at once, one confirmation, one undo step. *Why:* 2026-11-19, the user
  asked for a coded last resort, then for it for all at the top. **Ratings are their own sub-group** (2026-11-22, the user:
  "separate players Missing ratings from players missing other details"): Player details → *Missing ratings* lists the
  unrated players, *Missing details* the rest (age, height, weight, nationality, number), and each row counts only its own
  kind. Each has its own Random fill: the details one fills no ratings, the ratings one (*Missing ratings* rows) fills ratings
  only. *Where:* `randomFillTeam(t, what)`, `rfGaps`, `rfRatings`, `ACT.randomFill`, `ACT.randomFillAll`, `ACT.randomRate`,
  `ACT.randomRateAll`, `HC_LAYOUT`. *Missing ratings* has *Random fill all* in its header too (2026-12-08, the user: "for
  'Missing ratings' add 'Random fill all'"): ratings only, for every team of the sub-group, asked once, a snapshot first.
- **Leagues with no teams: the clubs come from the free sources first.** *Find its clubs* (and "Apply all") looks the league
  up in eFootball, then the Transfermarkt dataset; Claude is not asked. A league they don't have, and a cup or play-off,
  goes to "Not found in the free sources" in Process and Review, with *Ask Claude*. The sources know a league by its country
  and tier, not its name (names carry sponsors: "Sky Bet Championship" is England tier 2, eFootball's
  "english-2nd-division"); `lgKey` works that out from the name, else from the competition's country. Clubs already in the
  project are moved into the league; clubs new to the project come in without a squad (the health check then offers *Pull
  from free sources* for each), never built by Claude from this fix. Everything waits in Review. *Why:* 2026-11-20, the
  user: it should follow the same process and search the free sources first. *Where:* `runCompFree`, `lgKey`, `LG_NAME`,
  `EF_LG`, `compFreeMiss`, job type `compFree`, `transfermarkt.league` (`/api/tm/league`).
- **A squad with no goalkeeper gets the same fixes as a squad that is too small**: *Pull from free sources* (the suggested
  action, also in "Apply all"), then *Live Update*, then *Open*. The look-up only suggests: its result waits in Process and
  Review, and a free-source miss never goes on to Claude by itself. *Why:* 2026-11-19, the user: the row only had *Open*.
  *Where:* the `healthIssues` wrapper (`squadFix`).
- **Short names are exactly 3 capital letters or digits.** The health check offers a fix per team (the code cleaned up, or one made
  from the name: ARS, RMA, PSG) and in "Apply all"; the code stays editable on the team's Info tab, and exports write what is
  there. *Why:* 2026-11-17, the user asked for an auto fix that can still be changed by hand. *Where:* `SHORT_OK`, `short3`,
  `ACT.fixShort`, `healthIssues`, the `short` field of `infoTab`.
- **Where each health check command gets its answers** (record, 2026-11-24, checked against the code). The diagram is in the app: Settings → Admin reference → *Health check:
  where each command gets its answers* (`HC_FLOW`, `js/app-admin.js`; every box explains itself on hover or focus). It
  was drawn from the FigJam board https://www.figma.com/board/NrNcYufo4lcxq2jUMGb8Mf and both were corrected on 2026-11-25.
  Keep this list, `HC_FLOW` and the board in step when a command's route changes.
  - *Script only, no outside source* (applied at once, undo from the change history): Renumber / Fix
    automatically, Shorten names, the 3-letter short name, Remove duplicates / Keep one / Different players, New player IDs /
    Allocate free IDs (these read the option file's team files, nothing else), Use the game ID / pick a
    file or picture, Repair the squad, Random fill, Update from league team / Merge cups, and applying a look-up's answer (Move / Keep /
    Replace / Put in league).
  - *Pull from free sources, a team* (also the World Cup pull): FIFA for a World Cup national team, else
    eFootball, else Transfermarkt, else Wikipedia; EA SPORTS FC fills missing details and ratings. A team none has is listed
    on Process and Review; Claude is asked only when the user clicks *Ask Claude*.
  - *Pull from free sources, player details and IDs*: eFootball, then EA SPORTS FC; what is still missing is listed on Process
    and Review for *Ask Claude*.
  - *Live Update*: the same free squad pull, then Claude for the manager and kits, or for the whole team
    when no free source has it.
  - *Crests* (Pull from free sources on a crest row): FootyLogos, TheSportsDB, Wikimedia Commons, Wikipedia, football-logos,
    eFootball; the same pull fills coach (eFootball, Transfermarkt, Wikidata) and stadium (TheSportsDB, Transfermarkt,
    Wikidata). *Use flag*: the flags shipped with the site (`assets/flags`, flag-icons), no outside source. Images never go to Claude.
  - *Find his current team / Search for the right team*: eFootball by game ID, then Transfermarkt by name, then Claude.
    *Find their leagues*: Transfermarkt by team name, then Claude. Their answers are shown in the Health check row, not
    Process and Review; nothing changes until the user applies one.
  - *Queue Claude ratings / Claude fill*: Claude directly.
  - Every Claude step answers from its own knowledge first and searches the web (web search and web fetch) only when the
    reply is empty, cut off or unsure, the studio runs through the site's server and web search is not off. Every answer
    except the row look-ups waits in Process and Review. *Apply all suggested actions* runs each row's first fix, so it
    takes that fix's route.
  *Where:* `ACT.*` in app-health.js, app-free-sources.js, app-sources-fixes.js, app-images.js; `freeSquad`, `runFreeTeam`,
  `freeFillTeam`, `runLogoJob`, `runPlTeam`, `runDupClubs`, `runNlFind`, `aiJSON`, `webAllowed`.
- **Don't flag what isn't a problem.** New clubs outside the option file, teams a season leaves out and national teams' club
  links are expected states, not issues.
- **Players of a team with no game ID are left out of the game ID checks** (2026-11-28, the user: "players in a team that
  is not given a game ID must be ignored from the health checks, but included when their team get an ID or they're moved
  to an in-the-game team"). The team is not in the game, so its players' IDs mean nothing yet: no rows for *no game ID*,
  *the game has him in another team's file*, *linked to a different game record*, *shared game IDs* or *two players named
  … with different game IDs*, and they are not counted by the *Allocate free IDs* commands. The team's own
  row ("has no in-game team ID") stays. Every check goes by the team that lists the player, so he is checked again as
  soon as the team gets an ID or he is moved to a team that has one. A team has a game ID when it holds one, or when its
  own or built-in team file gives it one (`teamHasGameId`). *Where:* `nfTeams`, `sharedIds`, `mislinkOf`, `healthIssues`.
- **One name: Allocate free IDs. "New ID" only for an ID the studio makes up** (2026-11-28, the user: "use the same title
  for the command: Allocate free IDs. only use New IDs when the studio makes up IDs"). Every command that gives a player
  an ID the game already has is *Allocate free IDs* (header), *Allocate free IDs (N)* or *Allocate a free ID* (row), in
  buttons, questions, messages and history entries: the shared-ID fix, the fix for a player linked to a different game
  record, and players with no ID. They were *New player IDs for all*, *New IDs (N)* and *New ID* before. "New ID" is
  kept for an ID no game file holds, which the studio does not offer until game test 25 is run (`NEW_IDS_TESTED`).
- **The health check says "team-file entry", never "game record"** (2026-11-28, the user: "what is a game record?", then
  "reword game record in the other sections the same way"). A player's entry in a team file of the option file is
  called his *team-file entry* (or *entry*) in every row, explanation, button, question, message and history entry of the
  health check: "keeps his team-file entry here", "Use his own team-file entry", "That team-file entry is not free any
  more". He is *tied to* an entry, not "linked to a record". The code and its comments still say record.
- **One sub-heading, one Allocate free IDs button** (2026-11-28, the user: "why two different buttons?"). Game IDs →
  *Players* held two kinds of rows, each with its own header command, and under one name they read as a duplicate. It is
  split into *Players with no game ID* and *Players' ID different than in their team-file* (the user's name for it,
  after asking "what is a game record?": the studio's term is not used in headings, rows or questions there; the rows
  read "N players have a game ID different than in their team-file", and the sub-heading explains the two things that
  should agree, the game ID shown and the team-file entry he is written over, `HC_WHY.mislink`), so a sub-heading never
  shows the same command twice. *Where:* `HC_LAYOUT`.
- **A player whose ID differs from his team-file is checked by name, and the row offers the fix that fits** (2026-11-28,
  the user: "does the system check if this is the same player?", "add the name check and the new button"). The names on
  the game's entries tell which of the two is his (`mislinkKind`): the team-file entry is his own, or the free ID he
  was allocated (`codeSet`) → **Use the team-file ID** (new: his game ID becomes the entry's; also run by *Apply all
  suggested actions*); the game has him under the ID shown → **Use the game ID** (the tie is dropped); neither →
  **Allocate a free ID**. A player on an allocated entry is named with the player that entry was ("Mohamed Kanno
  (written over M. AL-JUWAYR)"), so the other name on the entry is no surprise. The row names the players of each kind, each button counts only its own players, and the
  header's *Allocate free IDs* counts only "neither". On the project of that day all 5 such players were tied to the
  right entry with a wrong ID shown, so the two old buttons were wrong for every one of them. Until the team files are
  read the row only opens the team. *Where:* `mislinkKind`, `ACT.mislinkFile`, `ACT.unlinkTed`, `mislinkNone`.
- **The page says when it is still loading data** (2026-11-28, the user: "indicate in the top bar that the page is still
  loading data. also in the health check page besides the search text box"). After it opens, the studio goes on reading
  the project, the option file, its team files and the check of every squad against them; until then the health check
  and Game codes show fewer rows and counts than they will. A circle and a few words show it (the user: "too much text", then
  "use the loading circle to show progress instead of the numbers. change the word depending on what's loading"): the
  words say what is being read (*Loading your project*, *Loading team files*, *Checking squads*, *Loading the option
  file*), the circle fills as the count goes up and turns when there is nothing to count, and the numbers are in the
  tooltip. It is in the top bar and beside the health check's search box, and goes away when it is
  done. Any element marked `data-load` shows it. *Where:* `loadingWhat`, `loadPaint` (app-boot.js), `.loadnote`.
- **The settings record stays small: the player part of the code book is stored apart** (2026-11-28, the user: "why do i
  always get this message: Saving is slow ... This record is too large to save to the cloud (318 KB)"). The record was
  the settings. The code book keeps, for every player given a free ID, where his entry is, so 1,700 allocations made it
  220 KB and the settings passed the 250 KB a cloud record may be; from then on no settings change was saved online.
  The player part is now stored in 24 records of its own (`pbook-0` … `pbook-23` in the settings collection, a player by
  his ID modulo 24), written only when it changed, and put back into `S.settings.codeBook.player` when the project loads
  (`saveSettings`, `pbookLoad`, `PB_DIRTY`). Anything else that grows with the number of players or teams must not live
  in the settings record either. The too-large message now names the record.
- **Every command button waits visibly, whatever kind of function runs it** (2026-11-28, the user: "there are still apply
  or apply all buttons that do not implement the waiting visual"). A button whose label starts with a command word
  (Apply, Install, Give, Allocate, Use, Take, Free, Fix, Delete, Remove, Merge, Move, Put, Restore, Discard, Keep,
  Replace, Dismiss, Retry, Resume, Clear, Ask …) is marked working, the screen is drawn once, and then the command runs,
  also when it is not an async function. A new command needs nothing: its label does it. A command wrapped by another
  function stays async when it was (`GUEST_ACTS`). *Where:* `CMD_WORD`, `isCmdBtn`, the click handler (app-core.js).
- **A notification is three lines at most** (2026-11-28, the user: "has too much text, upto 30 lines sometimes. make it
  short, 3 lines max"). A message longer than three lines is cut with "…" and a small *more*; pressing it opens the
  whole text and keeps it on screen until it is closed, so nothing is lost, and a cut message stays a little longer.
  Write messages short all the same: the outcome first, in one sentence; lists of names belong on the page or in the
  log, not in a notification. *Where:* `toast` (app-core.js), `.toast-t`.
- **Everything kept to hide or skip things later is shown and editable in Settings** (2026-11-29, the user: "everything that
  the app holds for future filtration must be visible and editable by the user in Settings"). Settings → *Hidden and
  remembered* lists each kind with what it holds, Remove per entry (it comes back where it was hidden) and Remove all:
  pairs marked Different clubs, players marked Different players, option-file images ignored or left out, image kinds set
  by hand, IDs already looked up in eFootball, a dismissed notice, and the look-up answers kept
  in the browser (a player's team, a player's club, a team's league). A new mark of this kind goes in `HID_KINDS`
  (js/app-hidden.js), nowhere else.
- **Similarly named teams: Copy from <newer> copies every data point but the IDs and deletes nothing; Delete <older> is
  offered too** (2026-11-29, the user: "in addition to the Copy from newer it has to offer to delete the old one. also,
  copy from the new one must also apply every other data point except the IDs"). The older club keeps its game ID, team
  file, competition and source links and takes everything else, the name included; its players take its own IDs as before.
  **The country comes across too, also when the club has none of its own and the studio knows it from its league**
  (`clubCountry`; the league stays, so it was lost: AL HILAL of the Roshn Saudi League copied onto AL HILAL of the AFC
  Champions League still read "country not known"), and what the newer club doesn't have is cleared on the other (AL
  HILAL kept its own sponsor images). **Copy never deletes and asks nothing about deleting** (the user, 2026-11-29: "when
  copying a file, I shouldn't be offered to delete the other team ... the delete button appeared when it's not supposed
  to ... the file was not copied in full"). **The pair stays listed** (the user: "this group must show all similarly named
  teams"): when the two hold the same information but their IDs (`simSame`: every field outside `SIM_KEEP`, the country as
  the studio knows it, and the players by everything but their IDs), the row has the tag **Identical info** in place of
  Copy and Delete ("change the button after copying with a note 'identical info' when the files are identical except for
  the ID"); *Different clubs* stays. *Delete
  <older>* deletes the older club and keeps the newer as it is; a game ID it holds stays a free code. A club the game keeps
  under its own name is never deleted. *Where:* `SIM_KEEP`, `ACT.simCopy`, `ACT.simDel`, `simDrop`.
- **Two files for one team code: Keep <file>, delete the other, per code and for all; Should fix** (2026-11-29, the user:
  "offer to keep the latest and delete the other. be careful not to delete images the kept file depends on", "tag this
  should fix"). A team file has no date, so "the latest" is the file in use: your pick, else the last by file name (the one
  the game keeps). Packages are read-only, so the others are marked deleted (`settings.ofDrop[ref]`), never used or listed
  again (`ofIsDropped` in `ofPickOf`, `ofCodeClashes`), shown in Settings → Hidden and remembered (*Team files deleted*,
  Remove brings the code back), carried through a start-over, and cleared when a snapshot restore brings back a team built
  from one. Their players still count as players the game has. **Images**: only image records that refer to the option
  file, that the deleted file names, that no remaining team or competition file, team's own names, studio-made file or
  Game codes name names, and that nothing uses (`impDropImages`) go; a team read again keeps its old ones. The kept file is
  never pinned in `settings.ofPick` (a pin would make an option file imported later lose that code), the file in use is
  chosen among the newest option file's files, and a clash whose file in use isn't one of them is left alone (reviewed by
  independent reviewers the same day). *Where:* `ofKeepApply`, `ofDropImgIds`, `ACT.ofKeepOne`, `ACT.ofKeepAll`.
- **The health check has no group for cups' teams** (2026-11-29, the user: "Cups with no teams ... change it to cups with
  teams", then "Remove the group"). The game fills every cup from the leagues' teams itself (none of the 45 holds teams in
  the project), so *Cups with no teams* was dropped; *Competition details* lists *Leagues with no teams* only.
- **Team details → Competition never lists national teams** (2026-11-29, the user: "Competition, must not include national
  teams"). A national team belongs to the World Cup, which always has every one, so "isn't in a competition" is about clubs
  only (102 national teams filled that group). *Where:* the `Competitions` row in `healthIssues`.
- **Same player in two teams: Allocate a free ID / Allocate free IDs (N)** (2026-11-29, the user: "offer them to allocate
  new ids for all", then "free ids"). For one player on one game ID in two clubs that are both in the game (each has a
  code; a club with no code takes no part): the ID stays with the club whose team file the game has him in (else the club
  whose file it imports last), and at the other club he takes an available player ID of his own, so he is in both squads.
  Done by the shared-ID fix (`sharedApply`: nothing changes unless every one can have a free ID). Players in two teams by
  name and age only share no ID and get no such button. *Where:* `dpFreePlan`, `ACT.dpFreeOne`, `ACT.dpFreeAll`.
- **Name particles are not a shared word** (2026-11-29). `samePerson` (one player or two on one ID) left out words like Al,
  Bin, De, Van (`NAME_PARTICLES`): "Yasser Al-Shammari" and "Saud Al-Rashed" were one player by "Al", so they were listed
  under Same player in two teams instead of Different players on one game ID. "K. GHANNAM" and "Khalid Al-Ghannam" are
  still one.
- **Every popup: after the answer, the button waits and Cancel is off** (2026-11-28, the user: "make apply button in every
  popup window show the waiting icon when applying, and disable the cancel button"). A confirmation stays open while the
  command that asked is still working: its button shows the waiting circle (and the progress, where the command reports
  it), Cancel is disabled, and Escape and a click outside do nothing. It closes when the command ends, or as soon as the
  command opens another dialog; a command that ends at once closes it at once. A popup's own working button (Move, Allocate
  …) disables that popup's Cancel and Close the same way. Popups with answers of their own wait the same way (the user, the
  same day: "make the custom two-answer popups wait the same way"): Keep them / Delete them, Competition only / Delete
  everything, Yes the same club / No a new club, a place picked, a typed value. Every answer goes through one function,
  `askAnswer(el, value)`, which disables every other button of the popup while the command works; a way out (Cancel,
  Later, Stop) closes at once. *Where:* `askAnswer`, `ACT.askYes`, `askDone`, `ACT_RUN`, `markBusy`, `modal`.
- **One wording for every header command that gives players IDs** (2026-11-28, the user: "Different players on one game
  ID offers New player IDs for all (3 players) while there is none. keep it consistent in other places too, same
  wording"). *Allocate free IDs* (shared IDs and linked to a different record) and *Allocate free IDs* all read
  `<command> (N): K free`; with too few, `…: K free, make room` or `…: none free, make room` (no "players" and no "only" in the button, the user, the same day), and the
  button opens Make room; while the team files are read, `…: counting free IDs`. K is one number everywhere, the game's
  player IDs no player of a team in the game holds (`pcFreeCount`): the free IDs are one pool, and each command states
  the pool. The take-off command uses the same shape, `Take their IDs off (N): frees K`. *Where:* `idBtn`.
- **Players holding game IDs in a team with no game ID are a Should fix, with Take their IDs off** (2026-11-28, the user:
  "search for players with IDs their team has no IDs. and offer to free them. give it should fix status"). Game IDs →
  *Players with an ID in a team that has none* lists each such team with its players whose ID is one the game has (a
  record in the option file's team files; a number only a source gave him holds nothing and is not listed). They still
  hold those IDs in the studio (`pcHeld`), so no other player can take them. **Take their IDs off (N): frees K** per team (named for what it does, the user: "change the wording of the command
  then"; first *Free their IDs*; when it frees none, *Give the team an ID* is the first fix) and **Take
  the IDs off all N players: frees K** in the header: asked first, a snapshot, then the ID is taken off each player (`codeOff` fields: he keeps
  his place and details and is never linked back by name); it is a free ID again only when no player of a team in the game uses it. *Give the team an ID* (Game
  codes) is the other way out. Teams kept out of the game (no code, parked) are not listed: their players' IDs are free
  already. **Every such player is listed, and the row, the question and the result say how many IDs really become
  free**: an ID that a player of a team in the game uses too stays taken (the same day 930 IDs were "freed" and none
  became available; on that project 925 were used by players of teams in the game, 667 of them the same man at his
  option-file club, who is not shown as a duplicate because the copy here is not linked to the record). **The row also
  says who uses the IDs** (the user: "i don't see this in health check!", on the IDs that are on a different player):
  how many are used by the same player at a team in the game, and which are on a different player there, by name
  ("Nicola Ravaglia's 44794 is on Adrian Kappenberger (Brøndby GB)"). This is the only place those pairs show while
  the team has no game ID, since its players are left out of the other game ID checks. Needs the option file's team
  files read. *Where:* `orphIds`, `ACT.orphFree`, `ACT.orphFreeAll`, `orphApply`.

## 10. Live Update, Claude, data sources and the cloud

- **THE BUCKETS: every command that brings data in is "Live update", through four buckets, and Claude only when asked**
  (2026-11-25, the user: "i need all commands to use all available sources in order ... make module for each bucket ...
  keep the least number of buckets"; "no automatic claude triggers"). **This rule wins over any older rule below that
  says otherwise** (*Sources in order*, *One free-source pull*, *Where each health check command gets its answers*: read
  their orders and button names as history).
  - *One module per bucket, and the order of sources is in that module only:*
    1. **Data** (`js/app-bucket-data.js`, `DATA_ORDER`): FIFA only for a national team in the newest World Cup; then
       eFootball, Transfermarkt, Wikipedia; EA SPORTS FC **last**, for details and ratings still open. Squads
       (`dataSquad`), players' details, ratings and IDs (`dataPlayers`; Wikipedia is skipped, it has none), coach and
       stadium (`dataCoach`, `dataStadium`), a league's teams (`dataLeagueTeams`).
    2. **Club info** (`js/app-bucket-info.js`, `INFO_ORDER`): TheSportsDB, then Wikidata, for the stadium, coach and
       colours the data bucket left open.
    3. **Images** (`js/app-bucket-images.js`, `IMG_ORDER`): FootyLogos, TheSportsDB, Wikimedia Commons, Wikipedia,
       football-logos (GitHub), eFootball; a national team gets its flag from the site's own set. eFootball is last
       because its crests are 128 px and the first source that has the image wins (the user's list had it first; move
       the name in `IMG_ORDER` to change it). **Images never go to Claude**: no name guesses, no designed crests.
       **Kits are in this bucket too** (`KIT_ORDER`, `imgKits`; 2026-11-28, the user: "use this google drive in my
       free sources to search for kits. add it to the search bucket"): Kit Man Cal's free kit store, a public Google
       Drive folder of kit sheets in the PES layout (2048 px), read by the server (`kitdrive.py`, `/api/kd/find`,
       `/api/kd/image`). Its folders are season → domestic or international → league → `<team>_<type>_<variant>_<kind>.png`
       (type 1 home, 2 away, 3 alternate, 4 goalkeeper). The slots take 1st = home, 2nd = away, 3rd = alternate, GK 1st
       and GK 2nd = the first two goalkeeper kits, each the lowest variant. The project's season is asked first; a slot
       it doesn't have yet comes from the season before, and the image's name says which season. A club is matched by
       name with its country (the league folder's), a national team only in the international folders. Only a slot
       with a kit missing is filled (`missKits`: a PES default slot is never missing); *All teams (replace every kit
       the store has)* on Live Update → Logos & kits is the one command that replaces, and asks first. A new kit source
       is a name in `KIT_ORDER` and a step in `IMG_KITS`.
    4. **Claude** (`js/app-bucket-claude.js`): only from the **Ask Claude** table in Process and Review.
  - *The planner* (`js/app-buckets.js`): a command says what it needs (squad, details, crests, coaches, stadiums, colours,
    logos, kits) for which teams, players or competition, and never names a source. `liveFill` runs the buckets in order and
    stops when everything asked for is filled; each source is asked once per team in a job. Job types: `live` (one
    team, or a list of players), `freeArt` (many teams and competitions), `compFree` (a competition's teams).
  - *The router* (`liveRoute`, a wrapper of `queueAdd`): every job passes it before it is queued. A job not asked for in
    the table becomes Live update jobs; what only Claude can do becomes a row of the table. Old job types saved in a
    queue (`team`, `free`, `ef`, `compPull`, `freePlayers`, `efPlayers`, `fcPlayers`, `ratings`, `details`, `kits`,
    `compCheck`, `comp`, `intl`, `logos`, `efImages`, `tmInfo`, `fifaTeam`) are routed the same way when the studio opens.
  - *The guard* (a wrapper of `aiText`): Claude answers only inside a job that carries `asked:true`, which only the
    table sets, or from a button that is itself a question to Claude and runs no job (*Claude: suggest colours*). A job
    queued by an asked job inherits it (the clubs of a competition Claude listed).
  - *The Ask Claude table* (Process and Review; `askHTML`, kept in this browser like the list it replaced): what the
    free buckets left open (a team's players, players' details, a competition's teams, coach and stadium, a look-up),
    kits the kit store has no image for: Claude then gives kit colours and sponsors, never an image),
    and what has no free source and is put there directly: formation and playstyle, a new competition, a new
    team no source has, the international competitions. A crest or logo no source has gets **Create and edit**
    instead: the studio draws one and opens it (`ACT.askCreate`, `genCrest`, `genCompLogo`).
  - *Process and Review has three tabs, each with its count* (2026-11-25, the user): **Free sources** (jobs running or
    waiting in the queue), **Additional actions** (the rows of the Ask Claude table) and **Changes** (the changes
    waiting to be applied). Coming from another page it opens on the first that has something (Changes, then Additional
    actions, then Free sources) or on the tab the command asked for (`S.ui.revWant`, `ACT.revGoMore`); a reload keeps
    the tab. Apply all, Discard all and Export as update file are on Changes only. *Where:* `VIEWS.review`,
    `REV_TABS`, `revCounts` (`js/app-claude.js`).
  - *Two queues, side by side, each on its own tab* (2026-11-28, the user: "separate the Additional actions progress
    table from Free sources. make additional actions required after free sources created them moved directly to the
    other tab, and make both tabs able to work simultaneously"). A job is in one of two lanes by how it came in: **Free
    sources** (not asked of Claude) or **Additional actions** (`asked:true`). Each lane runs its own jobs one after
    another and the two run at the same time (`laneRun`, `LANES`). Each tab shows only its own progress bar, Stop or
    Resume, counts, Retry failed, Remove all queued and task list (`laneProgHTML`, `reviewQueueHTML(lane)`); a tab whose
    lane is running has a flashing blue dot. What a free-source job leaves open goes to the Ask Claude table, which is
    on Additional actions only, and the jobs asked from it are listed there too, never under Free sources. The overall
    bar stays on Changes and in the rail. Because two jobs run at once and a call cannot tell which job it belongs to:
    Claude answers only a call carrying the signal of the lane's asked job (`claudeJob`); a job that queues more jobs
    says whether they inherit asked (`routeAs`); `CUR_JOB` is set only while exactly one job runs, so with two nothing
    is auto-applied and a source dot goes to the job of its kind; a failed job's Details can hold lines of the other.
  - *The queues survive a refresh and carry on* (2026-11-28, the user: "make the queues in Live update get saved not to
    be removed when refreshing the page"). Tasks are saved with the project, but a save is written half a second after
    a change (longer online), so a copy of both queues is also kept in this browser, written at once whenever a task is
    added, finishes, fails or is removed (`queueKeep`, localStorage `pes21.queue`, tagged with the account). When the
    studio opens, tasks in the copy that the project lacks are put back, a task the copy knows as finished is not run
    again, and a task that was running waits again (`queueRestore`). Each queue then carries on by itself. A queue you
    stopped with Stop stays stopped across the refresh until Resume (`QPAUSED`, `queuePause`), and says so.
  - *The Ask Claude table survives a refresh* (2026-11-28, the user: "additional actions still get removed when i refresh
    the page"). It was kept only in the browser's own storage, written with a silent try, and a row was deleted for
    good the moment its check said "not true now", even while the project was still loading. It is now also saved with
    the project (record `ask` in the settings collection; the newer copy wins when the studio opens, `askLoad`). A row
    that is not true right now is only left out of the list; it is deleted when what it is about is gone, when it is
    dismissed or asked, or after 45 days out of the list, and never before the project has loaded (`askLive`).
  - *Update competitions takes as many competitions as are ticked* (2026-11-28, the user: "make me able to select all
    competitions i want to update and make the command respond to that selection. remove the dropdown menu, and put
    filters to auto select competitions based on the types in the app, with tick and untick all and a counter"). Live
    Update → Competitions has no dropdown: every competition is a row with a tick. Chips for the app's types (Leagues,
    Cups, Pools, PES Fixed, Editable, as on the Competitions page) are a filter that works with AND (the user: "the filter
    must use and logic not or"): the ticked competitions are those that are every chosen type at once (Leagues +
    Editable = the editable leagues), a chosen chip pressed again leaves the filter, and each chip's number is what would
    be ticked with it added; Tick all, Untick all and "N of M ticked" sit beside them. The button reads *Update N
    competitions*, the line under it adds up what is covered, and the question lists the jobs per competition. Each
    competition is done as before, in the table's order. The selection is kept (`S.ui.cuSet`). *Where:* `cuCardHTML`,
    `cuSet`, `cuTargets`, `cuJobsOf`, `ACT.cuRun`, `ACT.cuTick`, `ACT.cuType`, `ACT.cuAll`.
  - *The coloured dots, reviewed* (2026-11-28, the user). Source dots on a task: green free sources, yellow Claude's
    own knowledge, red Claude web search; flashing is the source in use, dim the source a waiting task starts with.
    Fixed: every waiting Live update job showed yellow, because the list of free job types predated Live update; the
    first source now comes from how the job came in (not asked → green, always). Each tab's progress card has the legend
    for its dots. Kept as they are: the flashing blue dot (a task is running; now also on the tab that is running) and
    the storage dot at the bottom of the rail (green saved, orange saving, red not saved).
  - *One button name:* **Live update**, on every button that used to say Pull from free sources, Claude fill, Queue
    Claude ratings, Live Update, Run, Quick check with Claude or Claude: refresh this player.
  - *Archived:* the code this replaced (`freeSquad`, `runFreeTeam`, `freeFillTeam`, the `art*` chains, `runLogoJob`,
    `claudeCrest`, `runCompFree`, the free-miss list, and the commands no button reached) is not in the repo any more.
    It is in git before this change and, on the user's PC, in `D:\PES21-local-test\archive\2026-11-25-before-buckets`
    (the whole files, and `removed-code-1/2/3.js`). The admin's commands table lists the removed commands as Archived.

- **Ask Claude for all sends one task per kind of request** (2026-12-08, the user: "combine similar types if requests
  into one, so that the app sends it to claude in one go for each type. make the 'ask claude for all' dose that, don't
  change the table"). The Ask Claude table and each row's own button stay as they are. *Ask Claude for all* groups the
  rows by what is asked and queues one task per kind, named in the question before it is sent: the team lists of every
  competition in one request (5 competitions fit a reply; each competition still gets its own batch, as its update
  does), the manager, stadium, formation and playstyle of every team in one request (30 teams), the kits of every team
  in one request (15 teams), every player's missing details in one task and every unrated player's ratings in one
  task (10 and 6 players a reply, as before), every look-up of one kind in one task, and whole squads in one task
  (a squad fills a reply, so one request a team, one batch for all). More than fits a reply goes in as few requests as
  fit, inside the same task. A row Claude has no answer for goes back into the table with why. A kind with one row is
  asked as its own button asks it. Stopped part-way, the squads task leaves what is done in Process and Review and
  keeps only the teams still to ask. *Where:* `askCombine`, `askSendAll`, `askMany`, `JOB_RUN.askComps`,
  `askManagers`, `askKits`, `askSquads`, `ASK_N`, `ACT.askClaudeAll` (app-bucket-claude.js); `compCheckApply`
  (app-export-import.js).
- **The update page and the update process are called "Live Update"** (2026-11-21, the user), never "Claude update": the
  menu, the page title, links to the page, the health check's button that updates a team, and messages about where progress
  shows. An update tries the free sources first and often never asks Claude (a West Bromwich Albion update was answered by
  eFootball alone), so the old name misled. Keep "Claude" only for what Claude itself does: *Update with Claude…*, *Claude
  fill*, Claude ratings, the Claude key, passphrase and costs.

- **Sources in order: free sources, then Claude's own knowledge, then Claude web search.** Every look-up tries them in that
  order and moves on only for what the step before didn't have. Costs and the Stats tab are for admins only.
  *Why:* 2026-11-17. *Where:* `freeSquad` / `runFreeTeam` (free), `aiJSON` (`opts.escalate`, `thinReply`: knowledge first, then
  web), `draftTeam` (an empty or cut-off squad escalates to web search).
- **A club that exists has a squad somewhere: Wikipedia is the free source of last resort.** eFootball and the Transfermarkt
  dataset cover fixed lists of leagues, so a club just promoted into a pro league is missing from both or shows last season.
  The club's English Wikipedia article lists its current squad (number, nationality, position, name; birth date and height
  from Wikidata through each player's article). Transfermarkt data from before this season gives way to Wikipedia's list,
  unless that list is dated before the season too. Same-name clubs are told apart by country; women's, reserve (B/C) and
  youth sides never match. Claude squad requests get the pages already matched and a web fetch tool, and are told to open the
  squad page and read the whole list, because search results show only the start of a page.
  *Why:* 2026-11-19, a newly promoted club's squad was easy to find online but no source found it. *Where:* `wikipedia.py`
  (`/api/wp/squad`), `wpDraftTeam`, `efDraftTeam` chain, `squadPages` in `rosterPrompt`, `web_fetch` in `server.py`.
- **The admin has a table of the commands and the health check diagram** (2026-11-25, the user: "a full table of all the
  commands, when or why they're offered, what they do, where they're placed, mark if not placed, rules audit result,
  remark for me to note"). Settings → *Admin reference*, admins only, two folding cards: the diagram (`HC_FLOW`) and the
  commands table, which lists every command of the studio (344 on 2026-11-25): those of the Health check, Process and
  Review and Import's install and discards with their audit result (`CMD_ROWS`), the rest listed from the code and
  marked *Not audited* (`CMD_MORE`), and the commands no button reaches at the end. Each row has the audit's result
  (OK, Fixed, Open, Not audited) and a note of the admin's own
  (`settings.cmdNotes`). A command added, renamed, moved or removed changes its row and its box; the page itself marks a
  row whose command is gone from the code. *Where:* `js/app-admin.js`.
- **No health check button repeats another** (audit of 2026-11-25, the user: "remove any buttons that are redundant along
  with their function"). Removed with their commands: More checks' *Number every team*, *Use flags*, *Pull missing teams*
  and *Fill player details* (each repeated a group's *Apply all suggested actions*; only the World
  Cup pull from FIFA stays there), the second *Merge* in Cup copies' header, the pulls on the Duplicate entries row (its
  fix is *Remove duplicates*; a squad left too small has its own row), the ratings half of *Claude fill* (ratings are
  their own row), `codeOpen` (now `hcCodes`), and commands no row could reach (`useFileId`, `dropTeamFile`, `fcFill`,
  `fcRate`, `fifaTeam`, and the rows the page always dropped).
- **The shared-ID fix never leaves a player without an ID** (2026-11-25, the user: "no mention of no room, this must be
  tested"). *Allocate free IDs* and *Keep it with …* give each other player a free ID the game already has, so they
  count the free IDs first (`pcFreeCount`, `sharedNeed`): with fewer free IDs than players the header button says so
  and opens Make room ("No free IDs left for N players: make room"), and `sharedApply` changes nothing. A brand-new ID
  the game never had is not offered: whether the game takes one is game test 25, not run yet.
- **A player linked to a different game record than his game ID can take a new ID** (2026-11-28, the user: "offer to give a
  new ID for each and for all"). Beside *Use the game ID*, each team's row has *Allocate a free ID* / *Allocate free IDs (N)* and the group header
  *Allocate free IDs (N players)*: asked first (each player with his game ID and the record he is linked to), a
  snapshot, then he lets go of both and takes a free player ID the game has, keeping his place and details (`codeOff`,
  `codesFor`, as the shared-ID fix). It never leaves a player without an ID: with fewer free IDs than players nothing
  changes and Make room opens. *Use the game ID* stays the first fix (and what *Apply all suggested actions* runs).
  *Where:* `ACT.mislinkNew`, `ACT.mislinkNewAll`, `mislinkApply`, `mislinkOf`.
- **The page's top button *Fix N teams automatically* is gone** (the user, 7 December 2026: "it's useless now"), with its
  command, its plan and its quick-find entry (`hcAutoFix`, `hcAutoPlan`). What it did, removing duplicate entries and giving
  clean shirt numbers in every such team, is each group's own *Apply all suggested actions* and each row's button.
- **Every health check command follows the command rules** (same audit; `.claude/skills/pes21-commands`): a command over
  many teams takes a snapshot first (*Apply all suggested actions*, *Random fill all*, *Put N in the
  league found*, *Repair the squad*); *Remove
  duplicates* removes exactly what the row reports (name, age and position for players without an ID) and names them;
  *Use the game ID* drops a link only where the game has the player under that ID; the health check's *Live Update* is
  the team's Live Update and asks with the estimate; a job already queued or running for a team is never queued twice
  (`queueAdd`); every way out ends in a message; *Apply all* names the items that failed; the shared-ID fixes need an
  option file like every command that gives an ID.
- **One free-source pull: "Pull from free sources".** Every command that pulls data from eFootball or any other free database is
  this one pull, under this one name, everywhere in the app. A team: the squad from FIFA (national teams in the newest World Cup),
  else eFootball, else Transfermarkt, else Wikipedia; EA SPORTS FC fills the details and ratings that source left out; then the crest,
  coach and stadium from the buckets (next rule), in one Review batch. Players:
  eFootball, then EA SPORTS FC; what neither has goes to "Not found in the free sources". Never add a pull from one source on its
  own; add the source to the shared pull instead. *Where:* `runFreeTeam` (job types `free`, and old `ef` / `compPull` / `fifaTeam`
  jobs), the `efPlayers` wrapper (job types `freePlayers`, old `efPlayers` / `fcPlayers`).
- **A team and a competition have one update button: "Live Update"** (2026-11-22, the user: "Claude: fill teams" and
  "Claude: update this team" are gone). It is the free sources first, then Claude for what they don't have, never two
  buttons for the two. A team: a team job (`AI_PARTS_ON`), which takes players, ratings, crest, coach and stadium from the
  free sources and asks Claude for the manager, kits and anything missing (everything when no free source has the team).
  A competition: its team list (`compFree` with `claude`, else Claude's `compCheck`; new clubs built in full), every
  team's job, and its logo. It asks first, with the Claude estimate. Without Claude it is the free-source pull alone.
  *Where:* `ACT.teamLive`, `ACT.compLive`, `runCompFree(…, j)`, `LIVE_TIP`.
- **The buckets: one ordered list of free sources per need, and every job asks the bucket, never a source.** Squad: FIFA
  (World Cup national teams) → eFootball → Transfermarkt → Wikipedia, then EA SPORTS FC for missing details and ratings
  (`freeSquad`). Crest: FootyLogos → TheSportsDB → Wikimedia Commons → Wikipedia → football-logos → eFootball; a national team takes its
  flag. Competition logo: FootyLogos → TheSportsDB → Wikimedia → Wikipedia → eFootball (`artLogo`). Wikipedia (added 2026-11-24, the user: "add Wikipedia as well") is the logo at the top of the English article (`wikipedia.logo`, `/api/wp/logo`, `wpLogoId`), non-free logos included; the Missing logos job tries it after FootyLogos and Claude's names, before a designed crest. Coach: eFootball (name and photo) →
  Transfermarkt → Wikidata. Stadium: TheSportsDB → Transfermarkt → Wikidata. Colours: TheSportsDB. A player's club: eFootball
  by ID → Transfermarkt by name and age (`efPlayersByIds`, `tmPlayersByNames`). A team's league: Transfermarkt. Only then
  Claude. Team needs go through `freeFillTeam(team, needs)`: it looks up only what the team still misses, asks each source
  once per team, and keeps the link (`efId`, `tmId`) of a source it used. A new source is added to its bucket, so every job
  gets it at once; a job that asks one source by itself is a bug. The words the app shows for each order come from the same
  place (`ART_OPTS`, `FREE_SQUAD_ORDER`, `freeOrder`). Old job types `efImages` and `tmInfo` run the buckets too.
  *Why:* 2026-11-22, the user: combine the look-ups into buckets of process and include every needed free source in them
  every time, with one place for every action. Before, four jobs each had their own crest order and two left sources out.
- **Quick find (Ctrl+K, or "/" outside a field; the Find button in the top bar)** jumps to any page, competition, team or
  player. Every word typed must start a word of the name, in any order, accents ignored. It only reads the project and opens
  a result with the action the pages themselves use (`openCompTeams`, `openTeam`, `editPlayer`), so it adds no second way of
  opening anything. With the box empty it lists what was opened from it lately (kept in this browser, `pes21.qfRecent`;
  things since deleted drop out). *Where:* `js/app-find.js`.
- **Copy abilities / Paste abilities (player editor)** carry what makes a player play the way he does (abilities, playing
  style, weak foot, form, injury resistance, playable positions, skills, COM styles) and never who he is (name, number,
  position, age, height, weight, foot, game ID). Paste fills the open form only: nothing is stored until *Save player*. The
  copy lasts until the page is closed. *Where:* `ACT.peCopy`, `ACT.pePaste` in `js/app-pages.js`.
- **Save & previous / Save & next (player editor)** move through the squad without closing the editor. The player is
  saved only when the form differs from what is stored, so stepping through a squad to look changes nothing. A player
  moved to another team in the form is saved the usual way and the editor closes. *Where:* `ACT.peStep`.
- **How Claude is asked (`/api/claude` in `server.py`).** Every request carries a system line with today's date and one
  rule: for a time the model cannot fully know, give the latest it knows with a lower confidence (medium: not confirmed
  for that time; low: doubtful), and "unknown" only for a person, club or competition it cannot identify. The studio then
  searches the web for the answers marked low or unknown (`PLAYERS_UNSURE`, used by both player look-ups: *Players in two
  teams* and *Find his current team*). An answer that names no club (free agent, retired, released; `noClub`) is never a
  team to move a player to. A request a safety filter declines by mistake is answered by another model in the same call
  (`fallbacks`, Opus and Sonnet tiers; `CLAUDE_FALLBACKS=0` turns it off). *Why:* live tests on 2026-11-22: without the
  date the models answered a 2026/27 question from older knowledge at medium confidence; with it and the web step, a June
  2026 transfer was found that no model could know, and a web answer of "Free agent" had been read as a club name.
- **Settings: who may change what.** Three kinds of user: *admin* (an owner account of the site, or whoever runs the studio
  on their own computer), *member* (signed in, not an owner) and *visitor* (not signed in). Everyone has: personal
  preferences, the settings of their own project (season, free sources first, image sizes, rating conversion), one way to save a copy of
  it or move it, *Pack whole project* (a download, which needs a sign-in online; the lighter .json backup button was
  removed on 2026-11-22 because Pack covers it), and starting their own project from scratch. Admin only: what spends the
  site's money or is shared by every user: Claude's effort and web search (in Settings and on Live Update), the site's
  status, the backup folder on the computer, the eFootball team list, the site's option-file packages, Live Update → Stats.
  A member or visitor sees those as "Set by the site's admin", with the values they get. Hiding a control is never the only
  guard: the page refuses the change for a non-admin, and on the website the server gives a non-owner's Claude requests the
  tier and web setting the site sets (`CLAUDE_MEMBER_TIER`, `CLAUDE_MEMBER_WEB`), whatever the request asks for.
  *Why:* 2026-11-22, the user: restructure Settings into what only the admin reaches and what any user reaches, and build
  it. *Where:* `js/app-settings.js`, `aiAdmin` / `setAdmin`, `/api/claude` and `/api/health` in `server.py`.
- **Personal preferences are not part of the project.** The page the studio opens on, text size, compact tables,
  animations and the "/" key are kept per browser under `pes21ui.prefs` (never a `pes21.` key, which starting over
  clears), so they survive starting from scratch and are never packed, exported or shared. *Where:* `prefs`, `prefsApply`.
- **Starting from scratch shows its risk first.** Every way of deleting the project to start over (empty, from the site's
  option file, from your own) goes through one dialog (`askRisk`): what will be deleted in numbers (teams, players,
  competitions, images, snapshots, waiting batches), what else goes (history, queue, confirmed exports), what stays, how
  to keep a copy and when the last backup was, and a box that must be ticked before the red button works. One button,
  *Start from scratch…*, sits in a red "Danger zone" at the bottom of Settings and opens the choice of what to start
  from (the stored full option files, or empty; 8 December 2026). *Why:* 2026-11-22, the user: make the start-from-scratch button
  show its risk.
- **One place for every job.** A job type that is one function is registered in `JOB_RUN` and run from `runJob`; only what
  changes how other types run (free sources before Claude, the current-job bookkeeping) wraps `runJob`. Shared pieces have
  one home: `srcApi` (every free-source request), `answerStore` (answers a search keeps per season), `claudeDown`.
- **Which source supersedes which: one source gives the squad, the rest only fill blanks.**
  - *Squad:* the first source in the order FIFA (national teams in the newest World Cup) → eFootball → Transfermarkt →
    Wikipedia that has the team supplies the whole squad; later sources are not asked. The one hand-over: Transfermarkt data
    from before this season gives way to Wikipedia, except when Wikipedia's list has fewer than 15 players or is dated before
    1 July of the season year. When Wikipedia wins it keeps Transfermarkt's club ID, and its coach and stadium where
    Wikipedia has none. Claude is never part of this chain: a team no free source has goes to "Not found in the free
    sources", where the user can ask Claude.
  - *Players already in the studio:* a squad source matched to an existing player fills only his empty fields (age,
    nationality, height, shirt number); what is there stays.
  - *Details and ratings:* EA SPORTS FC fills height, weight, age and nationality only where empty, and writes ratings, foot,
    weak foot and extra positions only for an unrated player (always, only in an explicit rate job). It never overwrites.
  - *Team information:* the first source with a value wins, later ones fill only what is still empty, in the buckets' order
    (rule above). Coach and stadium: the squad source's own, then the bucket.
  - Everything goes to Process and Review as one batch per team; no source writes straight into the data.
  *Why:* 2026-11-19, the user asked which free source supersedes which. *Where:* `freeSquad`, the `efDraftTeam` chain,
  `wpDraftTeam`, `fcApply`, `runFreeTeam`.
- **The prompts the studio writes for another assistant ask for what the game needs.** A squads prompt carries the squad rules
  (`SQUAD_RULES`: numbers 1-99 once each, at least 2 goalkeepers, name and shirt-name lengths, a unique 3-letter code, the
  squad after the last transfer window) and says ratings are on one world scale, not a scale inside each league
  (`RATING_RULES`). A competition prompt lists the clubs the project already has from that country, so their spellings are
  used. A crest's example file name is a real club name, never a placeholder phrase. *Why:* 2026-11-20, the user asked for
  the ADNOC Pro League prompt to be checked before running it: it gave no club spellings, no squad rules, a top-league
  rating scale, and "images/emblems/every club in ADNOC Pro League.png" as its example. *Where:* `SQUAD_RULES`,
  `RATING_RULES`, `assetBlock`, `starterParts`.
- **A dot per source on every task**, at the far right of its row: green for free sources, yellow for Claude's own knowledge,
  red for Claude web search, one dot for each source the task used (a waiting task shows the one it starts with, dimmed).
  The dot of the source in use flashes, and only while the task is running; finished sources, waiting and finished tasks and
  the sources legend keep steady dots. *Why:* 2026-11-17, the user: "flashing only when running".
  *Where:* `jobStage`, `jobDots`, the `jobRowHTML` wrapper; free-source API calls are counted in the `fetch` wrapper.
- **With Claude web search off, it is never suggested or attempted.** No web search call (`webAllowed()`), no web-search command
  buttons, no text promising a web search.
- **A free-source fix never moves on to Claude by itself.** When a fix that says eFootball (or another free source) can't find a
  squad or a player's details, nothing is sent to Claude. Process and Review lists what the free sources didn't have, under "Not
  found in the free sources", with "Ask Claude" per team and for all (with the request estimate), and "Dismiss". Claude's
  answers then wait in Review like any other. *Why:* 2026-11-17, a health-check eFootball fix went on to Claude without the user
  accepting it. *Where:* the health-check `runJob` wrapper (`ef` / `efPlayers` jobs), `FREE_MISS`, `freeMissHTML`, `freeMissJobs`
  (`claudeOnly` jobs skip the eFootball first step).
- **Claude finishes a squad it started.** A club we have exists, so an empty squad is asked for again (with a search hint and web
  search, when web search is on). A
  squad under 16 players or missing a line (GK, DEF, MID, ATT) is continued: Claude gets the players it already listed and adds
  the rest, up to 4 times. If it is still incomplete, its players are added or updated but nobody is removed, and Review says
  why. *Where:* `draftTeam`, `squadGap`, `continuePrompt`, `t._partial` in `batchFromData`.
- **Every task that finishes says what it found; nothing ends silently.** A finished task keeps its result (`j.result`) and
  Process and Review lists it under *Finished*: how many changes it left to review, or, when it left none, why, in the
  task's own last words (so each task's last log line must be its summary). A task that left nothing to review also shows a
  message when it ends, unless it already showed one. *Why:* 2026-11-20, the user: "Same player in two clubs" searched and
  finished with no result and no word (locally Claude had no key, so every look-up had failed); "anything that goes in the
  process and review page must give a feedback". *Where:* `jobResult` (called by `queueRun`), `jobRowHTML`,
  `reviewQueueHTML`, the summary line at the end of `runDupClubs`.
- **"Could not connect" is never reported as "nothing found".** A task's result names the sources it searched and what
  they had; a source that could not be reached (no Claude key, the server or a site not answering) is named separately as
  COULD NOT CONNECT, with the reason and how many items were not looked up there. *Why:* 2026-11-20, the user: the
  same-player search came back with "nothing found" in two seconds when Claude had no key. *Where:* `down` in
  `runDupClubs` and `runCompFree`. The same search also missed real answers for two reasons, both fixed: dotted initials
  split into single letters ("S.S. Lazio" did not match "SS LAZIO": `coreTokens`), and Transfermarkt players were rejected
  for being older than their age in the game file, which is the game's 2020 age (`DP_AGE_DRIFT`).
- **A failed task shows its details in Review**: the error, a Details log of every step of that task, and its own Retry
  button. A run that ends with failures says how many in the progress bar. *Where:* `queueRun`, `AI_TRACE`, `jobRowHTML`.
- **Cloud saving sends a few requests at a time**, with one message and a clear finish.
- **The site's baseline is the option file the owner uploaded, the same for every visitor and account.** The site's packages are
  read by everyone (no sign-in needed to read them); only owners register them and choose the baseline (`/api/of/baseline`,
  `optionfile.baseline`). An empty project asks how to start: the site's option file (`buildFromSiteBaseline`, works without signing
  in) or your own (needs sign-in); it is never loaded without asking. Overview says when a project was built from another option
  file. There is no published project baseline: setting a snapshot as baseline only marks it in that project. *Why:* 2026-11-18,
  the user: "the option file I uploaded in my account using the system should be the baseline for all users". Every other
  signed-in account can still upload its own option file into `users/<their id>/optionfiles/` (`optionfile.py` `scope`), seen by no
  one else. Any Google account may sign in when `OPEN_SIGNIN=1`, but a non-owner only saves their own project; owner features are
  checked on the server (`_owner()`), never only hidden in the menus. On the website without signing in, everything works except
  importing and exporting (`GUEST_VIEWS` / `GUEST_ACTS`); signing in carries the browser's project into the cloud project
  (`carryBrowserProject`). Menus hidden from members are listed in `OWNER_VIEWS` (empty for now: the user opened Settings to everyone on 2026-11-18, until further change).
- **Import and export live on one page, Import / Export (`#optionfile`), in five tabs in the order the work goes, titled without numbers** (`IO_TABS`):
  Import Option File (the package and building the project from it), Import files, Summary (what you changed and what the
  export will do, before you export: the changes since the baseline by team, the files *Changes only* would write added up by
  kind and by league folder, the export's notes, and *Competition Structure in the game*; nothing on it changes anything;
  `ioSummaryHTML`; the user, 2026-11-20), Export Option File (First install / Changes
  only, the confirmation that PES imported it, and the layout rule), Partial Export (chosen teams and competitions). Partial Export
  starts with nothing selected and has filters (search, competition, all / changed since the baseline / not in the option file /
  selected only) that narrow the list, never the selection; *Select all* ticks every team and competition whatever the filters show. Under the list, the selection is collected
  whatever the filters show (2026-12-03, the user: "collect the selected items in a list below, with ability to remove each
  or all"): grouped by competition, a competition's file and each team with *Remove*, and *Remove all* beside the counts
  (`expPickedHTML`, `ACT.expDrop`; the first 500, then "and N more"). Removing a competition removes its file only; its
  teams stay. Only the selection changes. The old `#import` and `#export` addresses
  open their tabs. *Why:* 2026-11-19, the user asked to move the Option file page and Export to USB into one import/export page; the same day: tabs without numbers, renamed, and Partial Export with filters and nothing selected by default.
- **The PES 2021 kit sheet (`KIT_UV`, 2048 px), as the user set out from a real kit on 2026-11-20.** Middle column: the back
  above the neck opening (upside down, hem at the top) and the front below it. The band left and right of the neck opening is
  the shoulders running out and down into the *short* sleeves. The bar under the front is the colour of the bottom of the
  shirt. The top left and right areas are the *long* sleeves, worn over the short ones in cold-weather games. The strip in
  the top left corner is the captain's armband (not shown on the 3D player: the user had it removed). Socks sit at the
  sides. The bottom corners are the left and right leg of the shorts, each lying on its side: waistband down the edge nearest
  the middle of the sheet, hem down the outer edge, side seam across the middle, so a logo beside the seam is drawn turned a
  quarter and stands upright at the player's side. `kpTextureArt` places each area on the 3D
  player this way, and `kitTextureCanvas` draws a kit from colours in the same layout. **The shirt on the 3D player is drawn from the
  sheet itself, point for point** (2026-11-28, the user, from a Kit Man Cal sheet: "use this to perfect the 3d model"): every
  point of the model's shirt has its own place on the sheet (`kpKitUV`, `KP_PAT`: the side seams, the hems, the armpits, the
  shoulder line and the bottom of the collar of the model matched to the sheet's; a sleeve wraps the whole arm and takes
  the body's place on the sheet where they meet), so chest logos, the sponsor, shoulder stripes and a sleeve sponsor sit
  where the game shows them. Copying areas of the sheet onto the model's own texture had them about 4 cm too high. Shorts
  and socks are still copied area by area. **The collar is the strip at the bottom of the sheet** (the user, 2026-11-28: "the collar line
  color and type is drawn in to bottom of image"; it replaces "the bar under the front is the colour of the bottom of the
  shirt" above): the band under the front, x 676 to 1372, y 1891 to 1958 (`KIT_UV.collar`), holds the collar's colour and
  pattern. **The collar on the player is that piece, read from the image and laid once round the neck** (the user,
  2026-12-10: "make the collar read its piece from the image and apply properly around the neck"; before, only the lower
  half of the strip was used, repeated at its own scale, so a stripe drawn in the piece never showed): the whole piece,
  each row from its own left end to its own right end (a maker may draw it tapered: `kpCollarPiece`), its middle at the
  middle of the **back** and its ends meeting at the middle of the **front**, its bottom row at the edge of the opening and its
  top row where the collar meets the shirt (`kpCollar`, `KP_COLLAR`). **Why:** seen in the game (`docs/GAME_TESTS.md` 58,
  11 December 2026, CRYSTAL PALACE): the piece's bottom third, painted pink, lay against the neck, and a yellow block on
  the middle fifth of its length showed at the back; until then the preview had the middle at the front. **The collar is a band of one width on the
  player, not on the sheet** (the user, the same day: "the collar still doesn't look round"; a band of one width drawn
  on the flat sheet came out wavy and pointed at the front): for every point of the shirt near the opening `kpKitUV` works
  out how far it is from the edge of the opening on the player, in centimetres, and how far round the neck, and the piece
  is drawn by those two (`KP.collar`; `KP_COLLAR` is 0.4 to 2.8 cm from the edge). Which way up and which way round the game lays the
  piece is tested (58); whether it runs left to right or right to left round the neck is not. A kit drawn from colours fills the piece with the trim colour. **The name and number the game adds are
  shown where it puts them**: the number in the middle of the back with the name above it (`KP_BACK`: rows 716 and 500
  of the sheet; the user, 2026-12-10: "lower the back number along with the name ... to center the number in the back"),
  and the shorts number on the front of the right thigh towards its outer side (`KP_NUM`; the user, the same day: "move
  the thigh number more to the left"). **The neck opening cuts the design and does not move it** (the user: "the collar cut
  should not deform the shape around it"): the shirt has one scale across everywhere (`KP_PAT.sx`), and nothing is stretched round the neck
  or the shoulders (the user, 2026-11-28: "too much stretching sidewise to the front and back of the shirt in the top part
  which makes the sponsor logo bigger"; a stretch round the neck, tried the same day, widened the chest logos and the
  name on the back and was removed). The scale is the one that makes a sponsor as wide on the player as on the real
  shirt: about three quarters of the chest. **The design is straight on the front and on the back, with no stretching** (the user, the same day:
  "straighten the tshirt design from top to bottom in the back and front. no stretching"; it replaces a strip beside
  the armholes with a scale of its own, tried for "the top part of the front and back red color must not stretch towards
  the arms"): one scale across everywhere, out to the edges of the sheet's panels, and one scale down the front and one
  down the back (`KP_PAT.sx`, `KP_PAT.max`, `KP_PAT.rows`). Only the strip over the top of the shoulders, between the two
  edges of the neck opening, has its own. The collar is drawn in round the neck by moving the shirt only (`KP_TIGHT`), and **the edge of the opening lies just outside the skin of the neck all the way round** (the user, 2026-12-10, asked whether to smooth the ragged line where the collar meets the neck: "Yes, smooth it"; drawn in by one amount everywhere the edge went under the skin, and the line seen was where the two crossed): how far the shirt is drawn in is worked out in 12 directions round the neck from where the edge is and how thick the neck is there, and no point of the shirt round the neck is left inside it. **The collar goes up the neck and lies flush on the skin, never into it and never standing off it** (the user, the same day: "i asked for a tighter collar to go up the neck not into it. this look raised off the skin. can you make it flush with the skin without it going inside the 3d shape?"; a gap of 0.25 cm looked raised): the edge lies 0.1 cm outside the skin (`kpLoose`, `KP_NECK_GAP`):
  **A sleeve is the sheet's own size from the cuff** (the user, 2026-12-10: "fix the short sleeves too, it look squeezed and deformed. look at HP logo on the sleeve of Real Madrid 2nd kit for reference"; the sheet between the cuff and the shoulder seam used to be spread over the whole sleeve by the model's own texture, which drew that round logo up to four times as long as it was wide): along the arm a point's place is its distance from the cuff on the player at the sheet's 13 pixels to a centimetre, and round the arm it is the point's real angle round the arm. **The sheet's middle row is one straight line on the player, from one cuff over the shoulders to the other** (the user, the same day: "turn it around the arm to align the 3 white lines. the image takes the shape from one end of one hand to the other end of the other hand straight across the shoulders"): the sleeve's top line runs straight down the arm from where the body shows that row at the seam (the model's own texture, used before, lies about 4 cm further forward at the cuff than at the shoulder, which bent the three stripes). Only the half nearer the shoulder leans towards the body's place at the seam, so shoulder stripes run on down the sleeve (`kpKitUV`, `KP_PAT.cm`, `.sleeve`, `.lean`). This model's sleeve is longer than the sheet's, so at the top it shows a few centimetres of the sheet past the shoulder seam's place.
  **Every number the 3D player is built from is on the page** (the user, 2026-12-10: "give me all the variables you're working with on the kit building in a webpage and let me do it myself"): "3D player settings" under the player in the Kit designer has a slider and a box for each (`KP_VARS`: view, sleeves, shirt body on the sheet, collar and neck, shirt shape and pose, name and numbers), view buttons, a reset for each and for all, and "Copy the values". A change shows at once or after the player is rebuilt (`kpReload`); while the settings are open the player stays in view. The values are kept in this browser only (`localStorage` `pes21.kitPlayer`), are not part of the project and change nothing in an export; a new variable of the player is added to `KP_VARS`.
  **The player is shirtless and dressed piece by piece** (the user, 2026-12-10: "make the 3d player shirtless and let's apply the shapes piece by piece using every shape that is bordered with the dashed lines individually. start with the shoulder stripes and sleeves"): with "Shirtless" on (the default) he has the model's own body shape, with no shirt shape and no neck opening drawn in (the user, the same day: "make the body shape normal without the shirt shape"; `kpLoose` leaves him as he is), the shirt is skin and only the pieces switched on are laid on him, each its own dashed area of the sheet (`KIT_UV`). The shirt is five pieces and no others (the user, the same day: "we have to have 5 shapes for the shirt, front, back, shoulder, left and right sleeves. delete every other piece"): front, back, shoulders, left sleeve, right sleeve; each is drawn in its own colour with the kit faint over it, and a legend under the switch (the user, the same day: "make every piece in a unique color"; front blue, back green, shoulders orange, left sleeve pink, right sleeve purple; `KP_PC.tint` turns it off); a grid of squares lies over every piece, from its own top left corner, every fifth line thicker, 2 cm a square to start with (the user, the same day: "show me a crossing 1:1 lines on all pieces to see how the shapes skew"; `KP_PC.grid`, `.gridPx`), each with its own move, turn and size (`KP_PIECES`, `KP_PC`, `kpPieces`); all five pieces are on to start with (the user could not see the grid with only the shoulders and sleeves on). The shoulders are a dashed area of their own: the strip between the back, the front and the two sleeves (rows 918 to 1018, columns 780 to 1300), where the shoulder stripes run. Off, the whole sheet is laid on him as before. **The shoulders are a straight band** (the user, the same day: "make the white shape on the shoulders straight"): over the top of the shoulders a point's place on the sheet comes from the player himself, across by how far out from the neck it is and down by how far over the shoulder from its ridge (one straight line along the shoulders), 13 pixels to a centimetre, leaning back to the back's and front's own places further off (`KP_PAT.shK`, `.shRow`, `.shW`). **Its edges with the back and the front are straight seen from the side** (the user, the same day: "make the line between back piece and the shoulders straight" ... "seen from the sides"): every triangle an edge crosses has the band's rows at all three corners (else the edge wanders from one triangle to the next), and only the band takes the shoulders' rows of the sheet. **The back's and the front's horizontal lines stay level right up to the shoulders** (the user, the same day: "straighten the back grid lines under the shoulders make all the horizontal lines straight, you can tuck the extended upper corners under the shoulders to keep the back shape straight"): the back and the front keep their own rows (by height) everywhere outside the band, their upper corners running on under it; only the one ring of points sharing a triangle with the band takes the band's rows carried on, so the edge stays straight and the back bends in that ring alone (a blend 7.5 to 12 cm wide, before, bent the back's lines under the shoulders). **The back is one straight piece with a level top** (the user: "it's not straight and nothing is tucked under the shoulder piece yet"): its rows go by height alone from the hem (row 48) to row 918 at the height where the band meets the back beside the neck (`KP_PAT.backZ`, 0 finds it); further out the shoulders slope down and the band, unchanged, lies over the back's upper corners, so the back's level lines end against the band's straight edge. Raising the band's rows to meet a level line lower down (at the outer shoulder) squashed the band; don't. **Then, the back's top is one level line at the base of the neck** (the user: "make the whole last upper line 100% straight arm to arm touching the neck across the middle 5 cm of it", choosing "Level at the neck's height"): the back's rows go by height from row 48 at the hem to row 918 at the neck's base (`backZ`), and the back covers its whole side up to the ridge of the shoulders, its upper corners running on above the body further out (the neck's base is about 9 cm above the shoulder tops). The shoulder piece starts at the ridge (row 918) and runs forward at the sheet's own size (about 7.7 cm) over the top of the front. In every triangle an edge crosses, all three corners take rows straight from the distance to the ridge, so both edges are exactly straight. Then "good but too high, just lower": the line between the back and the shoulder piece runs `KP_PAT.shOff` (3 cm) behind the ridge, down the back, and the back's level top comes down with it. The distance from the ridge is measured along the skin (`shDz` 1): front to back only carried the band down the whole upright upper back and bent the name and number.
- **The back's and the front's squares are straight** (the user, 2026-12-10: "straighten the squares in back on front and keep the skew in the top 5 cm. keep the upper lines untouched"): below the top 5 cm (`KP_PAT.keepTop`, along the skin from the shoulder piece) a point's column is its sideways distance on the player, at the pixels to a centimetre the model's texture gave across the middle (fitted for the back and the front separately); over the next 3 cm (`keepEase`) it eases from the model's own column to that. Rows are not touched. `KP_PAT.straight` 0 brings back the model's own columns. Then "straighten the vertical lines too": `keepTop` and `keepEase` are 0, so the columns are straight right up to the shoulder piece (the settings can still keep a top strip). From the side the columns are wider, as they are only seen from the front and the back.
- **The back's and the front's horizontal lines are level right up to the shoulder piece** (the user, 2026-12-10: "nothing happened. level all the horizontal lines except the top 5. keep the top edges untouched", then "it's not level in the back from any perspective"): the rows were already exactly level at every point of the model, but the model's shirt is made of triangles up to 12 cm across round the shoulders, and a line bent across the whole of any triangle with a corner on the shoulder piece's edge. `kpSplit` cuts every edge longer than 2 cm between 124 and 160 cm high, three times over, before the shirt is laid out (`KP_SPLIT`), so the bend stays inside a couple of centimetres of the edge and the edge does not move. When a line on the player looks wrong, first check the rows at the points (they may be right) and then the size of the triangles.
- **The 3D player is dressed, arms down, with no settings on the page** (the user, 2026-12-10, after pasting the sleeve values: "lower the arms. remove the colors and grids. remove all parameters. restore the collar."): the pasted values are the defaults (`pat.turn` 42, `pat.mid` 807); `KP_PC` bare, tint and grid are 0, so he wears the kit with its collar; the user's stored collar, neck and shirt-width values became the defaults (`KP_COLLAR` [.4,1.55], `KP_NECK_GAP` 0, `KP_TIGHT[1]` 1.75, `KP_LOOSE[2]` 2.2); `KP_ARMS` stays .72 (arms down); the settings panel is no longer on the page, and what a browser stored from it (`pes21.kitPlayer`) is dropped. The code for the panel (`KP_VARS`, `kptHTML`) is kept, unused, for when it is wanted again.
- **The 3D player settings show only the sleeves' settings** (the user, 2026-12-10: "give me all parameters that can adjust the sleeves in the page and let me continue myself. remove the other parameters. put a text box below to copy the parameters and give it to you to apply"): `KPT_SHOW` picks the sleeve rows (`pat.turn`, `twist`, `sqK`, `cm`, `sleeve`, `cuff`, `mid`, `lean`, `take`, `top0`, `top1`, and each sleeve piece's on, move, turn and size). The other settings still apply as built and as stored, but are not on the page. Under the sliders a box always holds every sleeve value as JSON, kept up to date, with a Copy button; when the user pastes it back, make those values the defaults in `KP_PAT` and `KP_PC`.
- **The left sleeve is the right one mirrored** (the user, 2026-12-10: "the right sleeve overlaps the shoulder for 1 cm. use the same structure on the left sleeve on the right", and after the first try went the wrong way, "you did the opposit"): the sheet is symmetric about column 1024 (the shoulder stripes run 673 to 1374). The side that was right is the one where the shoulders reach the sleeve, so that side is kept and the other mirrored from it: `KIT_UV.sleeveR` `[1300,730,260,450]`, `sleeveL` `[488,730,260,450]`, `shoulders` `[748,918,552,100]`. Before, the shoulders stopped at 780 on the sheet's left, and the sleeve covered the last 1 to 2 cm of that shoulder; mirroring the other way (shoulders stopping at 780 on both sides) put that overlap on both shoulders. Don't.
- **The sleeve's squares are straight all the way up** (the user, 2026-12-10: "straiten the squares on the sleeves"): the sleeve no longer leans towards the body's place at the seam (`KP_PAT.lean` 1, never; at .5 the upper half bent towards the shoulder). Its place is only its angle round the arm and its distance from the cuff, so lines along the arm and round it stay straight. Tried and dropped the same day: letting the sleeve's piece run on over the front and the back past the seam (the user withdrew it; the edges came out ragged and the overlap tangled the back and the chest).
  **A sleeve goes round the whole arm and its two edges meet in the armpit** (the user, 2026-12-10: "make the sleeves wrap around the whole arm and meet in the armpit"): the top line of the arm is the sheet's row `KP_PAT.mid`, and round the arm either way the sleeve's piece runs out to its own top and bottom edges (`KIT_UV.sleeveL`/`sleeveR`, rows 730 and 1180) exactly under the arm; only over the top of the arm does the sleeve lean towards the shoulder's place near the seam (`KP_PAT.top`).
  **Squares stay square on the sleeve** (the user, 2026-12-10: "make the grid squares on the sleeves square"): round the arm the sleeve's piece goes once round, so along the arm it takes the same pixels to a centimetre as round it there: the arm's girth is measured every centimetre from the cuff and a point's column is the sum from the cuff up to it (`KP_PAT.sqK` 1; measured: within 6% of square from the cuff to 4 cm short of the seam, up to half as long again in the last part, where the sleeve leans to the shoulder).
  **The 3D player's keys** (the user, 2026-12-10: "let me zoom in and out using + and -, and move the object using arrows"): with the player focused, + and − zoom, the four arrow keys move him in the picture, and Shift with ← or → turns him (turning was on the plain arrows before); the view sliders follow.
  **the body and the head never change shape** (the user: "do not change the body shape including the head"). **The back and the front go by the player's height** (the front from the bottom of the collar to the hem: the user, "Yes, level front") (the user, the same day: "make the back side design straight as
  well"): the rows of the model's own texture are not level on the back (4 cm lower in the middle than at the sides at
  armpit height), so each point of the back takes the sheet's row for its height, evenly from the hem to the back of the
  neck (`kpKitUV`, `KP_PAT.backTop`). A sheet of straight squares is the test: its lines must come out level. **A raglan seam is shown as the sheet draws it** (the user, the same day, after a straight line and then a
  bowed one were tried: "make the green line follow the dotted red line in the grid"): nothing on the sheet is redrawn
  for the player. The hems are the sheet's own (front fabric ends at row 1890, back starts at 48),
  the bottom edge is level and hangs straight (`KP_HEM_LEVEL`, `KP_HEM_IN`). Checked against photos of the real shirt: the raglan sleeves and the shoulder stripes reach the collar.
- **The codes in the bottom corners of a kit sheet are the kit's settings in the game, and the studio reads them** (the user,
  2026-11-28: "understand and use the codes written in the bottom corners"). Bottom left "JERSEY: (R) n, (G) n, (B) n" and
  bottom right "SHORTS: ..." are the game's shirt and shorts colours, each 0 to 63 (Chelsea's blue home kit 10, 19, 43;
  a white kit 53, 53, 53); bottom middle "COLLAR: n" is the game's collar type. `kitCodes` (app-images.js) reads them from
  a 2048 px sheet by comparing each digit with the makers' lettering (`KIT_DIGITS`); a number it is not sure of is left
  out, never guessed. They are kept with the kit (`k.codes`) when a kit comes from the kit store, and the Kit designer
  shows them under the artwork with *Keep with this kit*. They are not written into a team file: where a team file holds a
  kit's colours and collar is not known (`docs/GAME_TESTS.md` 33), so until then they are the values to set by hand in
  the game's Edit mode.
- **Every kit's image is read for its settings on its own, and they fill the kit's colour setup** (the user, 2026-11-28:
  "automatically use and update the color code code in each image when available into the kit color setup in the settings
  for each kit during installation"). A kit whose image has not been read (`k.codesFor` is not `k.img`) is read by the
  `kitCodes` job (js/app-kit-codes.js), queued on its own after any save that gives a kit an image (Add to Option file,
  Import Option File, Live update, the kit store, an upload) and at start, as one job for the whole set (the user, 8 December
  2026: it "do not show the progress in the Process and review page, stuck at 0. make it show the progress of the whole
  set at once"; before, 60 sheets a job). **A task that works through a list says how far it is** (`jobProg(j, done,
  total, what)`, app-jobs.js): its tab's bar on Process and Review adds that part of the running task to the tasks done
  and names the count ("120 of 1,400 kit sheets"), and moves without the page being redrawn (`laneBarHTML`, `.lane-slot`).
  The kit job saves every 20 sheets, so a reload loses at most those and the job carries on with what is left;
  a new image is read again and replaces what the old one gave, and an image with nothing written clears it. Kit Man Cal's
  lettering is read by `kitCodes`; other makers' text ("COLLAR 6 (PC)", "41/02/09" beside a swatch, "56/56/56 - shirt") by
  the free text reader Tesseract (vendor/tesseract, loaded only when needed, nothing leaves the browser; never Claude).
  **Never guessed:** the strip is read three times and a number is kept only when two readings agree. Colours with a label
  go to that part; colours without one are placed by order (first shirt, then shorts, `codes.order`) only when the list is
  surely whole (no reading saw a colour the others did not, and the first stands at the start of the list), otherwise they
  are listed and not placed (`codes.unsure`). The kit card (Teams, a team, Kits) shows them under **Colour setup in the
  game** (shirt and shorts R G B 0 to 63, collar number), open to typing; numbers typed by hand (`k.codesBy` 'hand') are
  never replaced until *Read the sheet again*. Reading is saved without a history entry. These are the game's Edit mode
  settings and are separate from the kit's Shirt and Shorts colours in the studio (a green shirt can carry 56, 56, 56).
- **A kit whose sheet carries no settings is a health check Suggestion, with Live update as its fix** (the user, 8 December
  2026: "kits that do not carry settings should show as suggestion in health check to update using Live update"). Health
  check → *Kits* → *Kit sheets with no settings* lists each team in the game (a code, not a cup copy) with the kits whose
  sheet was read and has nothing written on it: a picture of its own, read (`codesFor`), no setting kept and none typed by
  hand. A sheet still waiting to be read and a kit the game shows as its own are not listed. **Live update** per team and
  **Live update all (N teams)** in the header (asks first) queue the kit store search with the need `kitsCodes`: only
  those kit slots are looked up, and a kit is replaced **only by a store sheet that carries the settings**, never by
  another sheet without them. The result waits in Process and Review like every Live update; a team already queued shows
  *Live update queued* and is not queued twice. Typing the numbers on the kit card also takes the kit off the list.
  *Where:* `kcBare`, `kcBareList`, `kcBareHTML`, `ACT.kcLive`, `ACT.kcLiveAll` (app-kit-codes.js); `kitSlotsOpen`,
  `IMG_KITS` (mode `codes`, app-bucket-images.js); `liveFill` (`kitsCodes`, app-buckets.js); `X['x:kitcodes']`,
  `HC_LAYOUT` (app-health.js).
- **Every kit's colours are measured from its picture and open to change; nothing is read as text** (the user, 12
  December 2026: "replace the OCR with this. Remove the OCR completely. i don't need to Collar for now", then "i don't
  need fixed numbers for kit colors coming from the option file. the point is to make all available colors editable" and
  "make the color reader respond to all"). This replaces what the rules above and below say about Tesseract, Kit Man
  Cal's lettering as the kit's numbers, colours "placed by order", "unsure" lists, a collar number read from a sheet,
  and Live update looking for a sheet "with settings" (`kitsCodes` finds nothing now; its buttons are gone).
  `vendor/tesseract` and `kcText` are removed.
  - The kit job measures every kit picture: the commonest colour of the shirt (front and back), of the shorts and of the
    socks (`KIT_UV`), 0 to 63 (`kcPicOf`, kept as `k.codes` with `codes.pic`). Every kit once (`k.colFor`), also one an
    earlier reading gave numbers, and again when its picture changes. A collar number the kit holds stays.
  - All three are editable on the kit card (*Colours of the kit*: Shirt, Shorts, Socks); numbers typed by hand
    (`k.codesBy` 'hand') are never measured over by the job.
  - The strip follows by itself: base colour from the shirt, shorts, socks (`kgBaseAuto`, `kgShortsAuto`,
    `kgSocksAuto`), never over a colour you set, and not where the game keeps the team's strips.
  - Health check → *Kits* → *Kits with no colours* lists a picture that gave none.
  - *Tools for every team* has one command for it, *Measure kit colours again* (`ACT.kcAll`): the choice between "only
    the kits with no colours" and "all the kits" was removed, since the job leaves none without (the user, the same
    day: "the buttons mean the same thing").
  *Where:* `kcCodesX`, `kcDue`, `JOB_RUN.kitCodes`, `kitSetupHTML` (app-kit-codes.js); `kgSocksAuto`
  (app-team-detail.js).
- **A kit with nothing written on its sheet can take its colours from the picture** (the user, 12 December 2026: "add a
  feature for kits that do not have a written color code to collect the color codes from the image"). The shirt colour
  is the commonest colour of the shirt's front and back on the sheet, the shorts colour the commonest of the two shorts
  pieces (`KIT_UV`), on the game's 0 to 63 scale. Only on a command, never by itself, in three places (the user, the
  same day: "in health check, only make it read the remaining. for all teams, make it read 124 (all that don't have)
  or All the kits. for each kit view, a button only for that kit"):
  - *Health check → Kits → Kit sheets with no settings*: only the kits still listed (`kcBare`), per team and *Take
    colours from the remaining N kits* in the header (asks first).
  - *Tools for every team → Take kit colours from the pictures* (and quick find): asks which, *Only the kits with no
    colours* or *All the kits*. All replaces colours written on a sheet with measured ones; numbers typed by hand stay.
  - The kit's own view (the team's Kits tab and the Kit designer): *Take the colours from the picture*, that kit only,
    whatever it holds.
  They are kept as the kit's settings marked as measured (`codes.pic` = the picture) and the kit card says so. The
  collar number cannot be measured: one the kit has stays. Reading the sheet again keeps them while the picture is the
  same and nothing is written on it; a new picture clears them. From there they are used as written ones are: the
  strip's base colour and shorts follow (`kgBaseAuto`, `kgShortsAuto`), so the team's file is written again. One undo
  step. Whether the game shows these colours as the kit maker would have set them is not tested. *Where:* `kcPicCol`,
  `kcPicRead`, `kcPicOk`, `kcPicList`, `kcPicTake`, `ACT.kcPic`, `ACT.kcPicTeam`, `ACT.kcPicAll`, `ACT.kcPicTools`,
  `ACT.kcPicGo` (app-kit-codes.js).
- **The Kit designer holds every command of a kit, in this order** (the user, 12 December 2026: "make kit designer page
  has all the options and commands needed to design the kit or modify it. also rearrange the page"). Top: Team and Kit,
  the kit's picture with *Picture: choose or upload*, *Remove the picture*, *Read kit info*, *Add a kit*, *Open <team>*.
  Left, what you see: *Preview* (the player), *Artwork* (the sheet, added images, *Save and replace*, *Export PNG*),
  *Front and back*. Right, what you set: *The strip in the game* (the same box as the team's Kits tab: base colour,
  shorts, socks, font colours, what shows), *Kit sheet settings* (shirt, shorts, collar; *Read the sheet again*, *Take
  the colours from the picture*), then *Design from colours* (pattern and colours, only while the artwork is drawn from
  them; otherwise *Name, numbers and collar*). A command added to the team's Kits tab is added here too. The designer's
  team is the open team (`S.ui.teamId`), since those commands act on it. *Where:* `kitTab` (app-pages.js).
- **A kit downloaded by Live update arrives with its settings read** (2026-12-08, the user: "downloading kits from live
  update doesn't seem to run the settings reading process"). The download reads the sheet the way the kit sheet check
  reads a stored one (`kcCodes`: the lettering, then the text reader, on the sheet at 2048 px), keeps the settings with
  the kit and marks the sheet as read (`codesFor`), so the kit goes to Process and Review complete and the check has
  nothing left to do for it. The new sheet's settings replace the old sheet's (settings typed by hand stay); when the
  text reader is not available the sheet is left for the check. The task's log says for each kit whether settings were
  read. **The kit sheet check gives way**: when another task is waiting in its queue it stops after the sheet it is on,
  lets that task run, and is queued again for what is left, so a Live update never waits behind the whole set.
  **The text reader is tried again without a reload** (2026-12-08, the user: "fix the text reader case too, retry it
  without a reload"). When it fails (its files did not load, its worker stopped) the check stops there, the sheet it
  was on and the rest stay waiting (never marked as read with half a reading), the stopped worker is dropped, and the
  reader is tried again after 30 seconds, then 1, 2, 4, 8 and 10 minutes; after those tries, whenever a kit sheet next
  asks and 10 minutes have passed. The task's log says when the next try is. A kit downloaded by Live update while
  the reader is off is left for the check.
  *Where:* `IMG_KITS` (app-bucket-images.js), `runFreeArt` (app-live-update.js), `JOB_RUN.kitCodes`, `kcCodesX`,
  `kcReadX`, `kcRetryIn`, `kcSoon` (app-kit-codes.js).
- **The Kit designer works on the kit's own image** (`KA`, `kaEnsure`): opening a kit shows its saved image (PES kit layout,
  `KIT_UV`) on the 3D player and on the artwork sheet; a kit without one is drawn from the colours. Imported elements are
  layers on the sheet, shown on the player as they change. Nothing is stored until *Save and replace* (a new kit image is
  made and assigned; the old one stays in the library) or *Export PNG*. The name and numbers (back, shorts) are the game's:
  they are drawn on the player only, never into the image. *Why:* the user, 2026-11-19.
