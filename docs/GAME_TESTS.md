# Game tests: questions only PES 2021 itself can answer

The studio's rules rest on how the game behaves. Some of that was measured in the game (the PS5 tests of 19 November
2026); the rest was worked out from the option file's files or assumed. This is the list of the points that are still
assumed. Each one names the rule that depends on it, the steps to test it, and what each result would mean for the app.

How to use it:
- Fill in the **Result** line after testing (date, console, what the game showed, the exact message if it refused).
- When a result settles a question, move the fact into the rule book (`.claude/skills/pes21-rules/SKILL.md`) with its
  **Why** (the test and date), change the code if the assumption was wrong, and mark the question *Answered* here.
- Add a new question whenever a rule is written from an assumption about the game instead of a test.

Before every test:
- Take a snapshot in the studio first (Compare & versions), so the set-up can be undone.
- Export with *Changes only* and *Save on this computer*, and import only the files the test names
  (Edit → Data Management → Import/Export → Import Team, tick just those files).
- Do **not** press *PES imported it: make it the baseline* for a test export. Afterwards, restore the snapshot in the
  studio and import the option file's own files for the teams you touched, so the game is back to the installed state.

Last brought up to date on 30 November 2026: **the user chose the questions to keep** ("delete all other questions from the system"). Files for questions 52 to 58: *The test run of 11 December 2026* below. Only the 13 below are open questions now; the questions taken out are in this file's git history (commit 5e64b88), and what they had already answered is in *Already answered in the game*. Test files for the 13: *The test run of 30 November 2026* below. **The results recorded on 24 November (tests 81 on, and 13c) are withdrawn and to be tested again** (the user,
24 November 2026). Tests 61 to 64 (22 November) stand: the user, "keep those and apply their results". Examples are from the 2026-27 option file.

| # | Question | Status |
|---|---|---|
| 2 | One player ID in two club files: what does the game end with? | Answered again (1 December 2026): the club imported last lists him, the other is one player short |
| 7 | Do the studio's "PES default image" markers work in the game, both ways? | Answered for handing back (7 December 2026): a crest, a 1st kit and a sponsor board handed back show the game's own. A board named on a team with none did not show: question 50 |
| 8 | What does a team-info file do when *Apply player and squad data* is on? | Answered for ON (1 December 2026): the name changes and every squad place shows "---". OFF: nothing seen to change; not confirmed |
| 13 | Competition IDs: which number does the game go by, and which competitions can a file change? | Run on 3 December 2026. Own code and slot: the title shows. The game's own competitions (KONAMI Cup and League): title and logo do not show. A code and a slot of two competitions: two different results (13a second file, 13b), not settled |
| 15 | Can a competition take more teams than it has, and how many? | Rewritten as question 53 (the user, 7 December 2026) |
| 17 | What else of a licensed team can a file change, and are the "name may be fixed" teams fixed? | Answered (7 December 2026): a fixed team took a stadium name from its file; its short name and manager name did not change |
| 18 | What does the game keep of a team the studio deletes? | Partly answered (1 December 2026): two new players on another club's IDs show by name, that club is two shorter. 18a not looked at |
| 24 | What does a team's country (team block +14) decide in the game? | Run on 1 December 2026: nothing seen to change. Reopened as question 42 (the user, 2 December 2026: the country places a team with no league in a pool) |
| 25 | Which player IDs does the game take from a team file, and can a team file bring a new player on a new ID? (the "---" rows of 24 November) | Closed for the "---" rows. New IDs: rewritten as question 54 (the user, 7 December 2026); the lock stays until then |
| 26 | Can a team file change a team's emblem, licensed or not? | Answered (the user, 1 December 2026: "we did that 19th and 22nd"): emblems go with team names. The crest tests of 1 December decide nothing |
| 28 | What can a team file change about THE ICONS and THE LEGENDS (Classic Teams)? | Mostly answered (1 December 2026). Open: can another club take a Classic Teams place with its own name, and can a third Classic team exist? |
| 30 | Does a national team show a player added from his club's record, and a player whose record no file had? | Mostly answered (3 December 2026): a national team takes a club player whose record is in its file, and he stays at his club; an ID with no record is refused; a national player renamed in the national team's file showed "---" there and the new name at his club |
| 32 | What do the other fields of a competition file do (bytes 106 to 113 and 840)? | Run again on 7 December 2026 with logos beside the files: nothing seen to change, and the logo stayed. The Roshn Saudi League's two "title: No" answers are withdrawn (the user looked at LaLiga) |
| 41 | Why were two teams left with 11 players after their squads were taken (test 54)? | Mostly answered (3 December 2026): a club loses exactly the players another club takes; a club left under 11 is back at 11. Which players fill it: not seen |
| 42 | How does a team get into a pool, and what does its country number decide? | Rewritten as question 52 (the user, 7 December 2026). Stands: a country number did not move a pool team |
| 43 | AFC Champions League: can its title, logo and teams be changed? | Mostly answered (3 December 2026): 32 teams; teams can be swapped in the game; title and logo cannot be edited in the game and the competition cannot be exported; another club's file on one of its codes was refused |
| 46 | What in AL AHLI SAUDI's rebuilt file does the game refuse? | Answered (7 December 2026): T1 and T2 both refused, so the game refuses a player on 64906, the placeholder ID of the downloaded Roshn package |
| 47 | Detailed Settings: does the game take colours, rival teams, banners, the team sheet and the new marks from a team file? | Answered (7 December 2026): all as set, fixed teams too for rivals, banners, goalkeeper and captain; a club's manager photo and a new 3rd strip show when their pictures are in the import; a national team's crest did not change |
| 48 | Does a team file imported without its image files beside it show the pictures it names, when the game already has them? | Answered (7 December 2026): no. Without them the team loses its pictures; with them beside the file they show |
| 49 | Does a club take a crest from its team file, when the picture is in the import? | Answered (7 December 2026): yes, both another club's picture and a new picture showed |
| 50 | What does a sponsor board need besides its picture name to show on a team that had none? | Answered (7 December 2026): its name, a number and bits 5 and 6 of byte 113; with all three it showed on three teams, and the backdrop colour came in as set |
| 51 | Do outfield places of the starting eleven and the free kick and corner takers show as set? | Answered (7 December 2026): yes, all as set |
| 52 | How does a team get into a pool, so an old team stays in the game when its league is replaced? | Answered 12 December 2026 for Asia: a club written on a pool code shows in that pool in the old team's place (PERSIB BANDUNG on 5174, Other Teams (Asia)), with or without players. A pool code took a club of its own continent and refused one of another (PERSIB BANDUNG on OESTE's 4110, 11 December). Open: the Latin side again with a club of a league the game does not fix; Other Teams (Europe) |
| 53 | Can a league have fewer or more teams than the game gives it? | Partly answered 11 December 2026 (and 12 December: the PAS League can be set to 20, 18, 16 or 14 teams in the game, question 64): the game's own competition files hold no size and no list of teams; Edit swaps teams between leagues of one continent without changing a size. Open: where a swap is kept |
| 54 | Can a team file bring a new player on a new player ID? | Partly answered 11 December 2026: a created player goes to a list of created players and cannot be put in a team, so the game exports no such file. The lock on new IDs stays |
| 55 | Can a team file bring a new team on a new team ID? | Answered 11 December 2026: no. The game has no option to create or copy a team, and files on codes it does not have (5661, 4039) are refused, with and without players |
| 56 | What happens to a player whose ID is replaced with his eFootball ID? | Answered 11 December 2026: a number another player holds takes him from his club, so it is never written as an ID. A number no option-file team holds was accepted once (one player, by name); it does not open the lock |
| 57 | Do a strip's font colours (name, squad number, chest number, shorts number) show in the game as the Kits tab sets them? | Answered 11 December 2026 (FULHAM FC): yes, all four; shorts and socks colours are stored but do not show under a pasted image. The chest number was hidden (Display off, as the option file has it): see 59 |
| 58 | Which way does the game lay a kit sheet's collar piece round the neck? | Answered 11 December 2026 (CRYSTAL PALACE): bottom row at the neck, middle at the back, ends meeting at the front |
| 59 | Where does a strip keep the display of its markings: name print on or off, chest number on or off, shorts number left, right or off? | Answered 12 December 2026 (five game exports of FULHAM FC): name print byte 39 bit 6, chest number byte 39 bit 7, shorts number byte 88 bits 5 and 6 of the strip's record. Shorts number: 0 off, 1 left, 2 right (the user: export C showed "Right"). Open: a file written by the studio with them changed has not been imported |
| 60 | Does a strip with no picture show the game's own kit in the colours the studio writes, and where does the record keep the shirt's Base Design and Design 1 to 4? | Open |
| 61 | The full export of 12 December 2026 on the console: why were two team files refused, and what do the user's other notes come from? | Answered 12 December 2026: the full export in the new layout "worked perfectly"; two teams of the option file stay in the Roshn league (62) |
| 62 | Can a file hide or remove a team from a league, or only replace it? | Open |
| 63 | Why was JOBAZAVAR's file refused on code 4110, and does a pool code take only a file that leaves its strips to the game? | Open |
| 64 | Which codes does a league give up when it is made smaller in the game, and where do they go? | Answered 12 December 2026 for the PAS League (Roshn; the user: "It is proven"): two codes per step go to Other Teams (Asia), 2409 and 2693 at 18 teams, 2407 and 2408 at 16, 2401 and 2692 at 14. The codes are matched from the files, the names are the user's photo. Open: the PEU and PLA leagues |
| 65 | Which codes do the Bundesliga's and the MLS's leagues give up when made smaller, and does any file hold a league's size? | Open |

---

## The test run of 11 December 2026: the remaining questions (52 to 58)

Folder: `D:\PES21-local-test\final-exports\game-tests-2026-12-11\WEPES` (19 team files, each in a folder with every picture
it names). Built by `D:\PES21-local-test\baseline-compare\all_tests\build_dec11.py` (helpers in `lib.py`); results page
`docs/game-test-run-2026-12-11.html`, published as "Remaining Tests". **Not tested yet.**

- **Built for a console rebased on `WEPES.zip` alone** (the user, 11 December 2026: "my console data is missed up with all
  the changes. i'll rebase the console on WEPES.zip and start from there"). Every file is the option file's own file with
  the test's change; the Roshn package, the install of 29 November and every earlier test import are gone from the game.
- **The page names every team with its league** (the user, 11 December 2026: "don't give me teams names without their league.
  make sure the league names are inline with wepes.zip"), by the titles of the option file's competition files (Premier
  League, LaLiga Hypermotion, BRI SUPER LEAGUE) and the game's own names for leagues without one (Campeonato AFP PlanVital, Chile; Other
  Teams (Latin America)). The competition files were imported after the teams, on the same day.
- **Two imports.** The `a` files with *Apply player and squad data* off (no players in them), the `b` files with it on;
  no code and no player ID twice in either. The `c` files only for a new code the game accepted. Restores: `zz_restore_`,
  and `zzz_restore_` for a club whose player a test lists.
- **A file written on another code names that code in every place** (80, 756, 1040, the strip list at 128 and each kit
  record), as `tedSetTeamId` does; the export check found the first build still naming the old team inside.

| File | Question | What the file is |
|---|---|---|
| `a1_P1_4110_team_only.ted` | 52 | PERSIB BANDUNG's own file on 4110, the one free code of Other Teams (Latin America) (the game's own OESTE; no file ever went there), without players, named T52 PERSIB BANDUNG |
| `b1_P2_4110_players.ted` | 52 | The same with its 29 players, which PERSIB BANDUNG holds on its own code 2403; `zzz_restore_2403` gives them back |
| `a2_T1_5661_new_code.ted` | 55 | CD MIRANDÉS's own file on 5661, one above the highest club code of the game, without players, named T55 CD MIRANDÉS |
| `a3_T2_4039_new_code.ted` | 55 | The same on 4039, a gap in the Latin America pool's codes |
| `c1_T3_5661_players.ted`, `c2_T3_4039_players.ted` | 55 | The same with its 23 players, only if T1 or T2 was accepted |
| `b2_E1_2545_control.ted` | 56 | HUACHIPATO's own file, unchanged (three of its players have the same number in eFootball) |
| `b3_E2_2551_other_man.ted` | 56 | U. DE CONCEPCIÓN: M. GONZÁLEZ (CMF) moved from 113565 to 117068, the number eFootball gives Moisés González (a CB) of this club; the game holds it for O'HIGGINS's M. GONZÁLEZ (CB), so the file's man may be another man. The ID is changed in the squad table, the record and the look block (+240) |
| `b4_E3_2544_free_number.ted` | 56 | DEPORTES LA SERENA: F. DIAZ moved from 146220 to 175377, the number eFootball gives Fabricio Díaz of this club; no file of any stored package holds it. Changed in the same three places |
| `b5_K57_178_colours.ted` | 57 | FULHAM FC, Outfield 1st: name print 63/0/63, squad number 63/63/0, chest number 0/63/0, shorts number 0/63/63, shorts 63/32/0, socks 63/0/0. Before: 10/10/10 four times, shorts 7/7/7, socks 53/53/53 |
| `b6_K58_382_collar.ted` | 58 | CRYSTAL PALACE, Outfield 1st pointed at a new picture, `T58 COLLAR.png`: its home kit with the collar piece painted (top third green, bottom third pink, a yellow block over the middle fifth) |

**No file, by design:**
- 52 P3 and P4: the pools have no second free code (Other Teams (Asia) has two codes, both held; the two free codes of
  Other Teams (Europe), 127 and 128, are the game's own FC Bayern München and Bayer Leverkusen, which have no file to
  restore from), and a file on a held code is known to replace the team (tests 17 to 57).
- 53 and 54: they start with the game's own exports (two competitions, a created player); the page asks for them.
- 56 E4: no eFootball number of 8 digits was found in the 14 squads read (pesmaster, 11 December 2026); refused already
  in question 36.
- Codes 4110, 5661 and 4039 have no restore file: the page asks for the game's own export of OESTE first.
- eFootball numbers were matched by initial and surname within the club; whether it is the same man is not checked.
- Checked by script: every player ID of the test files against every stored package (the two full option files, the Roshn
  package, the AFC update, the Saudi Pro League update): only national teams, O'HIGGINS (E2, on purpose)
  and PERSIB BANDUNG's own code (P2, on purpose) list one. No
  package and no earlier test has a file on 4110, 4039 or 5661; 4110 has no row in the ledger, so the studio offers it.
  OESTE may be a team whose name the game keeps (BOTAFOGO SP of the same pool had its emblem locked): the page says P2 decides.

The page also asks, look only: the pools' counts (52), the options of Edit → Competitions (53) and any
option to create or copy a team (55). Question 18a (PATRIOTAS BOYACÁ) ends with the rebase: the team has its own squad again.
Not on the page: the unsettled parts of 13 (a code and a slot of two competitions), 8 (the setting off), 28 and 41.

---

## The test run of 2 December 2026: questions 41, 42, 43 and the new part of 30

Folder: `D:\PES21-local-test\final-exports\game-tests-new\WEPES` (21 team files). Built by
`D:\PES21-local-test\baseline-compare\all_tests\build_new.py`; results page `docs/game-test-run-2026-12-02.html`, published as
"Game tests of 2 December: 11 players, pools, AFC, national teams". **Run on 3 December 2026**; results on questions 15, 30, 41, 42 and 43.

- One import (batch 1, eight files, *Apply player and squad data* on), then the restores (batch 2: `zz` for the teams
  changed, `zzz` for the clubs that lost players).
- Each file changes one thing, on a team no earlier test touched, and lists only player IDs the game holds (checked
  against every file the game has accepted). The page shows each team's number of players before the import.

| File | Question | What the file is |
|---|---|---|
| `b01_q41a_4002_takes_3.ted` | 41 | BOLÍVAR plus 3 players of CINCINNATI |
| `b01_q41b_4032_takes_16.ted` | 41 | ESTUDIANTES DE MÉRIDA plus 16 players of INDEPENDIENTE DEL VALLE, which leaves it 8 |
| `b01_q41c_46_nat_takes_1.ted` | 41, 30 | PERU plus one player of UNIVERSITARIO, his record copied in |
| `b01_q30a_49_own_player.ted` | 30 | URUGUAY with one of its own players renamed |
| `b01_q30b_47_id_only.ted` | 30 | CHILE plus a squad place holding only the ID of a SPORTING CRISTAL player, no record |
| `b01_q42a_4031_country.ted` | 42 | JORGE WILSTERMANN (Other Teams (Latin America)) with England's country number |
| `b01_q42b_5189_country.ted` | 42 | SLAVIA PRAHA (Other Teams (Europe)) with a Latin American country number |
| `b01_q43c_71205_other_club.ted` | 43 | LIBERTAD's whole file on SHAHR KHODROU's AFC Champions League code |

**No file for these, by design** (look-only rows on the page):
- Question 15 (number of teams in a league with a competition file): no team or competition file names a league, so no
  file can test it. The page asks for the seven counts.
- Question 42, what the files already show: the option file's country numbers are not the clubs' countries (FC St. Pauli
  carries 16, ARSENAL FC and MANCHESTER UNITED carry 204 on Other Teams (Europe) codes), and the downloaded Saudi league put
  AL HILAL, AL NASSR, AL AHLI SAUDI and AL TAAWOUN on AFC Champions League codes (67025, 68113, 66885, 68116), not on
  league codes. Read from the files, not seen in the game: the page asks where the game lists them.
- Question 43, title and logo: the option file has no competition file for the AFC Champions League and its code and slot
  are not known, so the test needs the game's own export of it first.

---

## The run of 7 December 2026 on older questions (46, 7, 17, 32), chosen by the user

The earlier runs of questions 7, 17 and 32 judged nothing: their team and competition files went in without the picture
files they name, which leaves a team without its pictures (question 48), and the page gave no before-values. Built again
on 7 December 2026, each file in a folder with every picture it names; results page `docs/game-test-run-2026-12-07-old.html`,
published as "Old Questions Tests". Folder `D:\PES21-local-test\final-exports\game-tests-2026-12-07-old-questions`. Not tested yet.
- **46:** T1 and T2 of 3 December (`game-tests-2026-12-03-alahli-3`, already with their pictures), as they are.
- **7** (teams unchanged since the install of 29 November, one change each): `Q07A_366.ted` LEVANTE UD, crest handed back
  to the game as *Remove reference* writes it (number 0xFFFF, no name, mark off); `Q07B_2350.ted` SC FREIBURG, 1st kit
  handed back (blank kit header and name); `Q07C_1760.ted` BRISTOL CITY, sponsor board 1's name blanked; `Q07D_2551.ted`
  U. DE CONCEPCIÓN (no boards), board 1 named `Sky1.png`.
- **17** (teams fixed by PES, Liga Argentina, one field each): `Q17A_2730.ted` SARMIENTO, short name SAR to T17;
  `Q17B_2538.ted` UNIÓN, stadium name Estadio 15 de Abril to T17 TEST STADIUM; `Q17C_1236.ted` ARGENTINOS JUNIORS,
  manager name G. MILITO to T17 MANAGER (46 bytes at 677).
- **32:** the five competition files of 30 November, unchanged, each with its logo picture in `Logo`: Q32A, Q32B, Q32E on
  LaLiga Hypermotion (80), Q32C, Q32D on the Roshn Saudi League (52). The page asks for title, logo and number of teams
  against how they were.
- Restore: `3 Restore teams` and `3 Restore competitions`, the same teams' and competitions' own files with their pictures.
- **One folder for the console** (the user, 7 December 2026: "put them all in one wepes folder"): `D:\PES21-local-test\final-exports\game-tests-2026-12-07-all\WEPES`
  holds all of the above and the two crest files of question 49, each file in its own folder with its pictures; restore
  files are named `zz_restore_<code>`.

---

## Results of the run on older questions, 7 December 2026 (the user's answers from the results page)

Every file had its pictures beside it. In the user's words:
- **46:** `T1.ted` "Refused"; `T2.ted` "Refused".
- **7:** Q07A (LEVANTE UD, crest handed back) "Accepted", crest no longer its picture "Yes", kits "Yes". Q07B (SC FREIBURG,
  1st kit handed back) "Accepted", 1st strip no longer its picture "Yes", other strips "Yes", crest "Yes". Q07C (BRISTOL
  CITY, board 1's name blanked) "Accepted", board 1 "Yes", boards 2 and 3 "Yes"; note: "empty is set to default PES image
  1". Q07D (U. DE CONCEPCIÓN, board 1 named Sky1.png on a team with none) "Accepted", board 1 "No"; note: "default PES
  images 1,2,3".
- **17** (teams fixed by PES): Q17A (SARMIENTO, short name to T17) "Accepted", "No". Q17B (UNIÓN, stadium name to T17
  TEST STADIUM) "Accepted", "Yes". Q17C (ARGENTINOS JUNIORS, manager name to T17 MANAGER) "Accepted", "No".
- **32:** Q32A, Q32B, Q32E (LaLiga Hypermotion): "Accepted", title tag "Yes", logo "Yes", number of teams and everything
  else as before "Yes". Q32C, Q32D (Roshn Saudi League): "Accepted", title tag "No", logo "Yes", everything else "Yes".
- Restore: "Done".

What it settles: *Remove reference* works in the game for a crest, a kit and a sponsor board (the game's own picture
shows). A fixed team takes a stadium name from its file but keeps its short name and manager name. Bytes 106 to 111 of a
competition file change nothing seen in Edit, and a competition file keeps its logo when the picture is in the import
(it was lost without it on 3 December). Left open: question 50. **Withdrawn, 7 December 2026:** the two "title tag: No" answers for the Roshn Saudi League (Q32C,
Q32D); the user: "my bad, i was looking at Laliga, don't count it again. it was already established that it's an
editable league".

---

## The user, 7 December 2026: AFC Champions League team names

Asked "Can AFC Champions League teams' names be changed by a file?" (the table of 3 December had a tick, the option
file's team files keep the game's own crest), the user: "No, game keeps them". In the ledger (`js/app-ledger.js`).

---

## Seen in the game by the user, 7 December 2026: which teams of the big leagues are locked

The user: "in Premier League, only Arsenal, Manchester United cannot edit the team name and emblem and home ground, while
all other teams are editable. but i have two other same teams setting in other europ. the same in Laliga EA, for FC
Barchalona only, another editable version is setting in Bundesliga. in Serie A TIM, Inter Milan and AC Milan are fully
editable." In the rule book under "One answer per league of the game"; in the code as `TEAM_NAMES_TESTED`.

---

## The test run of 30 November 2026: the questions the user chose

Folder: `D:\PES21-local-test\final-exports\game-tests-all\WEPES`. Built by `D:\PES21-local-test\baseline-compare\all_tests\build_sel.py`
(helpers in `build_all.py`); results page `docs/game-test-run-all.html`, published as "Game tests: the import tests you chose,
batch by batch". **Batches 1 to 6 run on 1 December 2026** (results in the page's database; analysis in
`docs/GAME_TEST_RESULTS_2026-12-01.md`).

- **1 December 2026: the game did not list the competition files** (the user: "batches 7, 8, and 9 files cannot be seen by
  the game at all"). Cause not found: the files pass the checks and are built like the competition files the game listed
  on 22 November (`test21_bri.ced`, in a folder of 21 files); the folder this time held 445 files of every kind. The 20
  competition files moved to a folder of their own, `D:\PES21-local-test\final-exports\game-tests-comp\WEPES`
  (`fix_comp.py`), with two untouched control files under names the game has listed (`79.ced`, `KonamiCup.ced`); the
  page asks first which of them the import list shows. Batches 10 and 11 stay in the team folder.
- **The version stamp of a competition file is written twice**: byte 840 (1, 5 or 7) and three numbers in the clear
  header (bytes 12, 16, 20: 10000 + 100 x that number, and 100 x it twice). Read from all files at hand; not a game
  result. The first `q32d` and `q32e` files changed byte 840 alone, so they are replaced: `b07_q32d_version.ced` changes
  both places, `b09_q32e_three.ced` changes the three fields and leaves the stamp.

- **A batch is a set of files ticked together in one import**: one import screen, one setting, at most one file per team
  code or competition slot, no player ID in two club files (checked by the build script). The batch is the file-name
  prefix (`b01_` … `b12_`); names are 30 characters or fewer.
- **Every file is built on what the game holds now**: the file of the first install of 29 November where the game accepted
  it (`D:\PES21-local-test\export results\WEPES`), else the option file's own file, so the image names are the game's. The
  older test folders for 25, 30 and 32 were built on the coded package's image names and are not to be used.
- Batches 1, 2, 4, 6 and 10: Import Team with *Apply player and squad data* on. Batch 5: the same with it **off** (question 8).
  Batch 3: Import Images, Team Emblems. Batches 7 to 9: Import Competition. Batches 11 and 12 put back every team and
  competition touched (`b11_zzz_` files are clubs whose players a test file lists; they are read last).
- Question 32 is on LaLiga Hypermotion (80) and the Roshn Saudi League slot (52) only, one field per batch.
- Question 15 is the user's design of 24 November (tests 88 to 115), rebuilt on what the game holds now: 361 files. Five
  teams are left out because their own files list players other clubs hold now and would take them (AREMA FC 200, PERSITA
  TANGERANG 2401, GARUDAYAKSA FC 2406, PSIM YOGYAKARTA 2408, MALUT UNITED FC 2697).
- The three `q25a` files (Man City, Villarreal, Feyenoord as the game has them) are in batch 6, away from the national
  teams of batch 1, which list the same players.
- Question 13c also has the KONAMI League (code 99, slot 86, from the game's own export), standing for the game's own
  leagues: none of those has a file to start from. Question 28 also has another club's squad on THE LEGENDS' code (batch 4).

| Batch | File | Question | What the file is |
|---|---|---|---|
| 1 | `b01_q25b_351_two_new.ted` | 25 | SPARTA ROTTERDAM + 2 players on IDs no file has ever used: T25B BIT31 (2147545253) and T25B BIT30 (1073940351) |
| 1 | `b01_q25b_250_ranges.ted` | 25 | TWENTE + 4 new players, one per ID range: T25C BIT30 (1073940352), T25C BIT31 (2147545254), T25C RANGE01 (16971776), T25C PLAIN (1067986) |
| 1 | `b01_q25b_349_ten_new.ted` | 25 | HERACLES + 10 new players at once (T25D NEW 01 to 10) |
| 1 | `b01_q25e_4038_taken_id.ted` | 25 | PEÑAROL + a different man, T25E TAKEN ID, written on the ID of E. BENÍTEZ (58152) of GUARANÍ |
| 1 | `b01_q02_4044_two_clubs.ted` | 2 | LDU QUITO + J. VARGAS (55739), a player DELFIN's file also lists, with his own record unchanged |
| 1 | `b01_q18_4036_freed_ids.ted` | 18 | ORLANDO CITY + 2 new men, T18 REUSED ONE and TWO, on the IDs of two NASHVILLE SC players (D. LOVITZ 55660, T. BUNBURY 56029), as the studio does after NASHVILLE SC is deleted in it |
| 1 | `b01_q30_12_italy.ted` | 30 | The squad as Health check > Repair the squad wrote it on 25 November (a place whose player had no record filled from his club's record, or the squad list rebuilt) |
| 1 | `b01_q30_14_germany.ted` | 30 | The squad as Health check > Repair the squad wrote it on 25 November (a place whose player had no record filled from his club's record, or the squad list rebuilt) |
| 1 | `b01_q30_19_poland.ted` | 30 | The squad as Health check > Repair the squad wrote it on 25 November (a place whose player had no record filled from his club's record, or the squad list rebuilt) |
| 1 | `b01_q30_9_belgium.ted` | 30 | The squad as Health check > Repair the squad wrote it on 25 November (a place whose player had no record filled from his club's record, or the squad list rebuilt) |
| 2 | `b02_q17_1818_licensed.ted` | 17 | AAB (licensed, 3F Superliga): short name T17, stadium T17 TEST STADIUM, manager T17 MANAGER, crest and 1st kit set to CSKA SOFIA's (images the game has); team name and squad untouched |
| 2 | `b02_q17_121_may_be_fixed.ted` | 17 | AC MILAN (a "name may be fixed" team): renamed T17B AC MILAN, nothing else |
| 2 | `b02_q24_2473_country.ted` | 24 | CHICAGO FIRE: country byte from 145 (Bolivia) to 135 (USA); first player renamed T24 USA to show the file landed |
| 2 | `b02_q26_177_league_file.ted` | 26 | EVERTON FC: crest set to LIVERPOOL FC's (number 121, image "Liverpool Logo Jackliee.png"), team renamed T81 ... |
| 2 | `b02_q26_242_own_league.ted` | 26 | AZ: crest set to CHELSEA FC's (number 113, image "Chelsea Logo Jackliee.png"), team renamed T82 ... |
| 2 | `b02_q26_2382_pool.ted` | 26 | CSKA SOFIA: crest set to TOTTENHAM HOTSPUR's (number 125, image "Tottenham Logo Jackliee.png"), team renamed T83 ... |
| 2 | `b02_q26_2478_mls.ted` | 26 | ATLANTA UNITED: crest set to INTER MILAN's (number 140, image "Inter Logo Jackliee.png"), team renamed T84 ... |
| 2 | `b02_q26_52_national.ted` | 26 | JAPAN: crest set to MANCHESTER CITY's (number 122, image "Man City Logo Jackliee.png"), team renamed T85 ... |
| 2 | `b02_q28_2703_legends.ted` | 28 | THE LEGENDS: crest set to NEWCASTLE UNITED's (number 127, image "Newcastle Logo Jackliee.png"), team renamed T86 ...; every player renamed T86 ... (shirt name T86) |
| 2 | `b02_q28_2704_icons_fewer.ted` | 28 | THE ICONS: renamed T87 THE ICONS, squad cut from 40 players to 33 (out: I. ZAMORANO, D. FORLÁN, D. LAW, F. INZAGHI, L. MESSI, DENÍLSON, XABI ALONSO) |
| 2 | `b02_q07_4045_to_default.ted` | 7 | BARCELONA SC: crest, 1st kit and sponsor board 1 handed back to the game, as "Remove reference" writes it (crest number 0xFFFF and no crest name; an all-zero kit header and no kit name; no board name) |
| 2 | `b02_q07_2676_from_default.ted` | 7 | SPORT BOYS (crest and kits left to the game): crest number 0 with PEÑAROL's crest image name, and PEÑAROL's 1st kit header and image name, as the studio writes a default slot that gets an image |
| 2 | `b02_q07_5139_new_image.ted` | 7 | BOTAFOGO SP (crest left to the game): crest number 0 with a NEW image name, "T07 NEW CREST.png" (the image is batch 3) |
| 3 | `b03 image/T07 NEW CREST.png` | 7 | A green crest reading T07, for BOTAFOGO SP |
| 4 | `b04_q30_9_carrasco.ted` | 30 | BELGIUM as in batch 1, plus Y. CARRASCO on his own ID 57213, which no team file of the option file holds (record from the Roshn package) |
| 4 | `b04_q30_19_frankowski.ted` | 30 | POLAND as in batch 1, plus P. FRANKOWSKI on his own ID 123147, which no team file of the option file holds |
| 4 | `b04_q28_2703_other_squad.ted` | 28 | THE LEGENDS' code (2703) carrying another club's squad: NACIONAL's players, numbers, squad list and tactics, under the name T28 NACIONAL SQUAD; crest and kits stay THE LEGENDS' |
| 5 | `b05_q08_4034_info_OFF.ted` | 8 | CARACAS as a team-info file: renamed T08 CARACAS, no players in the file. Import with Apply player and squad data OFF |
| 6 | `b06_q08_4034_info_ON.ted` | 8 | CARACAS as a team-info file: renamed T08 CARACAS, no players in the file. Import with Apply player and squad data ON |
| 6 | `b06_q25a_173_man_city.ted` | 25 | MANCHESTER CITY as the game was given it on 29 November, unchanged: 27 players, every place has a record and is in the squad list |
| 6 | `b06_q25a_267_villarreal.ted` | 25 | VILLARREAL CF as the game was given it on 29 November, unchanged: 23 players, every place has a record and is in the squad list |
| 6 | `b06_q25a_117_feyenoord.ted` | 25 | FEYENOORD as the game was given it on 29 November, unchanged: 26 players, every place has a record and is in the squad list |
| 7 | `b07_q13_a_own_pair.ced` | 13 | Sky Bet Championship (code 79, slot 66) titled T13A ONE |
| 7 | `b07_q13_c_konami_cup.ced` | 13 | The game's own KONAMI Cup (code 47, slot 37; no file in the option file), from the game's own export: title T13C KONAMI CUP and the Emirates FA Cup logo |
| 7 | `b07_q13_d_cup_slot.ced` | 13 | The cup Coupe de France (code 26, slot 18) given the league title "T13D Bundesliga" |
| 7 | `b07_q13_d_league_slot.ced` | 13 | The league Bundesliga (code 50, slot 39) given the cup title "T13D Coupe de France" |
| 7 | `b07_q13_c_konami_league.ced` | 13 | The game's own KONAMI League (code 99, slot 86), from the game's own export: title T13C KONAMI LEAGUE and the Premier League logo. It stands for the game's own leagues (Eredivisie and the others have no file to start from) |
| 7 | `b07_q32a_b108.ced` | 32 | LaLiga Hypermotion (code 80): tag in front of the title, and bytes 108-109 from 22 to 952 |
| 7 | `b07_q32d_version.ced` | 32 | Roshn Saudi League (code 52): tag in front of the title, and the version stamp from 7 to 1 in both places (byte 840; header 10700/700/700 to 10100/100/100) |
| 8 | `b08_q13_a_other_code.ced` | 13 | The same slot 66 (Sky Bet Championship), the same file, with only the code changed to ANOTHER one, 83 (Sky Bet Playoffs's), titled T13A TWO |
| 8 | `b08_q32b_b110.ced` | 32 | LaLiga Hypermotion (code 80): tag in front of the title, and bytes 110-111 from 4226 to 321 |
| 8 | `b08_q32c_b106.ced` | 32 | Roshn Saudi League (code 52): tag in front of the title, and bytes 106-107 from 60 to 61 |
| 9 | `b09_q32e_three.ced` | 32 | LaLiga Hypermotion (code 80): tag in front of the title, and bytes 108-109 from 22 to 952, bytes 110-111 from 4226 to 321, bytes 106-107 from 52 to 61 |
| 9 | `b09_q13_b_other_slot.ced` | 13 | Code 79 (Sky Bet Championship) written on ANOTHER slot, 70 (Sky Bet Playoffs's), titled T13B SAME CODE |
| 10 | `b10_t088_… (5 files)` | 15 | Superliga Quilmes Clasica (26 teams in the game): the own files of 5 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t089_… (7 files)` | 15 | English 2nd Division (24 teams in the game): the own files of 7 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t090_… (9 files)` | 15 | Spanish 2nd Division (22 teams in the game): the own files of 9 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t091_… (10 files)` | 15 | Spor Toto Super Lig (21 teams in the game): the own files of 10 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t092_… (11 files)` | 15 | Campeonato Brasileiro Serie A (20 teams in the game): the own files of 11 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t093_… (11 files)` | 15 | Campeonato Brasileiro Serie B (20 teams in the game): the own files of 11 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t094_… (11 files)` | 15 | Colombian League (20 teams in the game): the own files of 11 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t095_… (11 files)` | 15 | Dominos Ligue 2 (20 teams in the game): the own files of 11 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t096_… (11 files)` | 15 | English League (20 teams in the game): the own files of 11 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t097_… (11 files)` | 15 | Ligue 1 Conforama (20 teams in the game): the own files of 11 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t098_… (11 files)` | 15 | PAS League (fictional) (20 teams in the game): the own files of 11 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t099_… (11 files)` | 15 | PEU League (fictional) (20 teams in the game): the own files of 11 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t100_… (11 files)` | 15 | PLA League (fictional) (20 teams in the game): the own files of 11 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t101_… (11 files)` | 15 | Serie A Tim (20 teams in the game): the own files of 11 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t102_… (11 files)` | 15 | Serie Bkt (20 teams in the game): the own files of 11 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t103_… (11 files)` | 15 | Spanish League (20 teams in the game): the own files of 11 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t104_… (13 files)` | 15 | Eredivisie (18 teams in the game): the own files of 13 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t105_… (13 files)` | 15 | Jupiler Pro League (18 teams in the game): the own files of 13 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t106_… (13 files)` | 15 | Liga Nos (18 teams in the game): the own files of 13 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t107_… (14 files)` | 15 | Campeonato Afp Planvital (17 teams in the game): the own files of 14 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t108_… (15 files)` | 15 | Chinese Super League (16 teams in the game): the own files of 15 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t109_… (15 files)` | 15 | Russian Premier Liga (16 teams in the game): the own files of 15 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t110_… (15 files)` | 15 | Thai League (16 teams in the game): the own files of 15 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t111_… (19 files)` | 15 | 3f Superliga (12 teams in the game): the own files of 19 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t112_… (19 files)` | 15 | Ladbrokes Premiership (12 teams in the game): the own files of 19 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t113_… (21 files)` | 15 | Raiffeisen Super League (10 teams in the game): the own files of 21 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t114_… (29 files)` | 15 | Other Asian teams (2 teams in the game): the own files of 29 other existing teams, unchanged, each on its own code: AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH … |
| 10 | `b10_t115_… (12 files)` | 15 | ADNOC Pro League (14 teams in the game): the own files of 12 other existing teams, unchanged, each on its own code: ADHYAKSA F.C. BANTEN, BALI UNITED, BHAYANGKARA LAMPUNG FC, BORNEO FC … |

---

## 2. One player ID in two club files: what does the game end with?

**Why it matters.** A player record is one record in the game, but two team files can list its ID: two different men (M.
Samuelsen at AAB and Marc Guiu at Chelsea, both 109047; 28 such IDs in the option file), or the same man after a
transfer when his old team's file still lists him. The health check says which player "the game ends with": the one in
the part imported last (WEPES/1 … 7), and for two files in the same part the rule book says "not known". The studio has
never seen what the game does with the other team: whether he is listed in both, whether the first team loses him and is
left a player short, or whether the second file is refused.
*Depends on it:* rule book §7 "Two different players on one game ID" (`sharedIds`, *Keep it with …*), "The same player in
two clubs", and the level of both health-check groups (a must-fix only if the game breaks something).

**Test 2a: the installed option file, nothing to export**
1. In the studio, Health check → Game IDs → *Different players on one game ID*: note three or four rows, with the part
   (WEPES/1 … 7) of each team's file. Include 109047 (AAB / Chelsea) and at least one pair whose files are in the
   **same** part.
2. In the game, with the option file installed as it is, open both teams of each pair (Edit → Teams → the team →
   Players).
3. Look at: which team lists a player on that record and under which name; whether the other team has one player fewer
   than its file; whether both teams list the same player.

**Test 2b: the order within one part**
1. For a same-part pair from 2a, import the two team files one at a time, first team A then team B, and look; then B
   then A, and look again.
2. Then import both ticked together in one go, and look.

| The game shows | What it means for the app |
|---|---|
| The player is at the team imported last, under that file's name; the other team is one player short | "The file imported last wins" holds. Keep the rule; the other team's place in the squad may then break the "no gaps in places 1–18" rule at the next export from the game, so the group stays a must-fix. |
| Both teams list him, with the last file's name and details | One record shared by two clubs is possible. *Same player in two teams* could become a suggestion instead of a problem; *Different players on one game ID* stays (one of the two men is lost). |
| The second file is refused | An ID in two club files blocks an import. Both groups are must-fix and the export should refuse to write the pair. |
| Same part, both ticked together: the result follows the file names or folder order | Write that order into the rule book in place of "same part: not known" and show it in the health check. |
| Same part: no fixed order | Keep "not known", and say on the row that the result depends on the import order. |

**Result:** 1 December 2026, PS5, the files of the 30 November run. The user's answers on the results page, in their words: `b01_q02_4044_two_clubs.ted` accepted. LDU QUITO lists J. VARGAS: "Yes". DELFIN: "One player short".

---

## 7. Do the studio's "PES default image" markers work in the game, both ways?

**Why it matters.** How a team file says "use the game's own image" was measured on the option file's 679 team files,
not seen in the game: crest number 0xFFFF, stadium number 0xFFFF, an all-zero kit header. The studio writes these itself
in two directions. *Remove reference* blanks a dead image name and sets the marker "so it shows the game's image". Giving
a default slot an image sets a small crest number, or copies the kit header of a working kit of the same family.
*Depends on it:* rule book §4 "PES default images" (`TED.build` wrapper), "A dead image name can be removed from its team
file" (`msRemove`, `clearImgs`), *Fix: link it* (`orApply`), and every "PES default" tag in the app.

**Test 7a: back to the game's own image**
1. Health check → Images → *Images the team files name but the option file doesn't include*: on one team press *Remove
   reference* for a kit, and on another for a sponsor board. Export *Changes only*, import the two team files with
   *Overwrite image files of the same name* on.
2. Look at: that team's kit in the game (the game's own kit for that team, a plain white or blank kit, or the old
   image?); the sponsor board in the stadium.

**Test 7b: from the game's own image to yours**
1. Pick a team whose crest is tagged "PES default" and one with a "PES default" kit. Give each an image (check the image
   space table shows a free space of that type first). Export *Changes only*, import the two team files and their images.
2. Look at: the crest on the team select screen and in a match; the kit on the players, and its number and name colours.

| The game shows | What it means for the app |
|---|---|
| 7a: the game's own kit and board | The markers are right. Record it as tested. |
| 7a: a blank or white kit, or a broken image | The marker is not enough or not right. *Remove reference* must be withdrawn for that kind until the right bytes are found (export the team from the game and compare the files). |
| 7b: both images show correctly | Writing into a default slot works. Record it as tested. |
| 7b: the crest or kit does not show, or the kit shows with wrong collar, numbers or colours | The crest number or the borrowed kit header is wrong. *Fix: link it* and the kit slots must not treat a default slot as free until fixed. |

**Result:** 1 December 2026, PS5, the files of the 30 November run. The user's answers on the results page, in their words: the team given back to the game's own images (`b02_q07_4045_to_default.ted`) was accepted and its crest was "The old one"; "CANT TEST THE REST NOW" (kit and sponsor board not looked at). The team given another team's images on a default slot (`b02_q07_2676_from_default.ted`) was accepted and its crest was "Another picture" ("sba cres"). The new image (`T07 NEW CREST.png`) was imported; the team that names it (`b02_q07_5139_new_image.ted`, accepted) showed "Another picture" ("same crest bfc"). The user on that team: "the team cannot edit the emblem anyway. option disabled in team edit..". Not settled: no test showed the picture its file named.

---

## 8. What does a team-info file do when *Apply player and squad data* is on?

**Why it matters.** A team with no players in the studio gets a team-info file, "imported with *Apply player and squad
data* off so the game keeps its own squad". But the game applies that setting to a whole import, and a full install
imports every team file in one go with it on. What the game then does with a file that carries no squad is not known.
*Depends on it:* rule book §4 "A team with no squad in the studio gets a team-info file", database rules §6.4, the README
("name starts with `I`"), and the import steps the export's notes should give.

**Test**
1. In the studio, pick a team that has players in the game and remove its squad in the studio (or use a team that has
   none), and change its name slightly. Export; find its team-info file.
2. In the game, note the team's players. Import the file with *Apply player and squad data* **off**. Look at the name
   and the players.
3. Import it again with the setting **on**. Look again.

| The game shows | What it means for the app |
|---|---|
| Off: name changed, players kept. On: the same | The setting does not matter for these files; they can go in the same import as everything else. |
| On: refused | Team-info files must be imported separately. The export should put them in a folder of their own and say so in its notes. |
| On: the team's players are emptied or replaced | The same, and more urgent: mark it a must-fix to import them separately. |
| Off: the name does not change either | Team-info files do nothing; give such a team the game's own squad in its file instead. |

**Result:** 1 December 2026, PS5, the files of the 30 November run. The user's answers on the results page, in their words: setting OFF (`b05_q08_4034_info_OFF.ted`): neither Accepted nor Refused was pressed; the name stayed "CARACAS"; "no idea. 25 players". Setting ON (`b06_q08_4034_info_ON.ted`): accepted; the name is "T08 CARACAS"; players "Emptied": "25 places total, all show \"---\". also crest changed to C".

---

## 13. Competition IDs: which number does the game go by, and which competitions can a file change?

**Why it matters.** A competition file carries two numbers: a code (at byte 80) and a slot (2 bytes at 104). On 19
November a file was placed by its slot, not its code (competition 188 landed on the Premier League). On 22 November a
league's title and emblem changed without trouble. Still assumed: that the code does nothing; that a file can target
any slot, including the 22 competitions the option file has no file for; and what two files on one slot do.
*Depends on it:* rule book §4 "Game codes → Competitions" (`compSlots`, `shownNo`, *Allocate a slot*), `CED.build`
(`compId`), and "Competitions with no competition file" in the health check.

**Tests** (competition files only; ask for the files)
- **13a** One league's file written twice for the **same slot** with **two different codes** and two titles, imported
  one at a time: does the second replace the first, whatever its code?
- **13b** The same title on **two different slots** with the **same code**: do both competitions change?
- **13c** A file on the slot of one of the game's **own competitions** (one with no file in the option file), with a new
  title and emblem.
- **13d** A file on a **cup's** slot and one on a **league's**, titles swapped: does a league become "a cup" in name
  only, or does anything about its format change?
For each: accepted or refused, and the title and emblem shown in the competition list and in a match.

| The game shows | What it means for the app |
|---|---|
| 13a: the second replaces the first; 13b: both change | Only the slot counts. Show the slot everywhere and stop treating the code as an ID. |
| 13a: both titles exist somewhere | The code matters too; the pair (code, slot) must stay as the option file has it. |
| 13c accepted | Every competition of the game can be retitled; the studio can write files for the 22 it has none for. |
| 13c refused | Those competitions are fixed; say so on the competition's page. |
| 13d: only names change | A competition file is title and emblem only; format and teams come from the game. |

**Result:** 3 December 2026, PS5, batches 7, 8, 9 and 12 of the 30 November run (folder `game-tests-left`). The user's answers, in their words: every file accepted. **13a**, own code and slot (`b07_q13_a_own_pair.ced`): the Championship shows T13A ONE: "Yes". Then another code on the same slot (`b08_q13_a_other_code.ced`, code 83 on slot 66): T13A TWO shows on "Neither"; "game reset the league to origin logo and team name". **13b**, the Championship's code on the Playoffs' slot (`b09_q13_b_other_slot.ced`; neither Accepted nor Refused pressed): T13B SAME CODE shows on "The Playoffs"; "also lost the logo". **13c**, the game's own KONAMI Cup and KONAMI League (`b07_q13_c_konami_cup.ced`, `b07_q13_c_konami_league.ced`): accepted; title "Does not show"; logo "Does not show". **13d**, a league title on a cup and a cup title on a league (`b07_q13_d_cup_slot.ced`, `b07_q13_d_league_slot.ced`): accepted; what changed: "Nothing"; "cups dont have teams to check". Corrected by the user the same day: "i don't have Coupe de France. the name of bundeliga was changed to T13D, and the logo restored to default PEU League" (so the league took the file's title and lost its logo; the cup file tested nothing). All eight restore files: "Done".

**Result (13c):** withdrawn. The results recorded on 24 November 2026 are not trusted (the user, 24 November: "I don't trust the
tests I did … after t60 … I'll have to test them again"). They are in the git history of this file (commit fb2b056) for
comparison only; nothing in the studio rests on them.
The two pairs read from the game's own export that day stay: KONAMI Cup (code 47, slot 37) and KONAMI League (code 99,
slot 86).

---

## 15. Can a competition take more teams than it has, and how many?

**Why it matters.** The user wants to add teams to competitions (asked 2026-11-22). Question 14 found that a league is
the set of team codes the game gives it, and no team or competition file carries a team list. So a file alone can't add
a team to a league: either the game's own Edit (Competition Structure) can, or a league's size is fixed and a new club
can only take the code of a team that leaves. The studio lets a project put any number of teams in a competition and
does not check this against the game.
*Depends on it:* rule book §5 "Teams, competitions and seasons", the Summary's "moves to make in the game's Competition
Structure" (`slotGuideHTML`), Game codes → *Allocate a slot*, and question 14d (cups).

**What is settled (the user's table, 2 December 2026).** Number of teams: ✕ for the game's own leagues, the World Cup
and Classic Teams; ✓ for pools (how: question 42); does not apply to other cups; AFC Champions League: question 43.
**Waiting: leagues with a competition file.** The earlier tests for this question could not answer it and are dropped:
the game's Edit has no add or swap option (the user, 24 November), and a team's own file on its own code cannot add it
to a league (the 31-teams files of 24 and 30 November).

**Test** (the only way a team is known to change place is losing its league and landing in a pool by its country: the
user, 2 December 2026; run it with question 42)
1. No file: count the teams the game lists in each league that has a competition file. Write the numbers down.
2. Question 42 step 4: a team of one of these leagues gets a pool's country number. Count its league again.
3. Question 42 step 3: a pool team gets the country number of one of these leagues. Count that league again.
4. If 3 added a team: repeat with a second and a third team, then start a League mode with that league. Are all teams in
   the fixtures?

| The game shows | What it means for the app |
|---|---|
| 2: one fewer, 3: one more | Number of teams ✓: the country number moves a team in and out. The studio sets it when a team changes league and lists the count per league. |
| 2: one fewer, 3: no change | A league can shrink but not grow: ✕ for growing; a new club must take a code of the league. |
| Neither changes | Number of teams ✕ for these leagues too: the code alone decides. |

**Result:** 3 December 2026, the user's counts (step 1 only): Premier League 20, LaLiga EA SPORTS 20, Bundesliga 20, Sky Bet Championship 24, LaLiga Hypermotion 22, Roshn Saudi League 14, ADNOC Pro League 14 (first typed as 1; the user, 3 December: "last one is 14 not 1"). Steps 2 to 4 have no file: the country number did not move a pool team (question 42).

---

## 17. What else of a licensed team can a file change, and are the "name may be fixed" teams fixed?

**Why it matters.** Tests 58 to 60 settled the name: a licensed team keeps the game's name whatever its file says, and
its squad still changes (tests 25 to 57). So the studio locks *Team name* for the 436 teams it marks "name fixed by the
game" (level 2) and leaves everything else editable. Nobody has looked at the rest: the short name on the scoreboard, a
crest of its own (test 59 gave Brøndby one, but only the name was noted), the kits, the stadium name and the manager.
The 23 teams marked "name may be fixed" (level 1) are not locked, and only two are known: COMO 1907 on Brescia's code
kept Brescia's name, ATLÉTICO HUILA on Cúcuta Deportivo's code took its own.
*Depends on it:* rule book "Edit only what the game lets change" and "The studio marks those codes" (`teamFixed`,
`nameFixed`, `infoTab`), the export of crests and kits for licensed teams, and the health check's "Name in the game".

**Test 17a: one licensed team, everything but the name** (AAB, 3F Superliga, code 1818, or ANGERS, Ligue 1, code 403)
1. In the studio change its short name (3 letters), give it a crest of its own and a home kit image, change the stadium
   name and the manager's name. Leave the team name and the squad as they are.
2. Export *Changes only*, import that team file and its images (*Overwrite image files of the same name* on).
3. Look at: the short name on the scoreboard in a match, the crest on the team select screen, the home kit, the stadium
   name, the manager in Edit. Note each as changed or not.

**Test 17b: the "name may be fixed" teams** (AC MILAN, Serie A, code 121; SHAKHTAR DONETSK, Other Teams (Europe), code 1232)
1. Rename each to "T17B" plus its name, nothing else. Export *Changes only*, import the two team files.
2. Look at: which name the game shows for each.

| The game shows | What it means for the app |
|---|---|
| 17a: nothing but the squad changes | A licensed team is the game's in everything but its players: lock its short name, crest, kits, stadium and manager too, and leave them out of the export. |
| 17a: some change, some don't | Lock exactly the ones that don't, each with this test as the reason; the rest stay editable. |
| 17a: all change | Only the name is locked (as now). |
| 17b: both keep the game's name | Level 1 behaves like level 2 in licensed leagues: lock it too, or raise those teams to level 2. |
| 17b: both take the new name | Level 1 is not fixed; drop "may be" for those signs, or keep it as a hint only. |
| 17b: they differ | Level 1 stays a "may"; record the two results by name. |

**Result:** 1 December 2026, PS5, the files of the 30 November run. The user's answers on the results page, in their words: 17a (`b02_q17_1818_licensed.ted`, AAB) accepted; nothing could be judged: "no idea what the old was" (the page did not show the old values). 17b (`b02_q17_121_may_be_fixed.ted`) accepted; the name shown is "T17B AC MILAN".

---

## 18. What does the game keep of a team the studio deletes?

**Why it matters.** The studio lets you delete any team the game doesn't fix, and *Make room* recommends deleting
teams to free their players' IDs for players without one. The tests showed that a team code always exists in the game
(a file for a code the game doesn't have is refused), a player dropped from a file stays in the game with his data
(tests 3 and 4), a team whose players are all taken is left with 11 (test 54), and a team written with no players is
accepted (test 55, but what Patriotas Boyacá showed afterwards was not noted). So a deleted team is still in the game
with the squad it last had, and *Make room*'s promise ("the game keeps those players, and your players take them over")
has not been watched in the game end to end.
*Depends on it:* `docs/DATABASE_RULES.md` §7 (deleting frees codes), *Make room* (`pcRoomData`), the code book, and
whether the export should write an empty team file for a deleted team.

**Test 18a: look at test 55's team** (no file needed): open PATRIOTAS BOYACÁ (Colombian league) in the game. How many
players does it have, and whose?

**Test 18b: delete a team and reuse its IDs** (AREMA FC, BRI SUPER LEAGUE, code 200: any team that isn't fixed)
1. Take a snapshot. In the studio delete the team, then give two players without an ID two of its freed IDs (Game
   codes → Players, *Allocate free IDs*). Export *Changes only*, import the files of the two players' teams.
2. Look at: the two players at their teams (name, ratings, and the look: question 3); and AREMA FC in the game (still
   there? how many players, and are the two still listed with it?).
3. Restore the snapshot afterwards and import AREMA FC's own file again.

| The game shows | What it means for the app |
|---|---|
| 18a: 11 players, or the game's own | An empty file doesn't empty a team: the game always keeps a squad. "Delete" can never remove a team from the game; the button's text and the confirmation should say "left out of your export" rather than "deleted". |
| 18a: no players | A team can be emptied by a file; the studio could offer "empty it in the game" for a deleted team (an empty team file). |
| 18b: the two play for their new teams and AREMA FC no longer lists them | *Make room* works as promised. Record it as tested. |
| 18b: AREMA FC still lists them, or they appear twice | Freed IDs are not free in the game while the deleted team's last squad holds them: *Make room* must also write that team's file without them, or stop offering deletes. |

**Result:** 1 December 2026, PS5, the files of the 30 November run. The user's answers on the results page, in their words: a club given two new players on two IDs of another club (`b01_q18_4036_freed_ids.ted`) was accepted. ORLANDO CITY, the two new players: "Both by name". NASHVILLE SC, its two players: "Gone, squad shorter". The look at PATRIOTAS BOYACÁ (18a) was not done.

---

## 24. What does a team's country (team block +14) decide in the game?

**Why it matters.** Every team file has the team's country at byte +14 of the team block, in the game's country numbers (a
national team's file carries its own). Cups other than the 9 that can be picked take the league teams by region (the user,
23 November 2026), so the country may decide which cups a club is drawn into. The option file's fictional leagues carry
wrong countries:
- the Bundesliga (PEU) clubs: Italy, Greece, Turkey, Spain;
- the MLS (PLA) clubs: South American countries;
- the BRI Super League (PAS) clubs: various Asian countries;
- the Saudi clubs now on MLS codes: Bolivia, Brazil, Peru…

The studio doesn't write this byte yet.
*Depends on it:* whether the studio shows each team's country and writes the right one into its team file.

**Test 24a: look in the game** (no file needed)
1. Open a Bundesliga club (BORUSSIA DORTMUND, 2353) and an MLS club (CHICAGO FIRE, 2473) in Edit: which country or flag
   do they show?
2. In a cup drawn by region (for example the Libertadores in a Master League season, if MLS clubs could appear there), are
   MLS clubs drawn in?

**Test 24b: change the byte** (the studio makes the file)
CHICAGO FIRE's team file with its country set to USA, then imported. Does its flag change, and does it leave or join a
cup that is drawn by region?
The file: `D:\PES21-local-test\final-exports\game-test-24\WEPES\test24b_2473_chicago_usa.ted`. It is the option file's own
`mls_chigago.ted` (code 2473) with one byte changed: the country, from 145 (Bolivia) to 135 (USA, the number in USA's own
national-team file). Everything else, the image names included, is as installed. Import it with Import Team.
*After the test* (the user, 23 November 2026): if the byte matters, the studio shows each team's country and writes the
right one into every team file it exports.

| The game shows | What it means for the app |
|---|---|
| The flag follows the byte, and region-drawn cups follow it | The studio shows each team's country and writes the right one (the club's country) into every team file it writes. |
| The flag follows the byte, cups don't | The byte is only the shown country; still worth writing the right one. |
| Nothing changes | The country comes from elsewhere (the code); the byte is left as it is. |

**Result:** 1 December 2026, PS5, the files of the 30 November run. The user's answers on the results page, in their words: `b02_q24_2473_country.ted` (the country number changed from 145 to 135) accepted; country or flag in Edit: "Unchanged".

---

## Already answered in the game

For reference, so they are not tested again. All from the user's PS5 tests with the 2026-27 option file installed,
19 November 2026; the rule book has the details.

| Fact | Test |
|---|---|
| A team file with a code the game doesn't have is refused ("…the team to import data to does not exist…"). | Test 6, team 9101; 8 teams 9101–9108 never appeared |
| A competition is found by its slot index (104), not its code (80): a file on a template's slot overwrites that competition. | Competition 188 landed on the Premier League |
| A gap in places 1–18 of the squad makes Import Team refuse the file ("This data includes players who cannot be imported"). | 3 of 8 rewritten teams failed; all imported with gaps closed (test 5) |
| A team file listing a player the game doesn't have (a made-up edit ID) is refused with the same message. | Tests 2 and 6 |
| Each image type has its own store, measured in file size; Strip (L) holds about 70; once a store is full the rest is refused. | Image counts read from Import Images |
| A competition's title and emblem can be changed by its competition file with no trouble, so any league or cup can be given another title and emblem. | The user, reported 22 November 2026 (MLS's title and emblem changed) |
| A player the game has only in a national team's file can be added to a club on the same ID: he shows in both. | Question 1, Molumby 118411, 21 November 2026 |
| Squads of 17, 15 and 11 players (one goalkeeper) are accepted by Import Team and the team can be picked for a match. | Test run of 22 November 2026, tests 7 to 9 (Figueirense) |
| The console game has no J1 League, J2 League or Other Teams (Africa): Import Team refuses a file on one of their codes. The Thai League is in the game and takes a squad, keeping the team's name. | Tests 61 to 64, 22 November 2026 |
| Team files ticked together are read in file-name order and the last one wins. | Test 6: `test06_aaa` and `test06_zzz` for one team; the team ended as ORDER ZZZ |
| A club whose file lists a player takes him from his old club: he is never in two clubs. | Tests 1, 5 and 11 |
| A player dropped from his club's file stays in the game with his data; he is in no team. | Tests 3 and 4 (A. ZELA's record could still be opened) |
| The game draws a squad place only if the team file's squad order table (40 bytes at ASSIGN+768) lists it; a place it leaves out is an empty "---" row, whoever sits there. | Test 14, 22 November 2026: the five empty places at West Bromwich Albion followed the last five places of the file, not the players; the first photo matches the table place for place |
| Only 9 cups can be picked in the game; every other cup is built in and runs by itself when certain leagues are played. The three Other Teams pools don't show up as leagues. | The user, from the game, 23 November 2026 |
| The game has 28 team groups with allocated teams (26 usable as leagues; the AFC Champions League group and the international cup group usable as cups), 3 pools (Other Teams Europe, Latin America, Asia) and Classic Teams (2 teams); Konami League and Cup not counted. Every other cup takes the league teams, filtered by region. | The user, from the game, 23 November 2026 |
| A league in the game takes its teams by their codes, whatever league the studio files them under: AMÉRICA DE CALI (1257) and JUNIOR (2285) are in Liga BetPlay although PES Master's code list has neither. | Test 22a, 23 November 2026 |
| A player moved from one club to another shows correctly at his new club. | Tests 1 and 2, and the photo of West Bromwich Albion's squad list (22 November): the five moved players are there by name |
| Any team file can go onto any team code the game has, in every league and group, national teams included. A licensed team keeps the game's name whatever the file says; an unlicensed one takes the file's. | Tests 17 to 20, 25 to 60, 22 November 2026 (former question 12) |
| The game does not care about folders: it lists every file of the type being imported wherever it is under `WEPES`, one type of file per import. | The user, 26 November 2026 (former question 21) |
| The refusal of the 40 team files of 29 November ("the team to import data to does not exist, or editing the team is prohibited") is not caused by the crest number, the crest image name, the manager, the kits area or the tactics. It is in the players (IDs, numbers, records). No group of St. Pauli's players is refused alone, and writing a player over another player's ID is not refused. The cause itself was not found. | Tests 34, 37, 38, 39, 30 November 2026 (former questions 34 and 37 to 40) |
| A team file is refused ("This Data includes players who cannot be imported") when it lists players on the Roshn package's 8-digit IDs; without them it is accepted. | Test 36, 30 November 2026 (former question 36) |
| Three valid files with names of 37 to 40 characters did not show in the import list; every file listed had 33 or fewer. | 30 November 2026 (seen once, not tested further) |

---

## 25. Which player IDs does the game take from a team file, and can a team file bring a new player on a new ID?

*Files for this question: the test run of 30 November 2026 above. Folders named further down in this section were built on the coded package's image names and are not to be used.*

**Why it matters.** The user's photos of 24 November show "---" rows, and players missing, in teams whose team files are
complete: every place has a player record and every place is in the squad list. Man City's file has 27 players, and the game
shows 24 rows with three "---": missing are E. Anderson (140816), Nico González (2147483759), A. Khusanov (2147483758),
Max Alleyne (140542), J. Trafford (141479) and M. Bettinelli (103047). Villarreal's has 25, and the game shows 20 with three "---":
missing are Rafa Marín (2147483772), S. Mouriño (141554), Pau Cabanes (144612), W. Kambwala (1073871506), R. Veiga, Logan Costa,
D. Conde and Arnau Tenas. Feyenoord misses B. Nieuwkoop (2147483672) and M. Van Sas. Most are on an ID the option file's maker
created (bit 30 or 31 set) or on a newer game ID (about 140000 and up). The rule book says "the game never creates a player
from a team file", but other created IDs do show by name (Zechiël 2147483670, Beelen 2147483671, Watanabe 1073868685 at
Feyenoord). 946 squad places of the option file are on created IDs. If a team file can bring a new player on a new ID, the
studio can give new players codes of their own instead of needing a free ID the game already has.
*Depends on it:* the health check's *Players on IDs the option file created* (Option files → Squads that will show "---"), the
rule book's "Import Team only changes players the game has" and "Never a made-up ID", and *Allocate free IDs*.

**Files** (`D:\PES21-local-test\final-exports\game-test-25`):
- `25a Man City\173.ted` and `25a Villarreal\267.ted`: the option file's own files. A studio rewrite of these two gives the
  same squad and squad list (both are already complete), so these files stand for it.
- `25b Sparta Rotterdam\351.ted`: Sparta Rotterdam with two test players added at the end, copies of its first player:
  **TEST NEWID A** on 2147484063 (0x8000019F, bit 31) and **TEST NEWID B** on 1073879079 (0x40021827, bit 30). No file uses
  these IDs.

**Test 25a: are the missing players in the game at all?**
1. In Edit → Players, search for E. Anderson, Nico González, A. Khusanov, Rafa Marín, S. Mouriño and Pau Cabanes. Note who
   exists and in which team.
2. Import `173.ted` alone, then `267.ted` alone. Count the rows of each squad and note where "---" shows.

**Test 25b: does a team file bring a new player on a new ID?**
1. Import `351.ted` alone. Look at Sparta Rotterdam's squad: do TEST NEWID A and TEST NEWID B show by name, as "---", or is
   the file refused ("This data includes players who cannot be imported")?

| The game shows | What it means for the app |
|---|---|
| 25a: the missing players are not in Edit → Players | The game doesn't have those IDs; a team file can't bring them. The health check lists them as players with no ID the game knows, and *Allocate free IDs* gives them one. |
| 25a: they exist, at another team | The other team's file (or the game's own data) keeps them; the club whose file is read last wins. Look for that team. |
| 25a: the rows show whole after importing the file alone | The earlier "---" came from the order the files were imported in; the export notes must give an import order. |
| 25b: both test players show by name | A team file can bring a new player on a new ID. The studio can give new players new IDs of their own (above the option file's highest), and the rule book's "never creates a player" is replaced. |
| 25b: one range works, the other doesn't | Only that range can be used for new IDs; record which. |
| 25b: "---" rows, or the file is refused | New IDs don't work; created IDs only work where the game already has them. Keep *Allocate free IDs*. |

**Evidence from a downloaded league (2026-11-26; not the studio's own test).** The user imported *Roshn Saudi League*
(pes-files.ru; unpacked at `D:\PES21-local-test\downloaded-roshn`) on top of the option file and reports that **every
player showed with his name**. Read by content, its 18 team files hold 470 player records, of which **273 are on IDs the
option file has no record for**: 81 on created IDs (bit 30, 0x4000AB00 to 0x4002126B; e.g. F. AL HAMAD 1073877577 at
Al Ahli), 67 in a range the option file has none of (0x0102xxxx; e.g. A. DARISI 16948551 at Al Ahli), the rest below
0x01000000. A created ID cannot be one of the game's own players, so at least those 81 were **brought in by the team
files**. This contradicts "Import Team only changes players the game has; it never creates one", at least for IDs made
by another maker. Its squads are clean (no place without a record, every filled place in the squad list), which fits
25a's third row: the "---" rows of 24 November may come from something other than the ID.

**Still to test before the lock on new IDs is lifted** (rule book, *The lock on new IDs*; `NEW_IDS_TESTED`):
1. 25b itself, with the studio's own file: an ID no file anywhere has used (the two test players).
2. Which ranges the game takes: bit 30, bit 31, 0x0102xxxx, and a plain number above the game's highest.
3. How many: whether there is a limit on created players (the package brings 81 at once).
4. What happens to a player already on an ID a file overwrites (the package does it 114 times against the option file).
5. Whether the new player keeps the appearance and data of the record he was copied from.

**Files for the five points** (2026-11-26, `D:\PES21-local-test\final-exports\game-tests-2026-11-26\WEPES`, built by
`D:\PES21-local-test\baseline-compare\make_tests_2026_11_26.py`; run sheet `docs/GAME_TEST_RUN_2026-11-26.md`). All are Sparta
Rotterdam (351) with players added: `t25b` two new IDs (as on 24 November); `t25c` one player per range (bit 30
1073882919, bit 31 2147487903, 0x0102xxxx 16969984, plain 1004986); `t25d` ten new at once; `t25e` one player on the ID
of KARTIKA AJIE (303138) of Persita Tangerang; `t25f` two copies of E. HAALAND's record on new IDs, one with his
appearance entry kept and one with it pointed at the new ID. Restore files: `zz_restore_351_sparta.ted`,
`zz_restore_2401_persita.ted`. The limit on created players is not tested by a file: the option file (1044 created IDs)
plus the downloaded league (81) already show the game holds at least 1125.

**Result:** 1 December 2026, PS5, the files of the 30 November run. The user's answers on the results page, in their words: **25b**: the three files with players on new IDs (`b01_q25b_351_two_new.ted`, `b01_q25b_250_ranges.ted`, `b01_q25b_349_ten_new.ted`) were each "Refused": "players who cannot be imported". **25e** (`b01_q25e_4038_taken_id.ted`, a new player on an ID another club's player holds): accepted; at PEÑAROL he shows "By name"; "cant see both GUARANÍ, or E. BENÍTEZ's". **25a** (each club's file as the game has it, imported with no other team): MAN CITY "Some \"---\" rows", "3 slots with ---"; FEYENOORD "Some \"---\" rows", "1 --- slo[t]"; VILLARREAL "All by name". Which players the empty rows are was not asked. The lock on new IDs stays.

---

## 26. Can a team file change a team's emblem, licensed or not?

**Why it matters.** Team names are settled per competition: a licensed league keeps the game's names, an unlicensed one
takes the file's (tests 58 to 60; the user, 24 November 2026: if one team of a competition changes name, every other one
will). Nobody has looked at emblems: test 59 gave Brøndby a crest of its own, but only the name was noted. Game codes →
*What can change* shows the hourglass in the *Team emblems* column for every competition until this is answered.
*Depends on it:* `CR_GROUPS` (Team emblems column), the export of crests for licensed teams, Missing emblems and Live
Update → Logos & kits for licensed leagues, and test 17a.

**Test 26a: a licensed team** (BRØNDBY, 3F Superliga, or AAB, code 1818)
1. In the studio give it a crest of its own (a 256 × 256 picture clearly unlike its own). Leave everything else.
2. Export *Changes only*. Import its team file and *Import Images* → Team Emblems with *Overwrite image files of the same
   name* on.
3. Look at the crest on the team select screen and in a match.

**Test 26b: an unlicensed team** (ACF FIORENTINA, Other Teams (Europe), or any team of a league whose names change)
1. The same steps as 26a.

| The game shows | What it means for the app |
|---|---|
| Both crests change | Team emblems: ✓ for every competition with team files. |
| 26b changes, 26a keeps the game's crest | Emblems go with names: the column follows *Team names* (`crTeamNames`); crests of licensed teams are left out of the export and Missing emblems. |
| Neither changes | Team emblems: ✕ everywhere; check that the image was imported (Team Emblems count) before believing it. |

**Test run of 24 November 2026: the "not tested yet" cells of Game codes → What can change (tests 81 to 87).**
Seven files in `D:\PES21-local-test\final-exports\game-tests-what-can-change\WEPES`, each the option file's own file
for a team no earlier test touched, with only the named fields changed (checked byte by byte). Each crest test uses a
different club's crest already in the game (crest number and image name, as test 59 did), so each result is unmistakable.
Every file also renames its team with the test number in front (T81 EVERTON FC … T87 THE ICONS), so each test also
checks the team-names rule for its kind of competition, and gives the Classic Teams their first name result.
Results go on the page `docs/game-test-run-what-can-change.html`, published as "What can change: tests".
- **81** EVERTON FC (177, Premier League: a league with a competition file): crest → LIVERPOOL FC's (0x79).
- **82** AZ (242, Eredivisie: one of the game's own leagues, licensed): crest → CHELSEA FC's (0x71).
- **83** CSKA SOFIA (2382, Other Teams (Europe): a pool): crest → TOTTENHAM HOTSPUR's (0x7d).
- **84** ATLANTA UNITED (2478, MLS): crest → INTER MILAN's (0x8c).
- **85** JAPAN (52, national team: the World Cup): crest → MANCHESTER CITY's (0x7a).
- **86** THE LEGENDS (2703, Classic Teams): crest → NEWCASTLE UNITED's (0x7f), and every player renamed "T86 …"
  (shirt name T86): do the file's players reach the Classic Teams?
- **87** THE ICONS (2704, Classic Teams): 40 players → 33 (I. ZAMORANO, D. FORLÁN, D. LAW, F. INZAGHI, the second
  XABI ALONSO, L. MESSI and DENÍLSON left out, none of them in the matchday 18), places closed up as the studio does:
  can the squad size change?
**Number of teams** is question 15 and is still open (not tested).

**Result:** 1 December 2026, PS5, the files of the 30 November run. The user's answers on the results page, in their words: every file accepted. 81 (Premier League): crest "A third club's", name "Changed", "MSB crest(not sure if it is the same)". 82 (Eredivisie): crest "Its own", name "Not changed". 83 (Other Teams (Europe)): crest "A third club's", name "Changed", "crest shows BJR, not sure what team". 84 (MLS): crest "A third club's", name "Changed", "crest CUNTURIP". 85 (national team): crest "Its own", name "Not changed". No team showed the crest its file named, so the tests do not say whether a file can change a crest: the question stays open, and the next test gives a team a new image of its own.
The results recorded for these tests on 24 November 2026 were withdrawn by the user that day and are not used.

---

## 28. What can a team file change about THE ICONS and THE LEGENDS (the Classic Teams pool)?

**Why it matters.** Game codes → *What can change* marks the Classic Teams pool's team names, emblems, players and number of
players as not tested (the user's table of 23 November). The option file has a file for each, `the_icons.ted` (code 2704)
and `the_legends.ted` (code 2703), and the studio exports them under `Classic Teams/`.
*Depends on it:* the Classic Teams row of `CR_GROUPS`, and whether the studio should offer edits to those two teams.

**Test 28a** (no file needed): in Edit, can THE ICONS and THE LEGENDS be renamed, given another crest, or have players
changed?
**Test 28b** (the studio makes the file): THE LEGENDS with its name and one player changed, imported with Import Team.

| The game shows | What it means for the app |
|---|---|
| Accepted, both changes show | Classic Teams behave like an unlicensed pool: mark them ✓ and let them be edited. |
| Accepted, only the player changes | Like a licensed team: name fixed, squad editable. |
| Refused | Fixed: mark them ✕ and lock their edits. |

**Result:** 1 December 2026, PS5, the files of the 30 November run. The user's answers on the results page, in their words: 86 (THE LEGENDS: another crest, every player renamed "T86 …"): accepted; crest "Its own"; name "Changed"; players show as T86: "No". 87 (THE ICONS, 33 players in the file): accepted; "Another number": "32 PLAYERS"; name "Changed". Another club's squad on THE LEGENDS' code (`b04_q28_2703_other_squad.ted`): accepted; the Classic Teams slot shows "NACIONAL's players"; "23 players".
The results recorded for these tests on 24 November 2026 were withdrawn by the user that day and are not used.

---

## 30. Does a national team show a player added from his club's record, and a player whose record no file had?

*Files for this question: the test run of 30 November 2026 above. Folders named further down in this section were built on the coded package's image names and are not to be used.*

**Why it matters.** The option file's ITALY, GERMANY, POLAND, BELGIUM and PSIM YOGYAKARTA files list squad places whose
player has no record in the file: the game shows them as empty "---" rows. The user (25 November 2026): "the empty places
are actually players in the game but do not show on the team list. removing the line was a last resort." Health check →
*Repair the squad* now adds such a player from the record his club's file has (R. BELLANOVA from ATALANTA BC, B. HENRICHS
from RB LEIPZIG, K. PIĄTEK from SALERNITANA), club and country sharing one ID. The other direction is tested (a club's
player written from his country's record shows in both, test 1a); this direction is not. A player no team file holds
(BELGIUM 57213, Yannick Carrasco in eFootball; POLAND 123147, P. Frankowski) can only be written when *Also write players
no game file has* is on, and it is not known whether the game then shows him.
*Depends on it:* rule book section 4 "Squads the game can't show whole", `sqPlanNow`, `sqFill`, `sqRepair`
(js/app-health.js), DATABASE_RULES 6.7e.

**Test**
1. Import the five team files of `D:\PES21-local-test\final-exports\WEPES_coded_changes_2026-11-25_1458` (Import Team,
   *Apply player and squad data* on).
2. Look at ITALY, GERMANY and POLAND: is the added player in the squad list by name, with his face and data? Is any row
   "---"? Look at ATALANTA BC, RB LEIPZIG and SALERNITANA: is he still there too?
3. Look at BELGIUM and PSIM YOGYAKARTA: no "---" row, and the squad is the players listed.
4. Second step, only if 2 is yes: apply Carrasco and Frankowski from Process and Review, tick *Also write players no game
   file has*, export Changes only, import BELGIUM and POLAND, and look for the two by name.

| The game shows | What it means for the app |
|---|---|
| The added player by name in his country and his club | The repair is right; record it as tested and mark the squads' row tested. |
| The added player in his country, gone from his club | A copied record moves him: the repair must not copy; offer removal only, and say so. |
| "---" or a refused file | The record must be the file's own: withdraw the fill, keep the rebuilt list. |
| Step 4: the two show by name | A player the game has by ID needs only a record: the repair can write them without the option. |
| Step 4: "---", or the file is refused | They stay left out, and the repair says the game doesn't have them. |

**Result:** 1 December 2026, PS5, the files of the 30 November run. The user's answers on the results page, in their words: the four national-team files of batch 1 were accepted. Italy: the added player "By name"; at his club "Gone"; "his club has only 11 players". Germany: "By name"; at his club "Still there"; "the club has one --- in it." Poland: "By name"; "no idea where SALERNITANA i[s]". Belgium: "No \"---\" row". Second step (batch 4), a player whose record no file had: T30 P. FRANKOWSKI "Not at all"; T30 Y. CARRASCO "Not at all"; at AL SHABAB "Can't tell": "AL SHABAB doesnt exist". The user, 1 December: the second step is "not confirmed".

**Still to test (the user, 2 December 2026).** "We still don't know if we can change the players in those teams or if we
can use a player who plays in another team using only his ID."
1. A national team's file with one of its own players' details changed (name, shirt name, age). Does the change show, in the national team and at his club?
2. A national team's file that lists a club player by his ID with **no record** for him in the file, his club's file already in the game. Does he show by name? Is his club one short?
3. The same with his record copied into the national team's file. Compare with 2.

**Result (3 December 2026), the user's answers:** 1 (`b01_q30a_49_own_player.ted`, one of URUGUAY's own players renamed): accepted; in URUGUAY he shows as a "\"---\" row"; at his club he shows as "T30 RENAMED". 2 (`b01_q30b_47_id_only.ted`, an ID with no record): "Refused". 3 (`b01_q41c_46_nat_takes_1.ted`, the record copied in): accepted, "By name", "he's in both teams".

---

## 32. What do the other fields of a competition file do (bytes 106 to 113 and 840)?

*Files for this question: the test run of 30 November 2026 above. Folders named further down in this section were built on the coded package's image names and are not to be used.*

**Why it matters.** The rule book says a competition file differs from the game's own file for its slot only in the name
(114) and the logo (804), and the studio writes nothing else. A downloaded league that works in the game (2026-11-26,
*Roshn Saudi League*, on codes 52, 55 and 97) differs from the option file's files for the same three slots in more:

| Bytes (decrypted) | In the option file's 53 files | In the downloaded files |
|---|---|---|
| 106-107 | a different number per competition, 0 to 57 | 60, 59, 55 (new numbers) |
| 108-109 | 17 values shared by unrelated competitions (140: LaLiga, Copa del Rey, KNVB Beker, DFB-Pokal, MLS; 711: Championship, FA Cup, Community Shield, Scottish Cup; 952: UEFA Champions League only) | 952 on all three |
| 110-111 | 384 on most cups; leagues 4161, 4225, 4226, 4417; MLS 321; Champions and Europa League 256 | 321 on the league (was 4417), 384 on the cups |
| 112-113 | 224 on most | 224 on all three (the cups were 96) |

The user's idea (2026-11-26): 108-109 might tie a league to its cups, since the game plays cups in between a league's
matches. The option file does not support that: the values group competitions of different countries, and the
Premier League (0) does not share one with the FA Cup (711). Sharing the Champions League's value suggests a look or
presentation setting instead. None of this is known.
*Depends on it:* `genCompFile` and the rule "only fixed fields differ between files"; what Game codes says a competition
file can change; adding a competition to a slot whose format should change (question 13d).

**Files** (2026-11-26, `D:\PES21-local-test\final-exports\game-tests-2026-11-26\WEPES`; run sheet
`docs/GAME_TEST_RUN_2026-11-26.md`): the option file's file for code 52 (BRI SUPER LEAGUE, slot 41; its fields: 106-107 = 50,
108-109 = 140, 110-111 = 4417, 112-113 = 224, 840 = 7) with a tag in front of the name and one change each: `t32_0` the
name only (the control), `t32a` 108-109 to 952, `t32b` 110-111 to 321, `t32c` 106-107 to 61, `t32d` 840 to 1, `t32e` all
four. Restore: `zz_restore_52_competition.ced`.

**Test 32a: one field at a time.** Take the option file's file for one league slot. Make four copies, each with one change:
108-109 set to 952; 110-111 set to 321; 106-107 set to a number no file uses; 840 set to 1. Import each alone and look at:
the competition's name and logo in menus, the match presentation (entrance, boards, ball, trophy), the league's format
(number of matches, teams) and which cups play during its season in Master League.

| The game shows | What it means for the app |
|---|---|
| A change in presentation only | The field is a look setting; the studio may offer it per competition. |
| A change in format or teams | The field decides format: it answers 13d and 15, and the studio must write it with care. |
| The cups played with a league change | The user's idea holds: the field ties cups to a league. |
| Nothing changes | The field is not read on import; the rule stays as it is. |

**Result:** 3 December 2026, PS5, batches 7, 8, 9 and 12 of the 30 November run (folder `game-tests-left`). The user's answers, in their words: every file accepted. 32a (`b07_q32a_b108.ced`): no note. 32d, the version stamp (`b07_q32d_version.ced`): "no idea what was before". 32b (`b08_q32b_b110.ced`): "no idea. logo reset though." 32c (`b08_q32c_b106.ced`): "no idea. tag added, logo rest (roshn logo disappeared)". 32e (`b09_q32e_three.ced`): "no idea." The page gave no description of how each league looked before, so no field could be judged; the only thing seen is that the logo went on the second file imported for a league.

---

---

## 41. Why were two teams left with 11 players after their squads were taken (test 54)?

**Why it matters.** On 22 November one squad was written under two codes (test 54). The team read last had the players;
REGGIANA and UTRECHT each ended with 11. The user, 2 December 2026: "This was an error in the uploads. It indeed proves
that number of players can change. But we haven't figured out why this problem happened." On 1 December a club whose
player went to a national team's file was also seen with "only 11 players". If the game cuts a club to 11 whenever its
players are listed elsewhere, an export can wreck a squad without a word.
*Depends on it:* the health check's *The same player in two clubs*, the export's import order, question 2.

**Test**
1. Club A (25 players) alone. Club B's file lists 3 of A's players. Import B. Count A: 22, or 11?
2. The same with B listing 15 of A's players. Count A: 10 is under the game's 11. What does A show?
3. A national team's file lists one of A's players (his own ID). Import it. Count A.

| The game shows | What it means for the app |
|---|---|
| A loses exactly the players taken | Test 54's 11 came from that test's files (a whole squad taken). No change. |
| A drops to 11 whatever was taken | Taking any player resets the club: the export must never list a player in two club files, and the check becomes Must fix. |
| A is filled back up to 11 with other players | The game keeps every team at 11: say so where a squad is emptied. |

**Result:** 3 December 2026, PS5, the files of the 2 December run. The user's answers, in their words: `b01_q41a_4002_takes_3.ted` accepted: CINCINNATI has "23 (lost the 3)"; BOLÍVAR shows the 3 "All by name"; "bolivar has 31". `b01_q41b_4032_takes_16.ted` (neither Accepted nor Refused pressed): INDEPENDIENTE DEL VALLE, left with 8 by the file, has "11"; players new to it: "Can't tell". `b01_q41c_46_nat_takes_1.ted` accepted: A. VALERA in PERU "By name"; UNIVERSITARIO "Another number"; "he's in both teams".

---

## 42. How does a team get into a pool, and what does its country number decide?

**Why it matters.** The user, 2 December 2026: "Polls will take left out teams that are no longer linked to a league using
the country code stored in that team. We need to test how we can add teams into those pools. Teams that did not go into
Saudi Pro League ended up in other teams Asia. We need to figure out how did that happen." What can change marks a
pool's number of teams ✓. Test 24 (1 December) changed a league team's country number and nothing was seen to change.
*Depends on it:* `OTHER_POOL_KEYS`, the country a team file carries (team block +14), where the studio files a club with
no league, *Allocate a slot*.

**Test**
1. No file: in the game, list the teams of Other Teams (Asia) now. Which of them came from the Saudi package, and on
   which team codes are they?
2. A team file on a code of a league the package replaced (one of the teams that "ended up" in the pool), with its
   country number changed to a European country's. Import. Is it now in Other Teams (Europe)?
3. A team file on a pool code with the country number of a country that has a league in the game. Does it leave the pool?
4. A team file on a league code that is still linked to its league, with an Asian country number. Does it stay in its league?

| The game shows | What it means for the app |
|---|---|
| 2 moves the team to the other pool | The country number places an unlinked team: the studio sets it on purpose and shows which pool a team will land in. |
| 2 changes nothing | The pool is fixed by the code; find what unlinked those codes (compare the package's files with the option file's). |
| 4 leaves the league | The country number can also take a team out of a league: guard it in the export. |

**Result:** 3 December 2026, PS5, the files of the 2 December run. The user's answers, in their words: `b01_q42a_4031_country.ted` (a Latin America pool team given England's number) accepted; listed in "Other Teams (Latin America)"; country in Edit: "noy in edit, cant te[ll]". `b01_q42b_5189_country.ted` (a Europe pool team given a Latin American number) accepted; "cant find it anywhere". Look only: "ARSENAL FC in other, and MANCHESTER UNITED in both like before". The four Saudi clubs on AFC Champions League codes: "none of them in other, all in AFC".

---

## 43. AFC Champions League: can its title, logo and teams be changed?

**Why it matters.** It is the one cup with teams of its own besides the World Cup. What can change shows its logo, name,
which teams and number of teams as waiting. The user, 2 December 2026: title and logo "Not sure yet"; the teams: "It was
tested, but I don't remember the results."
*Depends on it:* the AFC Champions League row of `CR_GROUPS`.

**Test**
1. Its competition file with a new title and another logo (own code and slot). Accepted? Do both show?
2. No file: which teams does it list in the game, and how many?
3. A team file for another Asian club on the code of one of its teams. Does that club play in it, under which name?
4. No file: in Edit, can a team be added to it or swapped out?

| The game shows | What it means for the app |
|---|---|
| 1 shows the new title and logo | Logo ✓ and Name ✓. |
| 3 puts the other club in | Which teams ✓, by taking a code, as in a league. |
| 4 allows adding | Number of teams ✓; record the limit. |

**Result:** 3 December 2026, PS5, the files of the 2 December run. The user's answers, in their words: `b01_q43c_71205_other_club.ted` (another club's whole file on an AFC Champions League code): "Refused". Its restore file (the team's own, same code) was accepted. Look only: the group lists "32" teams; "they can swap teams. logo and name not editable in the game"; can the game export it: "no".

---

## 44. Why did the game refuse the ADNOC Pro League's team files ("doesn't exist or prohibited")?

**Why it matters.** Every team file of the studio's ADNOC Pro League export was refused on 3 December 2026, after the team
code was written in all six places. The user split the files in six rounds of PS5 tests the same day (folders
`D:\PES21-local-test\final-exports\game-tests-2026-12-03-teams` to `-teams-6`, each with a RUN SHEET).

**Result:** 3 December 2026, PS5, the user's answers. T1-T4 (the studio's files with one or all of: the code's own manager,
stadium none, kit records, the unknown team bytes): all refused. U1-U4 (the option file's own MLS file with one part changed:
name, kit pictures, the squad with option-file data, the squad with the studio's data, doubtful players left out): "all
worked". V1-V4 (one doubtful player added with the option file's record: an AFC club's edit-ID player, another edit-ID player,
two players of other leagues): "all imported". W1-W3 (the same with the studio's record): good; W4 (T4 again, on the option
file's file): rejected, and rejected again later. X1-X4 (W4 split: the 38 players alone; name and pictures with 36; each
alone): "all imported". **Y1** (W4 with only the 38 filled places in the squad order table and byte 14816 at 0): accepted.
**Y2** (X1 with all 40 places listed and byte 14816 at 1): refused.

**What it means for the app:** (corrected the same evening) the game wants each code's own layout. The AFC Champions League
files the studio rebuilt with only their filled places listed and byte 14816 at 0 were all refused, while the two copied byte
for byte (PAKHTAKOR, AL SADD) came in; their own files list all 40 places with 1. So TED.build keeps the starting file's
layout and byte 14816, and with the option file's own file for the code as the starting file that is the code's own.


## 45. Can two team files use the same stadium number?

**Why it matters:** a picture named in an empty stadium slot switches the slot off the default by setting the stadium number
(bytes 92-93) from 65535 to 0. In the option file, the 48 team files that name a stadium picture use the numbers 0 to 47, all
but one of them different, and LEICESTER already has 0. On 3 December 2026, AL AHLI SAUDI (66885) was the only file of the AFC
Champions League export that the game refused, and the only one with a stadium picture (S0000.png, number 0). The others
also had their crest number set to 0, which the option file repeats freely, so it is not the cause.

**Steps:** `D:\PES21-local-test\final-exports\game-tests-2026-12-03-stadium`. Import one at a time:
S1 = the exported file with no stadium (number 65535, no picture); S2 = the same file with stadium number 48 (unused) and
S0000.png.

| Seen | What it means for the app |
|---|---|
| S1 and S2 come in | a team file needs a stadium number that no other file uses: give each new stadium picture the next free number |
| S1 comes in, S2 refused | stadium pictures are the problem in another way (image, or number limit): look further |
| both refused | the stadium is not the cause |

**Result:** 3 December 2026, PS5: S1 and S2 both refused. The stadium is not the cause; question 46 looks further.

## 46. What in AL AHLI SAUDI's rebuilt file does the game refuse?

**Why it matters:** in the AFC Champions League export of 3 December 2026, every rebuilt club imported except AL AHLI SAUDI
(66885), also with its stadium taken out (question 45). Its file lists 36 players: 20 from the option file's squad and 16 new
ones, some of them on IDs that other teams' files use (COMO 1907, CHIANGRAI UNITED, AL HILAL).

**Steps:** `D:\PES21-local-test\final-exports\game-tests-2026-12-03-alahli`. Import one at a time (all without the stadium):
Q1 = the export with only the 20 option-file players; Q2 = those 20 and the first 8 new players (Rayan Hamed, Édouard Mendy,
Merih Demiral, Osamah Al Daghmah, Eduard Spertsyan, Ibrahima Diaby, Galeno, Feras Al Brikan); Q3 = the 20 and the other 8
(Meshal Al Mutairi, Abdullah Radif, Salem Abdullah, Saeed Baattia, Naif Masoud, Wael Al Johani, Ziyad Mallah, Francisco
Trincão); Q4 = the option file's own file with the export's name, pictures and kits and its own squad.

| Seen | What it means for the app |
|---|---|
| Q1 and Q4 in, Q2 or Q3 refused | a player in the refused group is the cause: split that group again |
| Q1 refused | the old players' records as the studio writes them, or the team part: compare with Q4 |
| Q4 refused | the team part (name, pictures, kits), not the squad |

**Result:** 3 December 2026, PS5: Q1, Q2 and Q4 imported, Q3 refused. The team part and the old players are fine; a player of
the second group is the cause. All eight of its IDs are held by no team file of the option file (two of Q2's are not either,
and Q2 came in). Next: R1-R8 in `D:\PES21-local-test\final-exports\game-tests-2026-12-03-alahli-2`, the 20 old players
and one of the eight each (R1 Meshal Al Mutairi 398925, R2 Abdullah Radif 1073877558, R3 Salem Abdullah 1073871549, R4 Saeed
Baattia 1073877577, R5 Naif Masoud 1073871525, R6 Wael Al Johani 1073864253, R7 Ziyad Mallah 391871, R8 Francisco Trincão
64906, whose own game ID in the option file is 126673). R results: 3 December 2026, PS5: R1-R7 imported, **R8 refused** (FRANCISCO TRINCÃO on 64906). 64906 is not his game ID
(126673 in the option file, at SPORTING CP and PORTUGAL): it came from the downloaded Roshn package, whose AlAhli.ted lists an
empty placeholder there (no name, every rating 40, no callname). In the option file 64906 is the callname of ABDULLAH OTAYF's
edit record (1073806730, V. Atangana Edoa in the export), so it is likely Otayf's own Konami ID. Next: T1 and T2 in
`D:\PES21-local-test\final-exports\game-tests-2026-12-03-alahli-3` (one folder). T1 = R8 without the 1073806730 player; T2 = R8
with that player's callname cleared. T1 or T2 in: a player whose callname is another listed player's ID clashes. Both
refused: the game refuses 64906 itself, and a placeholder ID from a downloaded file is no free ID. T results: 7 December 2026 (the user's answers from the results page): T1 "Refused", T2 "Refused". So it is not the callname clash: the game refuses FRANCISCO TRINCÃO on 64906 itself. A record a downloaded package lists as an empty placeholder (no name, every rating 40) is not a free ID; he has to go on his own game ID (126673) or a free one. In the code since that day: `placeholderPidSet`, `notGamePid`.

---

## 47. Detailed Settings: does the game take colours, rival teams, banners, the team sheet and the new marks from a team file?

**Why it matters:** on 7 December 2026 the studio began to write these into team files (rule book, "Detailed Settings").
Their places were read from the user's own export of DEPORTIVO ALAVÉS and checked on the 650 files of the option file,
and files written this way were checked with the export check, but none has been imported into the game yet.

**Known already (the user, 7 December 2026):** a team fixed by PES (its file leaves the main strips to the game, byte
14816 = 1) cannot change its colours or its name in the game: "they cannot change in the game. the locked teams (fixed
by PES) have some things that can change not the colors or the names, keep that for later testing." The studio offers
no colours there.

**To test (one team with its own strips, such as an MLS or LaLiga team of the option file):**
1. In Detailed Settings set team colour 1 (and so the 1st strip's base colour) to a colour far from its own, change one
   rival, one banner, the goalkeeper of the starting eleven and the captain. Export *Changes only*, import the team file.
2. Look at, in Edit → Teams: Team Colour 1 and Strip → Outfield 1st → Base Colour; Rival Clubs; Banner; Game Plan (who
   is in goal, who wears the armband).
3. A team with a "PES default" crest and manager photo: give it both, export, import with its images. Do they show?
4. A team with no 3rd strip: add a 3rd kit picture, export, import. Does Strip list an Outfield 3rd with that picture?

**Later, for a team fixed by PES:** whether the game takes rival teams and banners from a file (shown only in Detailed
Settings until then), and whether a chosen starting eleven and captain show.

| The game shows | What it means for the app |
|---|---|
| 1-2: every value as set | Record it as tested; the settings stay as built. |
| 1-2: the file refused | Take the changed parts out one at a time (as in tests T to Y) to find which; that part leaves Detailed Settings until understood. |
| 1-2: a value not as set | That setting is withdrawn (the top rule) until its place is read again from a new export of the game. |
| 3: both pictures show | The marks (byte 103 bit 7, byte 676 bit 2) are what the earlier crest tests lacked (question 26). |
| 4: no 3rd strip, or a wrong one | Adding a strip record needs more than its settings, ID and list entry: the Kits tab must not offer a kit in a place the file has no strip for. |

**Test files (built 7 December 2026, second build):** `D:\PES21-local-test\final-exports\game-tests-2026-12-07-v2`
(`WEPES` and `RUN SHEET.txt`). Results page: `docs/game-test-run-2026-12-07.html`, published as "Detailed Settings Tests".
The first build (`DO NOT USE game-tests-2026-12-07-detailed`) was on the coded package, whose image names the game does not
have, and ten of its teams' codes hold Saudi clubs since the install of 29 November. The second is on teams whose file in
that install is the option file's own (`WEPES.zip`), that no later test or export changed, and, for the clubs, whose
players no other club's file lists. Each file is that file with only the test's bytes changed, written by the studio's own
code (`TED.detPatch`; T10 to T12 by the `TED.build` wrapper with the squad kept; T13 straight, since the studio does not
offer it). No images are needed. The `zz_restore_` files are the teams' own files.

| Test | File | Changed |
|---|---|---|
| T01 | `T01_2393.ted` | ALBACETE BALOMPIÉ: team colour 1 and the Outfield 1st base colour set to pink, 63 / 0 / 63 (the file had team colour 61 / 52 / 11, strip 63 / 63 / 63) |
| T02 | `T02_2551.ted` | U. DE CONCEPCIÓN (no 3rd strip): team colour 2 set to green, 0 / 63 / 0 (the file had 0 / 26 / 44) |
| T03 | `T03_4143.ted` | HAMBURGER SV: team colour 2 and the Outfield 3rd base colour set to orange, 63 / 32 / 0 (the file had team colour 63 / 63 / 63, strip 10 / 10 / 10) |
| T04 | `T04_387.ted` | MILLWALL FC: Outfield 2nd base colour set to cyan, 0 / 63 / 63, and Goalkeeper's 1st to yellow, 63 / 63 / 0. Team colours not touched |
| T05 | `T05_4043.ted` | DELFIN: rivals set to LDU QUITO, OLIMPIA, PEÑAROL (the file had none) |
| T06 | `T06_2610.ted` | PORTSMOUTH FC: banners set to T47 ONE, T47 TWO, T47 THREE, T47 FOUR (the file had POMPEY, THE BLUE ARMY, PORTSMOUTH, ATTACK  ATTACK) |
| T07 | `T07_4044.ted` | LDU QUITO: E. VIVEROS (no. 12) put in goal in the starting eleven, in place of A. GABBARINI (no. 22), who takes his place on the bench |
| T08 | `T08_4269.ted` | CD CASTELLÓN: captain set to ADRIÁN DIÉGUEZ (no. 17), was JUANMA (no. 5); penalty taker set to MIKEL IRIBAS (no. 19), was PEDRO LEÓN (no. 14) |
| T09 | `T09_2300.ted` | EINTRACHT FRANKFURT: team colour 1 and 1st strip pink (63 / 0 / 63), team colour 2 and 3rd strip orange (63 / 32 / 0), rivals SC FREIBURG and HAMBURGER SV, one banner T47 ALL, K. SANTOS (no. 40) in goal, captain TUTA (no. 35) |
| T10 | `T10_4192.ted` | PRESTON NORTH END (no manager photo in its file): given the photo Newcastle Man Jackliee.png, which the game has as NEWCASTLE UNITED's, with the photo mark and number |
| T11 | `T11_37.ted` | SOUTH AFRICA (a national team with no crest in its file): given the crest OlimpiaLOGpesuni.png, which the game has as OLIMPIA's, with the crest mark and number |
| T12 | `T12_4000.ted` | DEPORTIVO BINACIONAL (no 3rd strip): given a 3rd strip with the picture PenarolHomePesuni.png, which the game has as PEÑAROL's 1st kit; the record takes its 1st strip's settings, the strip number of an Outfield 3rd, and a line in the team's list of strips |
| T13 | `T13_4995.ted` | CENTRAL CÓRDOBA SDE (a team fixed by PES): rivals set to RIVER PLATE, VÉLEZ SARSFIELD, ARGENTINOS JUNIORS (had none) and banners to T47 FIXED, T47 TEAM (had FERROVARIOS, LOS PIBES, SNTGO ESTERO, BARRA DEL ESTE) |
| T14 | `T14_2729.ted` | PATRONATO (a team fixed by PES): F. RIVASSEAU (no. 1) put in goal in place of M. IBÁÑEZ (no. 12); captain set to R. GARCÍA (no. 22), was M. IBÁÑEZ (no. 12) |

**Result:** 7 December 2026, the second build, every file imported and the restore files after. The user's answers from
the results page, in their words:
- T01 to T09: every file "Accepted" and every look "Yes": team colour 1 with the Outfield 1st base colour, team colour 2
  alone and with the Outfield 3rd base colour, the Outfield 2nd and Goalkeeper's 1st base colours with the team colours
  left alone, three rival teams, four banners, the goalkeeper, the captain and the penalty taker, and all of them together.
- T13 and T14, teams fixed by PES: "Accepted"; rival teams "Yes", banners "Yes", goalkeeper "Yes", captain "Yes".
- T10 (manager photo): "Accepted"; Manager's photo "No"; note: "McAvoy".
- T11 (crest): "Accepted"; Crest "No"; note: "green and yellow, yellow and green, both using design 71. No image loaded."
- T12 (new 3rd strip): "Accepted"; Strip list "Yes" (there is an Outfield 3rd); Picture "No"; note: "clear light blue same
  as strip 1. no image for any strip is loaded."
- Restore: "Done".

What it settles: the places of `TED.DET` for colours, rival teams, banners, the team sheet's goalkeeper, captain and
penalty taker are right, on teams with their own strips; a team fixed by PES takes rival teams, banners, goalkeeper and
captain from a file (the studio writes them since this day). A new strip record with its ID and list line makes the game
list an Outfield 3rd. What it leaves open: no picture named in T10 to T12 showed, and in T11 and T12 the team's other
strips showed no picture either, although those files did not touch them. All test files went in without any image file
beside them, so the marks and the new strip's picture are not judged: question 48.

---

## 48. Does a team file imported without its image files beside it show the pictures it names, when the game already has them?

**Why it matters:** *Changes only* writes a changed team file without the images the game already has (rule book,
"Exports reproduce the option file's files"), and Detailed Settings changes team files only. On 7 December 2026 the 14
files of question 47 and their restore files were imported with no image in the folder. T11 (SOUTH AFRICA) and T12
(DEPORTIVO BINACIONAL) then showed no picture on any strip ("No image loaded"; "no image for any strip is loaded"), though
their files name the same kit pictures as before, and the crest and manager photo named in T10 and T11 did not show.
Either the game drops a team's pictures when their files are not in the import, or these teams showed none before, or
the writer used for T10 to T12 (`TED.build` wrapper) broke the links. Not known which.
*Depends on it:* `ofPlan` (Changes only leaves out unchanged images), `TED.detPatch`, the marks in the `TED.build`
wrapper (app-boot.js), the Kits tab.

**Test**
1. Look only, no import: after the restore of 7 December, open HAMBURGER SV, ALBACETE BALOMPIÉ and PORTSMOUTH FC (their
   test files changed colours and banners only, by `TED.detPatch`) and SOUTH AFRICA and DEPORTIVO BINACIONAL. Do the
   crest and the strips show their pictures?
2. If a team lost its pictures: import its own team file again with its image files in the same folder. Do they come back?
3. Then T10 to T12 again, each with the image files it names in the folder.

| The game shows | What it means for the app |
|---|---|
| 1: all five teams show their pictures | The game keeps links by name; T11 and T12's notes need another cause, and T10 to T12 are run again with a look before and after. |
| 1: the detPatch teams lost their pictures too | A team file must always go out with the image files it names, in every export, Changes only included. |
| 1: only SOUTH AFRICA and BINACIONAL lost them | The `TED.build` wrapper path breaks picture links: compare its files byte by byte with a game export. |
| 3: the pictures show with their files beside them | The marks and the new strip are right, and need the images in the import. |

**Result, steps 2 and 3, 7 December 2026** (read from the results page): the restore set with pictures "Accepted";
HAMBURGER SV's crest and kits back "Yes", SOUTH AFRICA's kits back "Yes". P10 (PRESTON NORTH END, manager photo, with its
pictures): "Accepted", manager's photo "Yes", crest and kits "Yes". P11 (SOUTH AFRICA, OLIMPIA's crest): "Accepted", crest
"No", kits "Yes". P12 (DEPORTIVO BINACIONAL, new 3rd strip): "Accepted", Outfield 3rd listed "Yes", its picture "Yes", its
other strips "Yes". So: pictures come back when their files are beside the team file; the manager-photo mark and number
(byte 676 bit 2, bytes 674-675) and a new strip record with its ID and list line are right for a club; a national team's
crest did not change, as in test 85 of 1 December. The crest mark on a club (byte 103 bit 7) is not tested: P11 was the
only crest test and its team was a national one.

**Result:** Step 1, 7 December 2026: asked whether the crest and kits still show on HAMBURGER SV and SOUTH AFRICA, the
user: "No, pictures gone". HAMBURGER SV's test file was its own with five colour bytes changed (`TED.detPatch`), and its
restore file was its own, byte for byte; both went in with no image file in the folder. So a team file imported without
the image files it names leaves the team without its pictures, whoever wrote the file. Since this day *Changes only*
writes a changed team's pictures beside its file (`ofPlan`, `hold`). Steps 2 and 3 are open: the restore set with
pictures is `D:\PES21-local-test\final-exports\game-tests-2026-12-07-restore-with-pictures\WEPES` (the 14 teams' own
files, each with the image files it names from `WEPES.zip`). Step 3's files are built: `D:\PES21-local-test\final-exports\game-tests-2026-12-07-pictures\WEPES` (P10, P11, P12: the
T10 to T12 files, each in a folder with every image file it names; export check READY); the results page has a second
round for them. Not known: whether the earlier test runs (30 November, 3
December), whose files went in without images, left their teams without pictures too.

---

## 49. Does a club take a crest from its team file, when the picture is in the import?

**Why it matters:** the crest tests of 1 December (questions 7 and 26) went in without image files, which leaves a team
without its pictures (question 48), so they judged nothing; P11 of 7 December was a national team, which keeps its crest.
*Depends on it:* the crest name and mark written by the `TED.build` wrapper (app-boot.js), `ofPlan`.

**Test** (`D:\PES21-local-test\final-exports\game-tests-2026-12-07-crest\WEPES`, each file in a folder with every picture it names; export check READY):
- C1 `C1_4043.ted`, DELFIN (Other Teams (Latin America)): crest name set to `OlimpiaLOGpesuni.png`, a picture the game
  has as OLIMPIA's; crest number (71) and mark as they were. 20 bytes changed.
- C2 `C2_4044.ted`, LDU QUITO: crest name set to a new name, `T49 NEW CREST.png` (a green shield with a white cross,
  490 x 490, in the folder); crest number (74) and mark as they were. One more byte differs: a space after the stadium
  name, which the writer trims.
Restore: the two teams' folders of `game-tests-2026-12-07-restore-with-pictures`.

| The game shows | What it means for the app |
|---|---|
| Both crests as named | A club's crest follows the name in its file when the picture is imported with it. |
| C1 yes, C2 no | A new image name needs more (an image import of its own, or a free space). |
| Neither | The crest goes by its number, not its name: read the number's meaning from a game export. |

**Result:** 7 December 2026 (read from the results page): C1 "Accepted", crest OLIMPIA's "Yes", kits "Yes"; C2 "Accepted",
crest the new green shield "Yes", kits "Yes". A club's crest follows the picture name in its file, for a picture the game
has and for a new one, when the picture is in the import.

---

## 50. What does a sponsor board need besides its picture name to show on a team that had none?

**Why it matters:** the studio writes only the board's picture name (three names at 569, 602, 635). Q07D of 7 December
2026 named `Sky1.png` as board 1 of U. DE CONCEPCIÓN, a team with no boards, with the picture in the import: the game
showed "default PES images 1,2,3". Read from the option file's 679 files, not seen in the game: each board has a 4-byte
number (116, 120, 124), 0xFFFFFFFF in all 559 files without that board and a small number in 78 of the 120 that name
one (BRISTOL CITY 1, 0, 2); 42 files name a board and still carry 0xFFFFFFFF, and whether theirs show is not known.
*Depends on it:* the sponsor writer (app-images.js), the Sponsors page.

**Read from the files on 7 December 2026 (not seen in the game):** the number belongs to the picture, not to the team.
Of 216 board picture names, 215 carry one number wherever they are named (Sky4.png 0, Sky1.png 1, SKY2.PNG 2 at every
Championship club), and no number is used by two names but one (31). 107 numbers are in use, 0 to 106. 42 files name a
board with no number (INTER MIAMI, CSKA SOFIA, STURM GRAZ ...).

**Test** (`D:\PES21-local-test\final-exports\game-tests-2026-12-07-all\WEPES`, each file its team's own with board 1's name and number written, pictures beside it):
- S1 `S1_2551.ted` U. DE CONCEPCIÓN: `Sky1.png` with that picture's number, 1.
- S2 `S2_4005.ted` OLIMPIA: `Sky1.png` with the number of another picture, 0 (Sky4.png's).
- S3 `S3_4038.ted` PEÑAROL: a new picture, `T50 NEW BOARD.png` (green and white squares, 256 x 128), with a number no
  file uses, 107.
- Look only: INTER MIAMI and CSKA SOFIA, whose files name boards without a number.
Restore: `zz_restore_2551`, `_4005`, `_4038`.

| The game shows | What it means for the app |
|---|---|
| S1 Sky1 | A board needs its picture's number: the studio writes it with the name (the number each picture has in the option file). |
| S2 Sky1 too | Any number will do; S2 another Sky board: the number picks the picture, the name does not. |
| S3 the new board | A new picture takes a free number: the studio gives new boards the next one. |
| The look-only teams show their boards | A name alone works on some teams: compare them with U. DE CONCEPCIÓN. |

**Result, S1 to S3, 7 December 2026** (read from the results page): S1 "Accepted", board 1 "No" (boards 2 and 3 as
before "Yes"); S2 "Accepted", "No"; S3 "Accepted", "No". Look only: INTER MIAMI's boards "No", CSKA SOFIA's "No" (their
files name boards without a number). So a name with a number is not enough either.

**The game's own file (the user, 7 December 2026):** the user set Sky1, sky2 and Sky4 as OLIMPIA's boards in the game,
made the backdrop dark blue, and exported the team (`F:\WEPES\olimpia.ted`): "i exported Olimpia ted file after putting
sky1, sky2, sky4 files as sponsors to compare, also changes the sponsors board backdrop color to dark blue". Against
OLIMPIA's own file it differs in: the three names (`Sky1.png`, `sky2.png`, `Sky4.png`); the three numbers, 9, 10, 11
(not the option file's 1, 2, 0: the game numbers the pictures its own way); **byte 113 bits 5 and 6, both set** (0 in
532 of the option file's 559 files without boards, both set in 111 of the 120 that name one); bytes 105 to 107, the
backdrop colour, three 6-bit values from byte 105 bit 4, 63 / 63 / 63 to 3 / 11 / 27; and the numbers of the crest (53
to 93) and of the three kits, which the game wrote its own way too. No player byte differs.

**Second test** (the same folder, pictures beside each file):
- S4 `S4_2551.ted` U. DE CONCEPCIÓN: `Sky1.png`, number 1, byte 113 bits 5 and 6 set, backdrop pink 63 / 0 / 63.
- S5 `S5_4038.ted` PEÑAROL: the new picture `T50 NEW BOARD.png`, number 107, the two bits.
- S6 `S6_4044.ted` LDU QUITO: what the game wrote for OLIMPIA: the three names, numbers 9, 10, 11, the two bits, backdrop
  3 / 11 / 27.

| The game shows | What it means for the app |
|---|---|
| S4 and S5 show | A board needs its name, a number and the two bits: the studio writes all three. |
| Only S6 shows | The number must be the game's own for that picture: only pictures the game already numbered can be named. |
| None | Boards do not come in from a team file at all: the studio stops offering them and says to set them in the game. |
| The backdrop as set | The backdrop colour in Detailed Settings is right. |

**Result, S4 to S6, 7 December 2026** (read from the results page): S4 "Accepted", board 1 the Sky Bet board "Yes",
backdrop pink "Yes". S5 "Accepted", the new green and white board "Yes". S6 "Accepted", the three Sky boards "Yes",
backdrop dark blue "Yes". So a board needs its name, a number and the two bits; the number may be the option file's
for that picture (1), a new one no file uses (107) or the game's own (9, 10, 11); one picture serves several teams; and
the backdrop colour comes in from a file. The studio writes boards this way since that day (`spNumFor`, the sponsor
writer in app-images.js). Not tested: a board with the two bits and no number; the 42 option-file teams that name
boards without a number still show none, and their files go out as they are.

---

## 51. Do outfield places of the starting eleven and the free kick and corner takers show as set?

**Why it matters:** question 47 tested the goalkeeper, the captain and the penalty taker; Detailed Settings also offers
the ten outfield places and five more kick takers. *Depends on it:* `TED.detPatch`, `TED.DET` (SHEET 1524, ROLES 1564).

**Test** (`D:\PES21-local-test\final-exports\game-tests-2026-12-07-all\WEPES`, each file its team's own with only these bytes changed by `TED.detPatch`, pictures beside it; export check READY):
- X1 `X1_110.ted` VALENCIA CF: A. DANJUMA (28), a substitute, starts in place 5 (LB) instead of JESÚS VÁZQUEZ (21). Bytes 1528, 1535.
- X2 `X2_377.ted` BRIGHTON & HOVE ALBION: D. GÓMEZ (25) and A. WEBSTER (4) change places (3, CB, and 10, CMF). Bytes 1526, 1533.
- K1 `K1_103.ted` LIVERPOOL FC: long free kick J. GOMEZ (2), was V. VAN DIJK (4); short J. FRIMPONG (30), was M. SALAH
  (11); second A. ROBERTSON (26), was A. MAC ALLISTER (10). Bytes 1564 to 1566.
- K2 `K2_106.ted` NEWCASTLE UNITED: left corner S. BOTMAN (4), right corner M. THIAW (12); both were BRUNO GUIMARÃES (39). Bytes 1567, 1568.
Restore: `zz_restore_110`, `_377`, `_103`, `_106` in the same folder.

| The game shows | What it means for the app |
|---|---|
| Every value as set | Record it as tested; the settings stay as built. |
| A value not as set | That setting leaves Detailed Settings until its place is read again from a game export. |

**Result:** 7 December 2026 (read from the results page): X1 "Accepted", the substitute starts "Yes", the player he
replaced on the bench "Yes", the other ten "Yes". X2 "Accepted", both players in each other's place "Yes", the other nine
"Yes". K1 "Accepted", long, short and second free kick takers "Yes". K2 "Accepted", left and right corner takers "Yes".

---

## Still to do: five questions rewritten on 7 December 2026

The user, 7 December 2026: "still to do ... some were tested before and rules were written, but issues with the exports
prevented from having a good answers, so I kept the system safer the current way. rewrite the questions and needed tests
for them and we will continue later." Questions 52 to 56 replace the open parts of 42, 15, 25 and the test of new team
codes. Files for 52, 55 and 56: *The test run of 11 December 2026* above; 53 and 54 start with the game's own exports.

**Why the earlier runs gave no good answer, and how every file of 52 to 56 is built.** Each fault below made the game
refuse or spoil a file for a reason the test was not about:

| Fault in the earlier files | Found | The rule for these tests |
|---|---|---|
| A team file went in without the pictures it names: the team lost them, and no picture test could be judged | Question 48, 7 December | Every team file sits in a folder with every picture it names; every competition file with its logo |
| A rebuilt file did not keep the code's own layout (40 squad places listed, byte 14816) | Question 44, 3 December | A test file is the code's own file with only the test's bytes changed, written by the studio's own code |
| Players on IDs only a downloaded package has (8 digits, an empty placeholder) | Questions 36 and 46 | No test file carries such a player unless he is the thing tested |
| Two or more things changed in one file | Tests 81 to 87, question 17 | One change per file; a file with everything together only after each part passed alone |
| The page did not say how things looked before | Questions 17 and 32 | Every block gives the before-value, and a look-only step comes first where the before is not in a file |
| Picture names of the coded package, or teams whose codes hold other clubs since 29 November | The first build of question 47 | Built on teams whose file in the install of 29 November is the option file's own and that no later import changed |
| No way back | Several | A restore file for every team and competition touched, with its pictures, named `zz_restore_` |

**Where the game can show the answer itself, it is asked first.** The best results of 7 December came from the game's
own export (OLIMPIA's sponsor boards and backdrop): the user makes the change in the game's Edit, exports the team or
competition to the USB drive, and the file shows exactly what the game writes. Questions 53, 54 and 55 start that way.

---

## 52. How does a team get into a pool, so an old team stays in the game when its league is replaced?

**What the user wants.** "how to move teams to team pools (to keep old teams in the game when their league is replaced)."
When a league's slot is given to another league (the Indonesian league's codes now hold the Roshn Saudi League's clubs),
the old clubs should stay in the game as teams of a pool (Other Teams (Asia), (Europe), (Latin America)), not vanish.

**What is known.**
- A team plays where its code is (tests 17 to 57). A pool is a set of team codes like a league; the studio already gives
  a team a free code of a pool (*Change competition*, `leagueFreeCodes`), and one such move was made in the scratch
  studio on 7 December (LE MANS FC to a free code of Other Teams (Europe)). Never seen in the game.
- The country number does not move a pool team (question 42, 3 December: a Latin America pool team given England's
  number stayed; a Europe pool team given a Latin American number "cant find it anywhere", not explained).
- After the downloaded Roshn package: its four clubs that did not fit the league are on AFC Champions League codes ("none
  of them in other, all in AFC"). The user's first report was that the left-out teams "ended up in other teams Asia".
- What became of the Indonesian clubs whose codes the Saudi clubs took is not known: nobody looked.

**What the studio does now (the safe way).** It never empties or removes a club a season leaves out; it keeps it in the
project. It offers a pool's free codes, and nothing says the game shows a team there.

**Test**
1. Look only, no import. In the game, write down: the teams of each Other Teams pool and how many; whether any Indonesian
   club (BALI UNITED, PERSIB BANDUNG) is anywhere in the game; whether a pool's list has empty places.
2. P1: an old club's own file (BALI UNITED's, from the option file) written on a free code of Other Teams (Asia), with
   its pictures, **without its players** (a team-info file), imported with *Apply player and squad data* off. Is it in
   the pool, by name, with its crest and kits?
3. P2: the same with its players, *Apply player and squad data* on. Before: note how many players AL NASSR (the club on
   its old code) has. After: is the club in the pool with its squad, and did AL NASSR or any other club lose players?
4. P3: a second old club on a second free code of the same pool, to see whether a pool takes more than one.
5. P4, only if 2 to 4 pass: the same on a pool code that already has a team. Which of the two does the game keep?

| The game shows | What it means for the app |
|---|---|
| P1 in the pool with pictures | A free pool code is the way: when a league is replaced, the studio offers to move each old club to a free code of its region's pool. |
| P1 refused, or not listed | The pool's free codes are not places the game fills from a file: the studio stops offering them, and the old clubs stay in the project only. |
| P2 took players from other clubs | Old clubs move as team-info files only, or after their players are given free IDs; the export says which. |
| P3 fails where P1 passed | A pool takes a limited number: the studio counts the free places and says when none is left. |

**Result:** Partly, 11 December 2026 (console rebased on `WEPES.zip`; the look-only step, no file imported yet).
- The user's counts in Edit → Teams: Other Teams (Asia) 2, Other Teams (Europe) 32, Other Teams (Latin America) 32.
  OESTE is in Other Teams (Latin America): "Yes".
- The game's own export of OESTE (`Oeste.ted`, kept in `D:\PES21-local-test\baseline-compare\game-exports-2026-12-11`):
  code 4110 in all three places, name OESTE, short OES, 26 players, no image names, strips on the game's own numbers.
  `WEPES.zip` has no file for 4110 and none of its team files holds one of OESTE's 26 player IDs. This file is the way
  back for code 4110 after P1 and P2.
- P1 (PERSIB BANDUNG's file on 4110, no players, *Apply* off): "Refused", "prohibited".
- P2 (the same with its 29 players, *Apply* on): **refused, "prohibited"**. The results page said "Accepted", squad "?",
  PERSIB BANDUNG left with "?", note "team does not exit"; that answer is withdrawn (the user, 12 December 2026: "PERSIB
  BANDUNG file was prohibited not accepted. i marked it wrong"). Nothing was imported, so there was no squad to look at.
- So another club's file on a pool team's code is refused with and without players: the empty squad is not the reason
  (the guess written here on 11 December is dropped). 4110 is a code the game has, so a missing code is not the reason
  either. What is left: the game takes no file at all on OESTE's code (a team it keeps, as BOTAFOGO SP of the same pool
  had its emblem locked), or it refuses this file's content on it. **Still open:** import the game's own `Oeste.ted`
  back, unchanged. Accepted = the code takes files and it is the content that was refused; refused = this pool team
  takes no file. Until then the "P1 refused, or not listed" row is what the studio goes by for a pool code a team of
  the game sits on.

**The user's corrections, 12 December 2026, and what the Roshn package's files say.**
- The user: "the game takes teams without a league by country and puts them in the pool. not sure how, but when I
  install Roshn league, some Malaysian teams got into the pool. Also, two new Roshn teams got into the pool instead of
  getting into the league for unknown reason. I don't have that version now, but let's test this." On PERSIB BANDUNG's
  file refused on OESTE's code: "because these are from different continents." On the "all in AFC" correction above:
  "not sure if that's accurate."
- Read off the files, not seen in the game: `WEPES.zip` has MALAYSIA on code 2409 and INDONESIA on code 2693 (in its
  Asia national teams folder), next to the BRI SUPER LEAGUE's codes (2398 to 2408, 2689 to 2692, 2697, 2698). The Roshn
  package (`Roshn_Saudi_League_2026-11-26.zip`, 18 team files) writes AL ETTIFAQ on 2409 and AL KHALEEJ on 2693, its
  other clubs on BRI SUPER LEAGUE codes and four on AFC Champions League codes. The console counts 2 teams in Other
  Teams (Asia). If 2409 and 2693 are that pool's two codes, both things the user saw follow from the codes alone: a
  "Malaysian team" in the pool (MALAYSIA) and two Roshn clubs in the pool instead of the league. A guess until the game
  says which two teams the pool lists.
- The team block's country number (+14) is not set with any care in either package (the BRI SUPER LEAGUE's clubs carry
  nine different numbers, the Roshn clubs eight), and those clubs still showed in their league.

**Second run, built 12 December 2026** (`D:\PES21-local-test\final-exports\game-tests-2026-12-12-pools\WEPES`, console
on `WEPES.zip`). Export check: its one must-fix finding is two files for one code (2409 and 4110), which the test is made of: they are imported in separate steps.
1. Look only: which two teams does Other Teams (Asia) list? (MALAYSIA and INDONESIA expected.)
2. `a1_A1_5174_team_only.ted` (*Apply* off): PERSIB BANDUNG, an Asian club, on 5174 (AL ETTIFAQ's, Other Teams (Asia)) with no players. `a2_L1_4110_team_only.ted`
   (*Apply* off): O'HIGGINS (Campeonato AFP PlanVital, Chile), a Latin American club, on OESTE's 4110 with no players.
   Accepted or refused, and where each shows (which pool, under which name).
3. `b1_A2_5174_players.ted` and `b2_L2_4110_players.ted` (*Apply* on): the same two with their players.
4. Restore: `zz_restore_5174` (AL ETTIFAQ), `zz_restore_4110` (the game's own OESTE), `zzz_restore_2403`, `zzz_restore_2541`.

| The game shows | What it means for the app |
|---|---|
| Step 1 lists MALAYSIA and INDONESIA | A pool team is in its pool by its code; 2409 and 2693 are Other Teams (Asia)'s codes. |
| A1 or A2 accepted, shown in Other Teams (Asia) | A pool code takes a club of its continent: an old Asian club is kept by giving it one of the pool's codes (two in Asia). |
| L1 or L2 accepted, shown in Other Teams (Latin America) | The user's continent point holds: the studio offers a pool's codes only to clubs of that pool's continent. |
| L1 and L2 refused too | Not the continent: OESTE's code takes no other club (import the game's own file back to tell a locked team from locked content). |
| A team shows in a pool whose code is not that pool's | The game places it by something else (the country): the files are compared to find what. |

**Result (second run):**
- Step 1, 12 December 2026, the user: Other Teams (Asia) lists "Al Ittihad and Al Ettifaq". So the console has the Roshn
  clubs, not MALAYSIA and INDONESIA, and the guess above (2409 and 2693) is half wrong. In the Roshn package AL ETTIFAQ
  is on 2409 and AL ITTIHAD on **2407** (PSM MAKASAR's code in `WEPES.zip`); AL KHALEEJ on 2693 is not in the pool.
  Read off the files: 2407 and 2409 look like the pool's two codes. The Roshn files on them carry country numbers 152
  and 7, while their neighbours with the same numbers (AL AHLI SAUDI 152; AL FATEH and AL WEHDA 7) are not in the pool,
  so the country number does not explain it. In `WEPES.zip` both codes carry country number 240 (PSM MAKASAR and
  MALAYSIA; so do UZBEKISTAN and PAKHTAKOR). Which code each of the two is on in the game was not looked at.
- The user, the same day, asked whether the Roshn league is on the console: "No, only WEPES". So the reading just above
  is wrong too (withdrawn). What the files say instead: the game's own team list (`assets/pes21-teams.json`) has two
  teams in Other Teams (Asia), on codes **289** and **5174**; `WEPES.zip` writes AL ITTIHAD on 289 and AL ETTIFAQ on 5174
  (in its AFC Champions League folder). That is exactly what the console lists. So: **the pool is those two codes, and
  the option file put two other clubs on them, which the game shows there.** 2407, 2409 and 2693 are codes of the game's
  PAS League (20 codes): the BRI SUPER LEAGUE's 18 clubs are on 18 of them and MALAYSIA and INDONESIA on the other two.
  The Roshn package's AL ETTIFAQ (2409) and AL KHALEEJ (2693) are on those two; what the user saw of them in a pool
  cannot be looked at again without that install.
- The test folder was rebuilt for this console: the Asian side is on 5174 (`a1_A1_5174_team_only.ted`,
  `b1_A2_5174_players.ted`: PERSIB BANDUNG, without and with its 29 players), with `zz_restore_5174` (AL ETTIFAQ's own
  file and pictures) and `zzz_restore_2403` (PERSIB BANDUNG gets its players back). The Latin side is unchanged.
- Steps 2 to 4, 12 December 2026, console on `WEPES.zip`, the user's ticks on a checklist (an unticked line is "not seen"):
  - `a1_A1_5174_team_only.ted` (PERSIB BANDUNG on 5174, no players, *Apply* off): accepted; T52 PERSIB BANDUNG is in
    Other Teams (Asia) where AL ETTIFAQ was, with PERSIB BANDUNG's crest and kits; the pool still has 2 teams. "PERSIB
    BANDUNG still in the BRI SUPER LEAGUE with 29 players" was not ticked.
  - `a2_L1_4110_team_only.ted` (O'HIGGINS on OESTE's 4110, no players, *Apply* off): accepted; O'HIGGINS still in
    Campeonato AFP PlanVital, Chile with 31 players. "In Other Teams (Latin America) in OESTE's place" and "pool still
    has 32 teams" were not ticked.
  - `b1_A2_5174_players.ted` (*Apply* on): accepted; the pool team has 29 players, all by name; PERSIB BANDUNG in the BRI
    SUPER LEAGUE lost those players.
  - `b2_L2_4110_players.ted` (*Apply* on): accepted; the pool team has 31 players, all by name; O'HIGGINS in its league
    lost those players.
  - Restores: AL ETTIFAQ back with 25 players, OESTE back with 26, PERSIB BANDUNG 29 again, O'HIGGINS 31 again.
  - The user's note: "we established that you cannot move or replace a league team that is fixed by the game. you tried
    with the wrong team O'Higgins." O'HIGGINS plays in Campeonato AFP PlanVital, Chile, a league the game keeps the teams
    of; a test that moves a club takes one from a league the game does not fix.
- **What it answers.** A team is in a pool by being written on one of the pool's codes: the game showed PERSIB BANDUNG in
  Other Teams (Asia) on 5174, without and with players, and the pool kept its size (the file replaces the team on that
  code). A pool code takes a club's file of its own continent (an Asian club on an Asia pool code; a Latin American
  club's file on OESTE's code, where the Asian club's file was "prohibited" on 11 December): the user's continent point
  holds on these two. An empty squad is accepted on a pool code. A team file with players takes them from the club
  that held them, as everywhere else.
- The user, 12 December 2026, on "the pool does not grow": "the pool can grow. i already said that. i saw Asia pool go
  up to 10 teams. i think the maximum is 32." So the line above holds only for a file on a code the pool already has;
  how the pool got to 10 is not known. Asked to check the OpGeneral option file (`OpGeneral Octubre 2026.zip`, 553
  team files): it has **no** file on the pool's two codes (289 Beijing OB, 5174 Tianjin B), so by its files Other Teams
  (Asia) would show the game's own two. It fills all 32 AFC Champions League codes, all 16 Thai League and all 16
  Chinese Super League codes, none of the J1 or J2 codes, and 6 of the 20 PAS League codes, with teams that are not
  Asian (INTER MIAMI FC, CANADÁ, RD CONGO, HAITÍ, CURAZAO, CABO VERDE); the other 14 PAS League codes have no file.
  Which install showed 10 teams, and which teams they were, is what would explain it.
- **How the pool grows is answered in question 64** (12 December 2026): making the league smaller in the game moves its codes into the pool, two per step. The guess below is kept as it was written.
- Asked which teams made up the 10: "i don't remember, but a mix between Malaysian teams and roshn." One count from the
  files that gives 10 (a guess, not seen): the Roshn package over `WEPES.zip` writes 14 of the PAS League's 20 codes. The
  pool's own two (AL ITTIHAD, AL ETTIFAQ of `WEPES.zip`), the six BRI SUPER LEAGUE clubs it does not overwrite (AREMA FC
  200, BHAYANGKARA LAMPUNG FC 2398, BALI UNITED 2399, ADHYAKSA F.C. BANTEN 2400, PERSITA TANGERANG 2401, MADURA UNITED
  2689) and its two clubs on the codes `WEPES.zip` gives MALAYSIA and INDONESIA (AL ETTIFAQ 2409, AL KHALEEJ 2693) make
  10, and fit "two new Roshn teams got into the pool instead of the league". No byte of the team files sets those codes
  apart (compared 12 December), so if this is what happened the game decides it from something else. Reproducing it
  needs the Roshn package imported over `WEPES.zip` again.
- Asked "does the competition file hold the country code?" (12 December 2026): no field of it reads as one. Read from
  the 53 competition files of `WEPES.zip`: the two-byte value at byte 108 is not a country (Premier League 0, LaLiga,
  MLS and BRI SUPER LEAGUE all 140, the English cups 711, Bundesliga and the Dutch super cup both 701), nor is the one
  at byte 106 (Premier League, LaLiga and Africa Cup of Nations all 48). The four-byte values at bytes 84 and 88 are 0
  in every file but MLS (166 and 167; 166 is NEW ZEALAND's country number in the team files, 167 is no national
  team's): what they are is not known. The Roshn package's league file differs from the BRI SUPER LEAGUE file it
  replaces in bytes 106, 108, 109 and 111 and the names only. A reading of the files, not a game result.
- **Still open.** What OESTE's place showed with the O'HIGGINS file (the name line was not ticked); the Latin side run
  again with a club of a league the game does not fix; whether a file of another continent is refused on every pool
  code or only on OESTE's; Other Teams (Europe); and what the game goes by when it refuses: the two files of this run
  carried the country number of their own club (PERSIB BANDUNG 38, O'HIGGINS 147), so "the club's continent" and "the
  country number in the file" cannot be told apart yet. A file of an Asian club on OESTE's code with a Latin American
  country number would tell. The studio checks the club's continent since 12 December 2026 (`poolContWhy`).

---

## 53. Can a league have fewer or more teams than the game gives it?

**What the user wants.** "how to reduce or increase number of teams in a league."

**What is known.**
- A league is the set of team codes the game gives it; no team or competition file carries a list of teams (question 14).
- The user's counts in the game, 3 December: Premier League 20, LaLiga EA SPORTS 20, Bundesliga 20, Sky Bet Championship
  24, LaLiga Hypermotion 22, Roshn Saudi League 14, ADNOC Pro League 14. The Roshn package holds 18 clubs and the league
  shows 14: the size followed the slot, not the package.
- The user's table: number of teams ✕ for the game's own leagues, the World Cup and Classic Teams; ✓ for pools (question
  52); the AFC Champions League has 32. **Open: leagues with a competition file.**
- A team's own file on its own code cannot add it to a league (the 31-team files of 24 and 30 November). The game's Edit
  had no add or swap option (the user, 24 November). Bytes 106 to 111 of a competition file changed nothing seen in Edit,
  the number of teams included (question 32, 7 December).

**What the studio does now.** A project may file any number of teams under a competition, but only a team holding a code
of that league is in it in the game; the Summary lists the moves that cannot be made.

**Test**
1. Look only. Edit → Competitions (or Competition Structure): for one league with a competition file, is there any
   option that changes which teams are in it or how many? Write down every option on that screen.
2. **The game's own files.** Export from the game, to the USB drive, the competition files of two leagues of different
   size (Sky Bet Championship, 24, and the Roshn Saudi League, 14), and one team of each. Nothing is imported: the two
   competition files are compared byte by byte for a size or a list of teams.
3. If step 1 found an option: use it once (move one team), export the same competition and both teams again, and send
   the files. The difference is the place to write.
4. N1, only if 2 or 3 found a place: the smaller league's file with that place set as the larger one's, with its logo.
   Count the league's teams before and after, and start a League mode: how many fixtures per round?
5. N2: the reverse, a league made one team smaller.

| The game shows | What it means for the app |
|---|---|
| Step 1: no option, step 2: no size or list in the files | Number of teams is ✕ for these leagues too: a new club takes the code of a team that leaves, and the studio says so when a league is over its size. |
| A place is found and N1 or N2 changes the count | The studio writes it: a league's size is set on the competition's page, within what the test showed. |
| The count changes but League mode breaks | Offered only within the sizes seen working; the page says which. |

**Result:** Partly, 11 December 2026 (steps 1 and 2; nothing imported).
- Step 1, the user: an option exists ("Yes"). "i can only swap teams between leagues within the same continent. no empty
  slots visible. this option does not increase or reduce league or pool size." This replaces the note of 24 November
  that Edit had no swap option. Where the game keeps a swap is not known: step 3 (swap one team, export again) is open.
- Step 2, the game's own exports (`EngLg1.ced` Premier League, 20 teams; `EngLg2.ced` Sky Bet Championship, 24; both 852
  bytes, read from the files, not seen in the game): the two differ only in the code (80), the slot (104), byte 106 (8
  and 9), bytes 108 to 109 (0 and 711), the title and the logo's name. **No size and no list of teams.** Against the
  option file's own files the game changed byte 106 only (48 → 8, 11 → 9: it reads as the number the game gave the
  logo) and, in the Championship's, byte 840 (1 → 7).
- The two teams: `QunPrk.ted` (QUEENS PARK RANGERS, 1327) is the option file's file with 7 bytes changed, all picture
  numbers the game gave (crest number at 88, 13 → 107; the first three kit records' strip numbers, 40 to 42 → 322 to
  324); same 27 players, same order table. `ManU.ted` (MANCHESTER UNITED, 100, a team `WEPES.zip` has no file for):
  11 players left, no image names.
- So far the first row of the table: no size or list in the files, and the one option found does not change a size. N1
  and N2 have no place to write and are not built.

---

## 54. Can a team file bring a new player on a new player ID?

**What the user wants.** "can we create new player IDs." Today a new player can only take the ID of a player who left
(a free ID), so a project can never hold more players than the option file's files do.

**What is known.**
- THE LOCK (rule book, 25 November): the studio never writes a player on an ID no game file holds.
- 1 December: three files with players on new IDs were each refused, "players who cannot be imported" (two new, one per
  ID range, ten new). Those files were the option file's own with players added; whether anything else in them was at
  fault was not ruled out.
- 26 November: a downloaded league brought 81 players on created IDs and all showed by name, so created IDs can come in
  from a file. That was another maker's file.
- Refused since: 8-digit IDs only a package holds (question 36); an empty placeholder's ID (question 46).
- A new player on an ID another club's player holds was accepted and showed by name; that club lost its player (25e, 41).

**What the studio does now.** The lock: no new ID is offered or written; *Allocate free IDs* and *Make room* are the only
ways.

**Test**
1. **The game's own file.** In the game, Edit → Players: create one new player (any name, write it down) and register
   him in one team (U. DE CONCEPCIÓN). Export that team to the USB drive and send the file. Nothing is imported. It
   shows the ID the game gives a created player and every byte of his record.
2. Create a second player in another team and export it: do the two IDs follow each other?
3. G1: U. DE CONCEPCIÓN's own file with **one** more player, written the way the game wrote its own in step 1, on the
   next ID after the game's. Before: the squad's size. After: is he there by name, with his position and ratings?
4. G2: the same player record on an ID of a range the game did not use in step 1 (one file per range, as on 1 December).
5. G3, only if G1 passed: five new players at once in one team; then G4, one new player each in two teams, imported
   together.
6. After each: open two other clubs and check no player went missing.

| The game shows | What it means for the app |
|---|---|
| G1 by name | New IDs work when written as the game writes them: the lock opens for that range, and the studio gives new players the next ID, never one in use. |
| G1 refused, though built from the game's own record | A team file cannot bring a new ID: the lock stays for good, and only free IDs are used. |
| G2 refused, G1 not | Only the game's own range works: the studio uses that range alone. |
| G3 or G4 fails | New players go in one team, or a few, at a time: the export splits them and says so. |

**Result:** Partly, 11 December 2026 (step 1; nothing exported). The user: "i created a player, it was added to
\"created players\" list. but there is no way to add him to a team in the game. So many players in this list, non is
assigned to a team." Export: "Could not". So the game gives no file of a created player in a team, and G1 to G4 have no
record written by the game to copy. The lock on new IDs stays.

---

## 55. Can a team file bring a new team on a new team ID?

**What the user wants.** "can we create new team IDs." Today a new club must take the code of a team the game has.

**What is known.**
- A file on a code the user's game does not have is refused, "doesn't exist": 2496 and 2497 (NEW YORK RED BULLS and TORONTO
  in the option file) on 3 December; the J1, J2 and Other Teams (Africa) codes in tests 62 to 64.
- The one rule of 7 December: a team with no confirmed game ID is not in the game, and an unconfirmed ID is taken off.
- Whether the game has any way of its own to add a team was never looked for.

**What the studio does now.** Never a made-up ID: a new club takes a free code of its league or pool, or stays in the
project without one.

**Test**
1. Look only. In Edit → Teams and Edit → Competitions: is there any option to create a team, or to copy one? In
   Import/Export → Import Team: when a file is for a team the game does not have, what exactly does the message say?
2. T1: a team file that is U. DE CONCEPCIÓN's own, with its pictures, written on **one** code no team of the game has
   (the number after the highest code of Other Teams (Latin America)), without players, *Apply player and squad data*
   off. Accepted? Is there one more team in the pool?
3. T2: the same on a code inside the game's range that no team holds (a gap in the game's list).
4. T3, only if T1 or T2 passed: with its players.

| The game shows | What it means for the app |
|---|---|
| T1 and T2 refused, and step 1 finds no option | New team IDs do not exist: the rule stays, and the studio never offers one. |
| T2 accepted, T1 refused | The game has places it does not list: those codes join the game's list as free codes of their league or pool. |
| T1 accepted | The game adds teams from files: the studio offers a new code when a league or pool is full, within what the test showed. |

**Result:** 11 December 2026. Any option to create a team, or to copy one: "No" (the user). T1 (5661) and T2 (4039),
without players, *Apply* off: "Refused", "prohibited". T3 on both codes with the 23 players, *Apply* on: "Refused". The
first row: new team IDs do not exist. The message on this console is "prohibited", not the "doesn't exist" of 3 December.

---

## 56. What happens to a player whose ID is replaced with his eFootball ID?

**What the user wants.** "what happens to players when their IDs is replaced with efootball new IDs (i recently deleted
this row from updated data)." A Live update finds a player in eFootball under eFootball's own number; the question is
whether that number may ever become his ID in a PES 2021 team file.

**What is known.**
- eFootball's numbers are not PES 2021's. Some are the same man, some another man (Callum Styles' eFootball number is
  M. BROWNE's ID in the option file), some an ID the game does not have.
- An 8-digit ID the game does not have is refused with the whole file (question 36).
- A player written on an ID another club's player holds is accepted and shows by name, and that club loses its player
  (25e, question 41). Whether he keeps the other man's face, boots or ratings was not looked at.
- The studio no longer changes a player's ID from a Live update: eFootball's number is kept apart (`efPid`), only to
  find him there again.

**What the studio does now.** Nothing: a player's game ID never changes by an update.

**Test** (one team, one player per file, each with the before-values on the page: his name, face, position and overall
rating in the game, and the same for the other man where there is one)
1. E1, the control: a player whose eFootball number equals his own PES 2021 ID. The file is his team's own. Nothing
   should change.
2. E2: a player moved to his eFootball number, where the game holds **another man** on that number. In his team: who
   shows, with whose face and ratings? In the other man's team: is he still there?
3. E3: a player moved to his eFootball number, where **no file of the game holds it** and it is under 8 digits. Accepted?
   Does he show, with which face?
4. E4: the same with an 8-digit number (refused in question 36; run once more on a file with nothing else changed).

| The game shows | What it means for the app |
|---|---|
| E2 shows the right name with the other man's face, or takes the other man from his club | An eFootball number must never be written as an ID: the rule stays as it is, for good. |
| E3 accepted and he shows as himself | Such a number works as a new ID: it joins question 54's answer, and the studio may use it for a player who has no ID. |
| E3 and E4 refused | eFootball's numbers are only for looking a player up; nothing else changes. |

**Result:** 11 December 2026 (console on `WEPES.zip` alone; *Apply player and squad data* on).
- E1 (HUACHIPATO, unchanged): accepted, squad as before ("Yes").
- E2 (U. DE CONCEPCIÓN, M. GONZÁLEZ moved to 117068): accepted. No. 10 is "A CMF, as before"; his face and ratings:
  "Can't tell". O'HIGGINS's no. 27 M. GONZÁLEZ: "Gone (30)". The number took the other man from his club: the first row.
  An eFootball number is never written as an ID, for good.
- E3 (DEPORTES LA SERENA, F. DIAZ moved to 175377, held by no option-file team): accepted, F. DIAZ no. 32 shows "By
  name". One player, one number; his face was not asked. Whether the game's own database holds 175377 is not known, so
  this does not open the lock on new IDs (question 54).
- E4 was not built.

---

## 57. Do a strip's font colours (name, squad number, chest number, shorts number) show in the game as the Kits tab sets them?

**Why it matters:** the user, 9 December 2026: "the number color is important, we must have known where its located in
the .ted file. don't remove it, find it and link it". The Kits tab writes four font colours into a strip's record.
*Depends on it:* rule book "A kit card shows the colours the game lets you set on a strip"; `TED.stripNameCol`,
`TED.stripNum`, `TED.stripChest`, `TED.stripSNum`, `TED.detWrite` (app-team-files.js), `kgSet`, `kgHTML`
(app-team-detail.js), `team.det.names`, `.nums`, `.chests`, `.snums`.

**Known already, from the user's film of the game's Edit menu** (DEPORTIVO ALAVÉS, 7 December 2026, `D:\PES21-local-test\export
results\WhatsApp Video 2026-12-07 at 5.12.38 PM.mp4`; the user, 10 December: "i showed you a full video of team editing
pages in the game for that reason"). Strip, Outfield Player's 1st lists Base Colour, Shirt, Shorts, Socks, Captain's
Armband, Markings, Paste Image.
- Shirt: Base Design (2 on this strip) and Design 1 to 4 (71 on Design 1).
- Shorts, Socks, Captain's Armband: "You cannot edit while pasting images." The user, 10 December 2026: "you can edit
  shorts and socks and shoes regardless if it shows or not. similar to the shirt"; the Kits tab offers shorts and socks,
  at byte 32 bit 6 and byte 41 bit 4 of the record (read off the option file only: LIVERPOOL's 1st red shorts 53/11/15,
  BORUSSIA DORTMUND's 1st black shorts and yellow socks 54/43/6).
- Markings: Name Print (Display On, Position +36, Zoom -4, Font Type 2, Arch Type 2, Font Colour white), Squad Number
  (Position +15, Zoom +7, Font Type 2, Font Colour white), Chest Number (Display On, Vertical Position +20, Horizontal
  Position +14, Zoom -2, Font Colour gold), Shorts Number (Display Left, Right or Off, Vertical Position +12, Horizontal
  Position +16, Zoom +2, Font Colour white), and Emblem, greyed out.
- The option file's file for the team holds, in its 1st strip record: 63/63/63 at byte 57 bit 4, 63/63/63 at byte 62
  bit 2, 47/37/19 (gold) at byte 67, 63/63/63 at byte 72. Four blocks of five bytes in the menu's order, and the only
  gold one is the chest number's. Across the 793 strip records the name and squad number colours are the same in 768.

**Still to test** (the file is built: `b5_K57_178_colours.ted`, FULHAM FC, the run of 11 December 2026; the steps as first written:)
1. On Teams, the team, Kits, set the Outfield 1st *Name print* to pink (63 / 0 / 63), *Squad number* to yellow (63 / 63 /
   0), *Chest number* to green (0 / 63 / 0), *Shorts number* to cyan (0 / 63 / 63), *Shorts* to orange (63 / 32 / 0)
   and *Socks* to red (63 / 0 / 0). Export *Changes only*, *Save on
   this computer*: one team file and the pictures it names. Run the export check on it. Import it, and look at Edit,
   Strip (Shorts, Socks, Markings) and at the player: each part in its colour.
2. Restore: the team's file from before the test, with its pictures.

| The game shows | What it means for the app |
|---|---|
| Accepted, each part in the colour set for it | Record it as tested; the controls stay as built. |
| Accepted, a part in another part's colour | Those two places are swapped in `TED.strip…`; nothing else changes. |
| Accepted, a part unchanged | That control leaves the Kits tab until its place is read from a game export with the colour set in Edit mode. |
| Refused | The four controls leave the Kits tab, and the message is written here. |

**Result:** 11 December 2026 (FULHAM FC, `b5_K57_178_colours.ted`): accepted. Name print, squad number, chest number,
shorts number, shorts and socks all answered "Yes". The user: "the colors work, but shorts chest number is off. and
shirt, short, and socks colors stored but not changed due to image being pasted." So the four font colours are where the
Kits tab writes them; the shorts and socks colours are stored and do not show while the strip has a pasted image. The
user, 12 December 2026: "the number on the chest was "off" means hidden. i need to add this to the editor so that i can
turn it on or off when i need based on the kit image." The test file differs from the option file's FULHAM FC file in the
six colour fields only (17 bytes, all inside bytes 33 to 74 of the 1st strip's record), so the test did not hide the
number: the option file's strip has it off. Where the switch is kept is question 59.

## 58. Which way does the game lay a kit sheet's collar piece round the neck?

**Why it matters:** the kit designer's 3D player shows the collar from the sheet's collar piece (the strip under the front,
x 676 to 1372, y 1891 to 1958), laid once round the neck (the user, 10 December 2026: "make the collar read its piece
from the image and apply properly around the neck"). Two things about it are read off the sheets, not seen in the game:
the piece's **bottom row is at the neck** and its top row where the collar meets the shirt (REAL MADRID CF's piece is
narrower at the bottom, as a collar is at the neck), and its **middle is at the front**, its two ends meeting at the back
of the neck. *Depends on it:* rule book "The collar on the player is that piece"; `kpCollar`, `kpCollarPiece`
(app-pages.js). Only the preview depends on it: nothing in a team file or an export does.

**Test** (one team, one kit; snapshot first)
1. In the kit designer open a kit with a picture, and on its collar piece paint the top third green, the bottom third
   pink, and a yellow block across the middle fifth of its length. Save it and export *Changes only*: the kit's picture.
2. Import it and look at the player's collar in Edit, Strip, from the front and from the back.
3. Restore the kit's picture.

| The game shows | What it means for the app |
|---|---|
| Pink at the neck, green at the shirt, yellow at the front | As built; record it as tested. |
| Green at the neck | Turn the piece over in `kpCollar` (its top row at the edge of the opening). |
| Yellow at the back of the neck | Start the piece at the middle of the front in `kpCollar`. |
| Something else (the piece repeated, or only part of it used) | Written here, and `kpCollar` follows it. |

**Result:** 11 December 2026 (CRYSTAL PALACE, `T58 COLLAR.png`): accepted, the shirt as before. Against the neck:
"Pink" (the piece's bottom row is at the neck, as built). The yellow block: "Back". The piece's middle is at the back of
the neck and its ends meet at the front; `kpCollar` was changed the same day. Left to right or right to left is not tested.

## 59. Where does a strip keep the display of its markings: name print on or off, chest number on or off, shorts number left, right or off?

**Why it matters:** the user, 12 December 2026: "the number on the chest was "off" means hidden. i need to add this to
the editor so that i can turn it on or off when i need based on the kit image", and "not only chest number, short number
can be left or right or off, and back name can be off." A kit picture that has no room for a chest number, or carries
its own, needs the game's number hidden; the Kits tab can set the markings' colours (57) but not whether they show.
The game's Edit, Strip, Markings has the three switches (the film of DEPORTIVO ALAVÉS, 7 December 2026: Name Print
Display On, Chest Number Display On, Shorts Number Display Left, Right or Off). *Depends on it:* rule book "A kit card
shows the colours the game lets you set on a strip"; `TED.strips`, `TED.detWrite` (app-team-files.js), `kgHTML`, `kgSet`
(app-team-detail.js).

**What reading the option file gave (12 December 2026): nothing to build on.** Two strips are known: DEPORTIVO ALAVÉS 1st
(chest number on, from the film) and FULHAM FC 1st (hidden, the user's report). Their records differ in many bits, and
bytes 60 to 61, 65 to 66 and 70 to 71 before the colours are zero in all 834 strips, so the switches are not beside the
colours; bytes 48 to 57 are three more colours. Byte 87 bit 1 is on for ALAVÉS and off for FULHAM FC, but it is on for
every national team's 1st strip and off for every 2nd and goalkeeper's strip, which is not how chest numbers are worn.
No place is named, and no control is offered on a guess.

**Test** (one team, FULHAM FC, Outfield 1st strip; nothing is imported, the game writes the files)
1. Export FULHAM FC's team file from the game as it is (Edit, Data Management, Export). Name it A.
2. In Edit, Strip, Outfield Player's 1st, Markings: change **only** Chest Number, Display to On. Export again: B.
3. Change only Shorts Number, Display to the next value (note which: Left, Right or Off). Export: C. Change it once
   more to the third value. Export: D.
4. Change only Name Print, Display to Off. Export: E.
5. Write down what each of the three was before step 2, and put the strip back as it was (or import FULHAM FC's file
   from `WEPES.zip` with its pictures).
Files are compared game export to game export (A with B, B with C, C with D, D with E), never with the option file: the
game changes other bytes when it writes a team (`QunPrk.ted`, 53).

| The files show | What it means for the app |
|---|---|
| One place changes per switch, the same in every step | The Kits tab gets *Name print: shown / hidden*, *Chest number: shown / hidden*, *Shorts number: left / right / hidden* under each kit, written by `TED.detWrite`; then one import of a file with them changed confirms it. |
| A switch changes more than one place | All of them are written together; the same control. |
| Nothing changes between two exports | The switch is not in the team file: the control is not offered, and the Kits tab says the game's Edit sets it. |

**Result:** 12 December 2026. The user exported FULHAM FC five times (`FulhamA.ted` to `FulhamE.ted`, kept in
`D:\PES21-local-test\baseline-compare\game-exports-2026-12-12`), one switch of the Outfield 1st strip changed between each.
Each pair differs in exactly one byte of the whole file, in the 1st strip's record (132 bytes from 1668):
- A to B (Chest Number on): byte 39, 01001111 to 11001111. **Chest number: bit 7, 1 shown, 0 off.**
- D to E (Name Print off): byte 39, 11001111 to 10001111. **Name print: bit 6, 1 shown, 0 off.**
- B to C and C to D (Shorts Number, twice): byte 88, 00110100 to 01010100 to 00010100. **Shorts number: bits 5 and 6**, value 1
  at the start, then 2, then 0.
- The user, the same day, asked what the game showed for export C: "Right". So **0 is Off, 1 is Left, 2 is Right**
  (the starting value was Left, the third Off). The user: "right means the player's right thigh", so left and right
  are the player's own, not the viewer's.
- A differs from the option file's FULHAM FC file in 8 bytes only (the crest number and the three strip numbers the game
  gives on import, as in `QunPrk.ted`), none of them these.
- Across the option file's 834 strips: name print shown on 825, chest number shown on 156, shorts number 1 on 627, 2 on
  203, off on 4. DEPORTIVO ALAVÉS's 1st strip has the chest number off in the option file, so the "Display On" read off the
  film of 7 December was another setting's or another file's; byte 87 bit 1, the guess above, is not it.
- The Kits tab got the three controls the same day (`TED.MARK`, `TED.stripMarks`, `TED.detWrite`, `kgmHTML`, `CH.kgMark`,
  `team.det.marks`). In the local studio, the four changes written onto export A's bytes give exactly the bytes of B, C, D
  and E. A file written by the studio with a switch changed has **not been imported yet**: do it with the next round.

## 60. Does a strip with no picture show the game's own kit in the colours the studio writes, and where are the shirt's designs?

**Why it matters.** Since 12 December 2026 a kit with no picture is no longer drawn as an image: the team file names no
picture for it and the strip's base colour, shorts, socks and font colours are written (the user: "instead of generating a
kit image, make the app generate a kit using the game variables"). Believed, not seen: that a strip with an empty picture
name shows the game's kit in those colours (test 47, T12, showed a new 3rd strip with no picture as a plain shirt in the
1st strip's colour), and that shorts and socks show once no image is pasted (57: "stored but not changed due to image being
pasted"). Not known at all: where the record holds Base Design (the collar) and Design 1 to 4 with their colours (33), so
the studio cannot write a pattern yet and the starting file's stay.
*Depends on it:* rule book "A kit with no picture is the game's own kit"; `TED.kitSeed`, `TED.build`, `ofPlan`.

**Test**
1. Part one (a file from the studio): a team of a fictional league with its own strips, its 1st kit's picture removed and
   shirt, shorts, socks and number colours set to four clearly different colours; export it (*Changes only*, *Save on
   this computer*), with a restore file. Import it and look at Edit, Strip, Outfield Player's 1st.
2. Part two (exports from the game, as for 59): on a team whose 1st strip has no pasted image, export the team five
   times: as it is; Base Design changed to another number; Design 1 changed to another pattern; Design 1's colour
   changed; Design 1 set to none. Write down each value set. The studio compares the files pair by pair.

3. Part three (a 3rd strip made by the studio): a team with its own strips and no 3rd strip gets a 3rd kit with no
   picture; the export copies the 1st strip's record into the fourth place with strip ID 2, in the 3rd kit's colours,
   markings in a colour that stands out. Look at Edit, Strip: is there an Outfield Player's 3rd, in that colour, with
   the 1st kit's design and readable markings? (Test 47, T12, took a new 3rd strip that came with a picture name.)

| The game shows | What it means for the app |
|---|---|
| Part one: the kit in the four colours, no picture | The rule stands. |
| Part one: the shirt right, shorts or socks not | Their offsets (read off the option file only) are wrong: found from an export, as in part two. |
| Part one: the old picture, or a refused file | The picture name is not all that pastes an image: the kit header before it is cleared too (`clearImgs` 'kit:n'). |
| Part two: one field changes per export | Those are the offsets: the Kits tab gets Base Design and Design 1 to 4, and a kit's pattern is written from them. |

**Result:**

## 61. The full export of 12 December 2026 on the console: the two refused files and the user's notes

**Why it matters.** It is the first full export the studio wrote that was imported whole (`WEPES_full_2026-12-12_0218`,
kept in `D:\PES21-local-test\exports\`: 649 team files, 53 competition files; the console was on `WEPES.zip`). Every
note is something the studio must explain before the next full export.

**The user's report** (their note to themselves, 12 December 2026, "PES 21DM notes (Dec 12, updated)", in their words):
1. "Saudi competitions: the emblems did not load."
2. "File 1232: it says the file has fewer than the minimum number of players."
3. "File 128 (FC Barcelona): it was prohibited."
4. "Premier League and Sky Bet Championship: they lost their emblems."
5. "La Liga, La Liga EA Sports and La Liga Hypermotion: they lost their emblems."
6. "Roshn Saudi League: it lost its emblem."
7. "Al Hilal: it only shows in the AFC Champions League, and it has a player with no name."
8. "Chiang Rai United: many players show dashes instead of names."
9. "Roshn Saudi League: no teams were imported, so the league is empty."
10. "All competitions that were added to the game have lost their emblems."
11. "Roshn Saudi League teams' emblems (crests) show up in the MLS league, with no team names and no players."
12. Added in the chat the same day: "most of the teams of those who were previously imported to the system now restored
    the default crest."

**Read off the files (12 December 2026; none of this is a game result).**
- *File 128.* The studio's FC BARCELONA held code 2357 (the option file's own file, `spa1_barcelona.ted`) until
  02:13 that night, when Game codes gave it code 128 and moved it to Other Teams (Europe) ("Game codes: code 128 to FC
  BARCELONA"). The exported file names 128 in every place a team file names its code, and its 26 players are the
  option file's. Code 128 is the game's own Bayer Leverkusen. `WEPES.zip` has no file on 128, nor on 127 (FC Bayern
  München), 100, 101, 108 and eleven more codes of clubs the game holds a licence for, and carries those clubs on other
  codes (BAYER 04 LEVERKUSEN on 2068, BAYERN MUNICH on 4938). The studio offered 128 because `nameFixed(128)` is 0: it
  judges a fixed code by the option file's file for it, and there is none. Why the game refused is not known: tests 58
  to 60 had licensed teams accept files.
- *File 1232.* The exported file is the option file's own, byte for byte (`oeu_sdonetsk.ted`): 22 players, 13 of them
  on created-player IDs (2147483713 to 2147483725), 9 on the game's IDs. No other file of the export holds one of the
  13. Not an answer: YOUNG BOYS (8 created, 14 others), ANTWERP (5 and 14) and SPORTING BRAGA (3 and 15) are the only
  other teams with such IDs, STADE DE REIMS has 15 players in all, and CHIANGRAI UNITED (35 players, none on a game ID)
  was accepted with dashes (note 8).
- *Two files for one code, same export.* LE MANS FC (code 127 in the studio) and JOBAZAVAR (4110) went out in folders
  and under file names of those codes, with their old codes 4240 and 4040 written inside, beside FC SHERIFF's 4240 and
  CHARLOTTE's 4040. The game read two files for each of those codes. Both had been given their code by the health
  check's *One team code, two different teams* at 00:52. Building either file in the studio afterwards wrote the new
  code; why the export did not is not traced.

**Still to ask the console**
| Question | What it settles |
|---|---|
| Did 1950 YOUNG BOYS, 5191 ANTWERP, 1974 SPORTING BRAGA and 1330 STADE DE REIMS import? | Whether created-player IDs, or a squad under 16, is what the minimum counts |
| Did `oeu_sdonetsk.ted` import when `WEPES.zip` was first installed, and was *Apply player and squad data* on this time? | Whether the refusal is the file's or the console's state |
| A file of the same club (BAYER 04 LEVERKUSEN's) on 128, then another club's | Whether 128 takes no file at all, or only its own club's |

**The user's answers (12 December 2026)** to the three questions above, the first two rows of the table: "yes for all".
YOUNG BOYS, ANTWERP, SPORTING BRAGA and STADE DE REIMS imported, *Apply player and squad data* was on, and SHAKHTAR
DONETSK's file imported when `WEPES.zip` was first installed. So created-player IDs and a squad of 15 are not what the
game refused, and the file itself is importable: the refusal of 1232 comes from the state of the game at that import.
Not found. Codes 127 and 128 are no longer offered ("just stop the system from offering"; `GAME_REFUSES`, app-boot.js).

**The shorter list** (the user, 12 December 2026: "ignore the rest of the email notes. here is a shorter list"):
- "Chiang Rai United: many players show dashes instead of names."
- "Roshn Saudi League: no teams were imported, the league is either default or the old one."
- "All competitions that were added to the game have lost their emblems."
- "Roshn Saudi League teams' emblems (crests) show up in the MLS league, with no team names and no players."
- "many teams crests has switched to different teams. i.e. the icons is now Toronto, and the legends is Philadelphia
  Union."

**Read off the files for the shorter list (none of this is a game result).**
- CHIANGRAI UNITED (70931): the studio wrote the file again; all 35 players are on IDs of the 0x4… range, none on one
  of the game's own IDs, and no other team of `WEPES.zip` holds them.
- The 18 Roshn teams are written on the 18 codes `WEPES.zip` uses for its BRI Super League (200, 2398 to 2409, 2690 to
  2698), with Saudi crests stored under the Indonesian crests' image names (Arema FC.png and so on, 256 px where the
  option file's are 1080 or 2048 px). No other file of the export lists one of their players, and the export check
  finds nothing wrong in the 18 files. AL AHLI SAUDI, AL HILAL, AL NASSR and AL TAAWOUN are also in the export on their
  AFC codes (66885, 67025, 68113, 68116).
- Competition files: 50 of 53 are the option file's own, byte for byte, with their logos, also byte for byte. The three
  Saudi ones differ: 52 names "Logo BRI Super League.png" (a 256 px picture in place of the option file's 1080 px
  one); 55 and 97 name "LogoPiala Indonesia.jpeg" and "LogoPialapresiden.jpeg", which neither the export nor
  `WEPES.zip` has.
- Crests: every team file that names a crest (194) has its picture in the export, and 174 of those pictures are the
  option file's own bytes. THE ICONS and THE LEGENDS went out as the option file's own files, naming
  Legends2LOGPesuni.png and Legends1LOGPesuni.png. Each team file also carries a crest number (bytes 88 and 89): THE
  ICONS 23, THE LEGENDS 24, TORONTO 54, PHILADELPHIA UNION 72, the MLS files 16 to 72, the Roshn files 83 to 194. A
  crest showing on another team fits the game going by a number that no longer points at the same picture; whether the
  game goes by the number or the name is not known.

**The images were deleted first** (the user, 12 December 2026, asked whether the game's existing images were deleted
before this import: "Yes, deleted first"). So every picture got a new place in the game's store at this import.
Read off the files after that answer:
- The crest number in a team file is the picture's place in the store of the game that exported the file: in
  `WEPES.zip` the numbers start again in each part (part 5 has 0 to 20 in the alphabetical order of its crest names,
  part 1 has 0, 1 and 15), so 29 numbers are carried by two or three teams of the export (54: RB SALZBURG, TORONTO).
  A game export showed the game writing its own number there (question 59's FULHAM files: 13 became 107).
- No single order of the export's 194 crests (by code, by crest name, by team name, by file name) puts TORONTO at 23
  and PHILADELPHIA UNION at 24, the numbers THE ICONS and THE LEGENDS carry. TORONTO (2497) and PHILADELPHIA UNION
  (2498) are next to each other only by team code, which is the order of their folders in the export.
- Tests 81 to 84 (1 December) fit the same picture: a file given another club's crest number and name showed "a third
  club's" crest.
Not settled: whether a team file's crest is found by its name only when the picture is already in the game at the
moment the file is imported, and by the stale number otherwise. It turns on the order of this import (pictures first,
teams first, or together), which is asked.

**How the import was done** (the user, 12 December 2026): "we don't import pictures at all, all pictures come along
with every file that has it recorded in its code. all pictures were actually imported. so i think the number does
matter. maybe we should not put a number and let the game fill that for us. let's test this theory." And of the Roshn
teams: "how come none of them showed, although they all were imported?"

**The export against `WEPES.zip`, file by file (12 December 2026; read off the files).**
- *Same file, different result.* 50 competition files of the export are the option file's own, byte for byte, with the
  same logo pictures, and those competitions lost their logos. Nothing differs but the game's picture store, emptied
  before the import. A competition file carries a logo number too (two bytes at 106: 0 to 57 in `WEPES.zip`, each
  competition its own), as a team file carries a crest number at 88. This is the strongest sign that the game goes by
  the number: `WEPES.zip` is imported part by part in its maker's order, so its numbers come out right; the export was
  imported in another order.
- *The 18 Roshn files.* Each is written on a code of the option file's BRI Super League (200, 2398 to 2400, 2402 to
  2409, 2690 to 2693, 2697, 2698), names its own code in every place, has a name, a short name, 22 to 29 players and a
  whole squad order table, and passes the export check. 222 of their 469 players are on the IDs the Indonesian clubs'
  players held at the same code, 43 on IDs of another `WEPES.zip` team, 161 on game IDs no `WEPES.zip` file holds, 43
  on 0x4… IDs. Nothing in the files says why they would not show.
- *Left behind in that league:* PERSITA TANGERANG (2401) and MADURA UNITED (2689) have no file in the export; other
  files take 15 and 32 of their players.
- *Not in the export at all:* codes 2357 (FC BARCELONA's own code), 2401, 2689 and 4035 (GUARANÍ, which loses 13
  players to other files).
- *The three Saudi competition files* are the option file's Indonesian ones with the name changed: 52 keeps the logo
  name "Logo BRI Super League.png", 55 and 97 keep "LogoPiala Indonesia.jpeg" and "LogoPialapresiden.jpeg", which
  are in neither package. The Roshn package's own files name Roshn Saudi League.png, SaudiKC.png and SaudiSC.png.
- CHIANGRAI UNITED: the same 35 players on the same IDs as the option file's file, all of the 0x4… range.

**Test to build (the user's theory): a crest with no number.** One team whose crest is wrong now, three files, each
imported alone with its crest picture beside it: (a) the file as exported; (b) the crest number set to 0; (c) the crest
number set to 0xFFFF with the name kept. Then the game's own export of that team after each, to read the number the game
wrote. Not built yet: the local studio has no project loaded.

**What the 18 Roshn places show** (the user, 12 December 2026, asked whether Edit → Teams shows Indonesian names,
Saudi names or blank there): "Indonesian teams and players, with missed up crests from all over the world." So the 18
files changed neither the names nor the players of those teams, although the import reported them as imported.

**Test package: `D:\PES21-local-test\final-exports\game-tests-2026-12-12-crest-number\WEPES`** (built 12 December
2026 from the files of the full export, each with the pictures it names beside it; the export check finds nothing to
fix). Import one file at a time, *Apply player and squad data* on, in this order, and look after each.

| File | What it is | Look at | It tells us |
|---|---|---|---|
| `a_T1_2497_as_exported.ted` | TORONTO, as the full export wrote it (crest number 54) | TORONTO's crest | Right: a file imported alone finds its crest, so the order of a big import is the cause. Wrong: the number is used as it stands |
| `b_T2_2498_number_0.ted` | PHILADELPHIA UNION, crest number set to 0, name kept | Its crest | Right where T1 is wrong: the studio writes 0. The same as T1: the number in the file does not matter |
| `c_T3_2499_no_number.ted` | PORTLAND TIMBERS, crest number set to "none" (0xFFFF), name kept | Its crest | Right: "none" lets the game fill it in, the user's theory. The game's own crest: "none" means no crest, whatever the name |
| `d_R1_2398_al_hilal.ted` | AL HILAL on code 2398, as the full export wrote it | Edit → Teams, the place of BHAYANGKARA LAMPUNG FC: name, players, crest | Becomes AL HILAL: one file works, so the full import lost the 18 for another reason (order, or a later file). Stays Indonesian: the file itself is not applied |
| `e_C1_52_roshn.ced` | The league's competition file, as exported, with its logo picture | The league's name and logo | Whether a competition file alone brings its name and logo |

After T1, T2 and T3: export TORONTO, PHILADELPHIA UNION and PORTLAND TIMBERS from the game (Export Team), so the number
the game wrote at bytes 88 and 89 can be read.

**T1, T2, T3 (the user, 12 December 2026): "all shoe their crest right. but i didn't check them before".** TORONTO
(number 54 as exported), PHILADELPHIA UNION (number 0) and PORTLAND TIMBERS (number "none", 0xFFFF, name kept) each
show their own crest after being imported one at a time with the picture beside the file. What the three crests showed
before is not known. So for a file imported on its own the number in the file does not decide the crest: the game finds
the picture by the name, also when the number says "none". The mix-up of the full import is therefore not in any one
file's number; what is left is the import of many files at once. R1 and C1: not reported yet.

**R1 (the user, 12 December 2026, asked whether AL HILAL replaced BHAYANGKARA LAMPUNG FC after
`d_R1_2398_al_hilal.ted`): "Yes, Al Hilal shows".** One Roshn file imported on its own is applied. The same file in the
full import left the Indonesian team in place, so the 18 were lost by the import of many files at once, not by the
files. Next: the 18 Roshn files and the league's competition file together, as the full export laid them out
(`D:\PES21-local-test\final-exports\game-tests-2026-12-12-roshn-18\WEPES`, the export's own "52 Roshn Saudi
League" folder, nothing changed): all 18 Saudi teams show → the loss needs the other 631 files; some or none → the
count or the order within one league is enough to lose them.

**The full import was one go** (the user, 12 December 2026, asked whether all the files were ticked and imported
together: "Yes, all at once"; and: "i think the folder structure in the wepes.zip is important").
`WEPES.zip` is seven numbered folders, each imported by itself:

| Part | Team files | Competition files | Pictures | Size |
|---|---|---|---|---|
| 1 | 222 | 50 | 204 | 138 MB |
| 2 | 52 | 0 | 103 | 167 MB |
| 3 | 35 | 0 | 24 | 20 MB |
| 4 | 63 | 0 | 140 | 125 MB |
| 5 | 191 | 0 | 633 | 1,066 MB |
| 6 | 56 | 3 | 332 | 361 MB |
| 7 | 60 | 0 | 460 | 953 MB |

The full export went in as one import of 649 team files, 53 competition files and about 1,400 pictures (1.9 GB): more
team files than any part by three times, and more than twice the pictures of the largest. Every competition file but
the three Indonesian ones is in part 1, before any team. Which of the counts the game cannot take in one import is not
known; the 18-file Roshn test is the first step.

**The old-code bug is found and fixed (12 December 2026).** A team given another code by the health check's *One team
code, two different teams* has its option-file file read at the new code from then on (`settings.ofFileCode`), so the
export took the file's code to be the new one and did not write it, while the bytes still named the old code.
LE MANS FC and JOBAZAVAR went out naming 4240 and 4040. The export now writes the code the team holds into every
rebuilt file and never copies such a file as it is (`ofPlan`: `teamId:code`, `reCoded`). Checked in the local studio:
JOBAZAVAR's file names 4110 in all places, CHARLOTTE's 4040, TORONTO's 2497.

**The user's correction and the new layout (12 December 2026).** "the first level of numbered folder is important,
wepes.zip file works when it's imported all at once. there is no way to import folders one by one in the game, all files
show as a list without structure, but the order it reads them most probably come from the folders order." So the seven
parts are not seven imports (the note above is wrong on that), and the size of one import is not the difference between
`WEPES.zip` and the export. What differs is the folders: the export had no numbered level, and had `images/<type>/` and
`Logo/` folders. The export now writes `WEPES/<1 to 7>/<competition>/<team>/` with every picture beside the file that
names it (`ofFolderParts`). Checked in the local studio on the loaded backup: the same 2,085 files as before (647 team
files, 53 competition files), no file lost, every competition folder in one numbered folder; team files per folder 204,
61, 32, 59, 188, 52, 51.

Two things still differ from `WEPES.zip` and could matter if the next import fails: a league's competition file sits
in its league's folder (`WEPES.zip` has 50 of the 53 in `1/00. Competitions`, read before any team), and the folder
names inside a numbered folder are the studio's ("<code> <name>"), so their order within it is not the option file's.

**Open test: the full export in the new layout, images deleted first, imported in one go.** Look at: the 18 Roshn teams,
the competitions' logos, the crests of THE ICONS, THE LEGENDS and the MLS teams, CHIANGRAI UNITED's names.

**Result:** 12 December 2026, the user, after exporting the full option file in the new layout (numbered folders above the competitions, pictures beside the file that names them) and importing it in one go: "the import worked perfectly. no issues with any team, except two teams from Indonesian remained in Roshn league". So the layout of that export imports, and the Roshn teams show. Which of the two changes mattered (the numbered folders, or pictures beside their file) was not tested separately. The two Indonesian teams are PERSITA TANGERANG (code 2401) and MADURA UNITED (code 2689): the league the project plays the Roshn Saudi League in has 20 codes in the game, the project holds 18, and the export writes no file for a code no team holds (question 62).

**Later the same day, the user:** "JOBAZAVAR failed to import the last time." The game's message was not given. So "no issues with any team" does not cover JOBAZAVAR (code 4110); what the files show is in question 63.

## 62. Can a file hide or remove a team from a league, or only replace it?

**Why it matters.** After the full import of 12 December 2026 the user saw two Indonesian teams still in the Roshn Saudi
League (PERSITA TANGERANG on code 2401, MADURA UNITED on 2689) and asked for a way to hide them: "check hidden.ted files in
the original wepes.zip to know how and to provide a button for that". A league in the game is a fixed set of team codes;
the project holds 18 of that league's 20, and the export writes no file for a code no team holds, so the game keeps the
team the option file put there.

*What the option file shows (read from the files, not a game result).* WEPES.zip has one such file,
`WEPES/3/28. AFC Champions League/Ted/HiddenAFC.ted`. It is an ordinary team file: code 70931, name CHIANGRAI UNITED, 35
players each with a record and a name, the squad list complete, no crest or kit names (like every AFC file of the package).
Compared byte by byte with the other 678 team files, nothing in its team data is set in a way no other file has. So no
"hidden" mark was found, and the studio offers no Hide button. The other option files in `D:\PES21-local-test\optionfiles`
have no file with "hid" in its name.

*Depends on it:* Health check → Competition details → *Teams that don't belong in their league* (`hcLeftPlaces`, `hcLeftHTML`),
which only offers Game codes (replace the team).

**Test** (not built yet)
1. In the game, before anything else: is CHIANGRAI UNITED listed in the AFC Champions League team list, and in Edit → Teams?
   That says whether "Hidden" in the file name describes something the game does with code 70931.
2. A team file for code 2401 with a placeholder name and the squad the game already has there, imported alone: does the
   league list show the placeholder, and can the place be left out of a league season?

| The game shows | What it means for the app |
|---|---|
| Chiangrai United is not selectable anywhere although its file imported | Code 70931 is a place the game itself hides; hiding is a property of the code, not of a file. No Hide button. |
| Chiangrai United is listed like any team | "Hidden" is only the maker's file name. No Hide button; replacing the team stays the only way. |
| A placeholder file changes what the league list shows | The Health check row gets *Write a placeholder team*, which is a replacement, named as one. |

**Result:**

## 63. Why was JOBAZAVAR's file refused on code 4110?

**Why it matters.** JOBAZAVAR holds 4110 (the game's own OESTE, Other Teams (Latin America)) since the health check's
*One team code, two different teams* moved it off 4040. `WEPES.zip` has no file for 4110, so the studio builds
JOBAZAVAR's file from its own option-file file, written for 4040, an MLS code. The user, 12 December 2026:
"JOBAZAVAR failed to import the last time." The message is not known.
*Depends on it:* "A team file keeps its starting file's squad order layout and byte 14816" (rule book), `TED.build`,
`teamFileInfo`, `genTeamFile`; `poolContWhy` (question 52 took the refusal of PERSIB BANDUNG on 4110 as the continent).

**What the files show (a reading, not a game result).**
- The exported `4110.ted` is sound: code 4110 in all three places, 23 players, each with a record and a squad place.
- 22 of its players are on IDs `WEPES.zip` has at MADURA UNITED (2689) and PERSITA TANGERANG (2401), which the export
  writes no file for. That is not the reason: 28 other teams of the same export list players of those two and of
  GUARANÍ (AL ITTIHAD 5, GUANGZHOU EVERGRANDE 7, KØBENHAVN 4…) and came in, and a file takes a player from his old club
  (tests 1 to 5, 11, 56).
- Byte 14816 on every file that went to 4110:

| File | Byte 14816 | The game |
|---|---|---|
| The game's own `Oeste.ted` | 1 | its own export; the restore came in |
| `a2_L1` and `b2_L2`, O'HIGGINS, without and with players | 1 | accepted |
| `a1_P1`, PERSIB BANDUNG, no players | 0 | refused, "prohibited" |
| JOBAZAVAR, full export of 12 December | 0 | failed (the user) |

  So the three results fit "4110 takes a file that leaves its main strips to the game (byte 1), as OESTE's does", the
  rule of test 44. They do not all fit the continent: JOBAZAVAR is a team of the same pool. PERSIB BANDUNG's refusal
  fits both.

**Test**
1. Tell the message the game gave for JOBAZAVAR.
2. Two files on 4110, each alone, *Apply player and squad data* on: `a_4110_byte1.ted` (JOBAZAVAR's exported file with
   byte 14816 set to 1, nothing else changed) and `b_4110_byte0.ted` (the exported file as it was). Restore with
   `zz_restore_4110.ted` (the game's own OESTE).

| The game shows | What it means for the app |
|---|---|
| a accepted, b refused | A file takes its code's byte 14816. With no option-file file for a code, the studio needs the game's own file for it (or writes byte 1 on a pool code the game holds), and question 52's continent answer is tested again with byte 1. |
| both refused | Not the byte. The message decides: "players who cannot be imported" points at the squad, "prohibited" at the team. |
| both accepted | The failure was of that import, not of the file; import the full export again and look at 4110. |

**Result:**

## 64. Which codes does a league give up when it is made smaller in the game, and where do they go?

**Why it matters.** The league the project plays the Roshn Saudi League in (the PAS League) has 20 codes; the project has
18 teams. The codes no team holds keep the option file's teams (question 62). If the game always moves the same codes out
when the league is made smaller, the project's teams should hold the codes that stay and leave the others unheld.
*Depends on it:* `LEAGUE_DROP`, `codeDropAt`, `codeGiveSort`, `leagueSizeFor` (app-option-file.js), `leagueFreeCodes`,
`codeSuggest` (app-boot.js), `hcLeagueSizes` (app-health.js); rule book 5, "The codes a league gives up".

**Result:** 12 December 2026, the user, with a photo of the game's Other Clubs (Asia) list: "those teams in this snapshot
hold the IDs that the game will automatically select to move from the Asian League, which is Roshan, into the other Asia
pool. Starting from the top to the bottom, in that order. The first two I already gave the IDs for when the league was 20
teams which is the max. Then when I reduced the league draw size to 18 teams, the second couple came in. Then when I
reduced it to 16, the next couple came in. Then when I reduced it to 14, which is the minimum, the last two came in."

The list in the photo, top to bottom, and the code of each row:

| Row | Name in the game | Code | In the pool from |
|---|---|---|---|
| 1 | PERSITA TANGERANG | 289 | 20 teams (the pool's own code) |
| 2 | MADURA UNITED | 5174 | 20 teams (the pool's own code) |
| 3 | AL ETTIFAQ | 2409 | 18 teams |
| 4 | AL KHALEEJ | 2693 | 18 teams |
| 5 | AL ITTIHAD | 2407 | 16 teams |
| 6 | AL RAED | 2408 | 16 teams |
| 7 | PERSITA TANGERANG (another crest) | 2401 | 14 teams |
| 8 | AL KHOLOOD | 2692 | 14 teams |

*How the codes were matched (read from files, not shown by the game).* The photo shows names, not codes. The three full
exports of 12 December 2026 (`_0218`, `_1418`, `_1734`) agree on the league's codes; only the last has PERSITA TANGERANG
and MADURA UNITED on the pool's two codes (the earlier two have the option file's AL ITTIHAD and AL ETTIFAQ there), which
is what the photo's first two rows show. `WEPES_full_2026-12-12_1734` has PERSITA TANGERANG on 289, MADURA UNITED on 5174, AL ETTIFAQ on 2409, AL
KHALEEJ on 2693, AL ITTIHAD on 2407, AL RAED on 2408 and AL KHOLOOD on 2692. It has no file on 2401 and 2689, where
`WEPES.zip` has PERSITA TANGERANG and MADURA UNITED. The pool always holds its own two codes, so rows 1 and 2 are 289 and
5174, and the second PERSITA TANGERANG (row 7) is the option file's team on 2401. MADURA UNITED on 2689 is then still in
the league at 14 teams. Row 7 is the only row matched by elimination. The user, the same day, on rows 1 and 2: "the first two are the two already exist in other asia."

So: the league can be set to 20, 18, 16 or 14 teams; each step of two moves two fixed codes to Other Teams (Asia); the
pool grows by them (this is how it "went up to 10", question 52). The 14 codes that stay at every size: 200, 2398, 2399,
2400, 2402, 2403, 2404, 2405, 2406, 2689, 2690, 2691, 2697, 2698.

**The user, later the same day:** "No need for game test. It is proven. Just add the selection of number of teams needed for
those 3 leagues. For user to choose. The others automatically move to other Asia, other Europe, and other Latin America."
And, on which three: "roshn not russian". So the three are the Roshn Saudi League, the Bundesliga and the MLS, and the
studio now has the choice (`leagueSizeSel`, `S.settings.leagueSize`).

**Not seen in the game.** Whether the same codes leave whoever holds them (believed: the user calls them "the IDs that the game will
automatically select"); the order inside a pair; whether a team that left comes back on the same code when the league is
made larger again. The PEU League and the PLA League are question 65.

## 65. Which codes do the Bundesliga's and the MLS's leagues give up when made smaller, and does any file hold a league's size?

**Why it matters.** The user, 12 December 2026: "Also check if the draw size can be defined in Russian League and
Bundesliga and MLS leagues, as those are the only three that you can change the draw size for." The studio knows the
codes that leave for the PAS League only (question 64). Without the list for a league the studio gives its codes in
number order, and a project with fewer teams than the league has codes may leave a team on a code that the game moves out.

*What the files show (read 12 December 2026, not a game result).*
- The Bundesliga is in the PEU League (competition code 50, 20 team codes, 20 teams in the project), the MLS in the PLA
  League (code 51, 20 codes, 20 teams), the Roshn Saudi League in the PAS League (code 52, 20 codes, 18 teams). Those are
  the game's three fictional leagues.
- "Russian League" in the user's sentence is the Roshn league (the user, the same day: "roshn not russian").
- No competition file holds a size. The files of codes 50, 51 and 52 differ from each other only in the code, the slot,
  bytes 106 to 111, the name, the logo name and, for the MLS, bytes 84 and 88 (166, 167) and two name fields; none of
  those values is 14, 16, 18 or 20 (the three leagues all have 20 codes, so a size field would be the same in all
  three; none of the bytes that are the same reads as 20 either). No file exported from the game after a size change
  has been compared. So, as far as the files show, the studio cannot write a league's size; it can only say which size to set.

**Test** (in the game, no files needed)
1. For the Bundesliga and the MLS: which sizes does the game offer?
2. For each, with the league at its largest size, note the teams of the pool (Other Teams (Europe) for
   the Bundesliga, Other Teams (Latin America) for the MLS). Make the league one step smaller, note the two teams that
   appeared in the pool, and repeat down to the smallest size. A photo of the pool's list after each step is enough.
3. Set the league back to its largest size: do the teams go back to the league?
4. Does a file hold the size? In the game, export the Roshn Saudi League's competition file with the league at 14 teams and
   again at 20, and send both: the studio compares them byte by byte.

| The game shows | What it means for the app |
|---|---|
| The same kind of list as question 64 for a league | Its codes go into `LEAGUE_DROP`; codes are given in that order and Health check says which size to set. |
| The two exported competition files differ in a value that follows the size | The studio can write the size: the competition form gets a size, and the export sets it. |
| The two files are the same | The size lives in the game only; the studio keeps saying which size to set. |
| The teams that leave differ from one try to the next | The codes are not fixed; `LEAGUE_DROP` is taken out and the studio only says which size to set. |

**Result:**

## 66. After a team leaves a code its league gives up, what does the game show at that code in the pool?

*Why it matters.* Since 15 December 2026, choosing a smaller size for the Roshn Saudi League moves a team off a code the
league gives up onto a free code that stays (AL ETTIFAQ from 2409 to 2689, AL KHALEEJ from 2693 to 2401 at 18 teams). The
code it leaves is then free in Other Teams (Asia): the export writes no file for it, so the game keeps whatever it has
there. If the game still has the old file of that team at the code, the club could show twice: in the league on its new
code and in the pool on its old one. The Health check does not list it (pools and given-up codes are left out of *Teams
that don't belong in their league*).

*Depends on it:* `leagueSizePlan`, `leagueSizeRun` (app-option-file.js), `hcLeftPlaces` (app-health.js).

**Test**
1. In the studio set the Roshn Saudi League to 18 teams (Teams in competitions, top) and accept the two moves. Export
   Changes only and import it in the game; set the league to 18 teams in the game.
2. In the game's Edit, open Other Clubs (Asia): which teams are at the two places that came from the league?
3. Open the Roshn Saudi League: are AL ETTIFAQ and AL KHALEEJ there once each, with their players?

| The game shows | What it means for the app |
|---|---|
| The pool shows the game's own or the earlier option file's team at 2409 and 2693, not a second AL ETTIFAQ / AL KHALEEJ | Nothing to change. |
| The pool shows AL ETTIFAQ and AL KHALEEJ a second time | A freed code that a team of the project left needs a file: the studio must offer a team for it, or say so in the Health check. |
| A team is missing from the league or has no players | The move to a code that stays is not safe by itself: the size choice goes back to filing the team under the pool only. |

**Result:**
