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

Last brought up to date on 30 November 2026 (the full import run below; the questions' own sections are as of 24 November). **The results recorded on 24 November (tests 81 on, and 13c) are withdrawn and to be tested again** (the user,
24 November 2026). Tests 61 to 64 (22 November) stand: the user, "keep those and apply their results". Examples are from the 2026-27 option file.

| # | Question | Status |
|---|---|---|
| 1 | Can a player who is only in a national team's file be added to a club on the same ID? | Answered: yes (test 1a) |
| 2 | One player ID in two club files: what does the game end with? | Partly answered: the club imported last takes him, the other loses him |
| 3 | Does a player who takes over another player's ID keep that player's face and look? | Open |
| 4 | Is a team slot's second file really imported, and in which order? Does the game need it at all (4c)? | Order answered: name order, the last file wins. The rest is open, and 4c (can the 29 second files go) |
| 5 | Does Import Team accept a player ID the game has but no team file lists? | Open |
| 6 | What is the smallest squad Import Team accepts? | Answered: 17, 15 and 11 are accepted and playable |
| 7 | Do the studio's "PES default image" markers work in the game, both ways? | Open |
| 8 | What does a team-info file do when *Apply player and squad data* is on? | Open |
| 9 | Two images with one file name: which one does the game keep? | Open |
| 10 | A player moved from one club to another: which files must be imported, and in which order? | Answered: a move works. The empty places came from the team file's squad order table, which listed only the places the squad had before it grew (test 14); fixed in `TED.build` and confirmed in the game by tests 15 and 16 (22 November 2026) |
| 11 | Why were the teams put in place of MLS teams all rejected? | Open: not the code (an MLS code accepted another squad, test 19) |
| 12 | Team IDs: can any team file go onto any team code the game has? | Answered: yes, in every league and group (tests 17 to 20, 25 to 57). A licensed team keeps the game's name whatever the file says, an unlicensed one takes the file's (tests 58 to 60). Open: test 37, where the players did not change |
| 13 | Competition IDs: which number does the game go by, and which competitions can a file change? | Mostly answered: code and slot must be the competition's own pair (tests 21 to 23). 13a to 13d open (13c's answer of 24 November withdrawn) |
| 14 | Teams within competitions: what decides which league or cup a team is in? | Answered for leagues: the team's code, in all 34 leagues and groups tried (no file holds a team list). Cups: open |
| 15 | Can a competition take more teams than it has, and how many? | Open (the Edit steps of 15a don't exist in the game) |
| 16 | Can the game's "unregistered players" be used as new players from a team file, and how many are there? | Open |
| 17 | What else of a licensed team can a file change, and are the "name may be fixed" teams fixed? | Open (the name is answered: tests 58 to 60) |
| 18 | What does the game keep of a team the studio deletes? | Open |
| 19 | Which cups accept teams, and can one team play in several cups? | Open |
| 20 | A club in a league and in the AFC Champions League: which entry plays, and can both carry its squad? | Open |
| 21 | Does the game read files from the export's competition and team folders? | Answered (the user, 2026-11-26): the game does not care about folders; one type of file is imported in bulk each time. "é" in a folder name not tried |
| 22 | Can a team be added to Liga BetPlay? (question 15 on one league; where are AMÉRICA DE CALI 1257 and JUNIOR 2285) | 22a answered: both are in Liga BetPlay (20 clubs), placed by their codes; 22b to 22d open |
| 23 | Is the FIFA World Cup on the international cup's place (code 34, slot 27)? | Open |
| 24 | What does a team's country (team block +14) decide in the game? | Open |
| 25 | Which player IDs does the game take from a team file, and can a team file bring a new player on a new ID? (the "---" rows of 24 November) | Open; evidence 2026-11-26: a downloaded league brought 81 players on created IDs the option file had no record for, all shown by name. Five points left to test; the studio stays locked |
| 26 | Can a team file change a team's emblem, licensed or not? | Open (the results of tests 81 to 86 are withdrawn: to be tested again) |
| 27 | Where do the game's own cups show, and which teams play them? | Open |
| 28 | What can a team file change about THE ICONS and THE LEGENDS (Classic Teams)? | Open (the results of tests 86 and 87 are withdrawn) |
| 29 | Which image does a team's crest show: the crest number in the file, or the image name? | Open (it came from the withdrawn results of tests 81, 83, 84: check it when those are run again) |
| 30 | Does a national team show a player added from his club's record, and a player whose record no file had? | Open (files in the full import run: batch 1 `q30`, and batch 4 `q30d` for step 4) |
| 32 | What do the other fields of a competition file do (bytes 106 to 113 and 840)? | Open (a downloaded league changes them; the option file does not tie 108-109 to a league and its cups) |
| 34 | Why were 40 team files refused with "the team to import data to does not exist" (first install of 29 November)? Is it the crest number 0? | Answered 30 November: not the crest number or the crest name; carried on in 37 |
| 35 | Are the option file's created players (bit-31 IDs) other people on this console? (Messi at Galatasaray, Shakhtar and Young Boys refused) | Open: Edit has no player search, so the steps must change |
| 36 | Which of the Roshn package's player IDs does the game refuse? (6 Saudi files refused on 29 November) | Partly answered 30 November: the 8-digit IDs |
| 37 | Is it the manager? 37 of the 40 files refused on 29 November name the template's manager 102246 instead of their code's own | Answered 30 November: no. The cause is in bytes 756 on (squad, kits area, player records); carried on in 38 |
| 38 | Which part of bytes 756 on makes the game refuse the template team files: the kits area, the squad list, the tactics or the player records? | Answered 30 November: the players (IDs, numbers, records); carried on in 39 |
| 39 | Which of St. Pauli's players make the game refuse the file: the 19 written over Salzburg's IDs, the 9 over Heidenheim's, or any player written over another's ID? | Answered 30 November: none of them alone; carried on in 40 |
| 40 | Is it St. Pauli's 28 players, or the way the squad is laid out (their places and the 40-entry squad list)? | Open (files in the full import run, batches 1, 2 and 4: `q40a`, `q40b`, `q40c`) |

---

## The full import run of 30 November 2026: every open file test in one folder

Asked for by the user ("create all test files needed to test imports to the game … let me import them batch by batch").
Folder: `D:\PES21-local-test\final-exports\game-tests-all\WEPES` (107 files). Built by
`D:\PES21-local-test\baseline-compare\all_tests\build_all.py`; results page `docs/game-test-run-all.html`, published as
"Game tests: every import test, batch by batch". **Not run yet.**

How the set is made:
- **A batch is a set of files ticked together in one import**: one import screen, one setting, at most one file per team
  code or competition slot, no player ID in two club files (checked by the build script). The batch is the file-name
  prefix (`b01_` … `b11_`), since the game lists every file under `WEPES` whatever its folder (question 21). Names are 30
  characters or fewer, except the five `b04_len…` files, which test the length itself (question 37's belief).
- **Every file is built on what the game holds now**: the file of the first install of 29 November where the game accepted
  it (`D:\PES21-local-test\export results\WEPES`), else the option file's own file. So the image names are the game's.
  The files of 26 November (25, 32) and 25 November (30) were built on the coded package, whose image names (`E0021.png`,
  `K0012.png`) the game does not have; they are rebuilt here and those older folders are not to be used.
- Batches 1, 2, 4, 6: Import Team with *Apply player and squad data* on. Batch 5: the same with it **off** (question 8).
  Batch 3: Import Images, Team Emblems. Batches 7 to 9: Import Competition. Batches 10 and 11 put back every team and
  competition touched, and four clubs whose players a test file lists (KØBENHAVN, UNION BERLIN, ANTWERP: created IDs they share with the Classic Teams; B. MÖNCHENGLADBACH on 2298: St. Pauli's players), named `b10_zzz_` so they are read last (the same base files; KONAMI Cup from the game's own export of 24 November).
- Question 32 is on LaLiga Hypermotion (80) and the Roshn Saudi League slot (52) only, one field per batch, never on the Premier League or LaLiga (the option file's values for code 52 were already replaced by
  the Roshn package's in the install of 29 November, so 52 can no longer show 108-109 or 110-111 changing).

| Batch | File | Question | What the file is |
|---|---|---|---|
| 1 | `b01_q40a_199_relaid.ted` | 40a | FC St. Pauli's 28 players (the squad refused on 29 November) laid out from place 1, squad list naming only the 28 |
| 1 | `b01_q25b_351_two_new.ted` | 25b | SPARTA ROTTERDAM + 2 players on IDs no file has ever used: T25B BIT31 (2147528867) and T25B BIT30 (1073923943) |
| 1 | `b01_q25c_250_ranges.ted` | 25c | TWENTE + 4 new players, one per ID range: T25C BIT30 (1073923944), T25C BIT31 (2147528868), T25C RANGE01 (16971776), T25C PLAIN (1049986) |
| 1 | `b01_q25d_349_ten_new.ted` | 25d | HERACLES + 10 new players at once (T25D NEW 01 to 10) |
| 1 | `b01_q25e_4038_taken_id.ted` | 25e | PEÑAROL + a different man, T25E TAKEN ID, written on the ID of E. BENÍTEZ (58152) of GUARANÍ |
| 1 | `b01_q25f_244_look.ted` | 25f | GRONINGEN + 2 copies of E. HAALAND's record on new IDs: LOOK KEPT keeps his appearance entry, LOOK OWN has it pointed at the new ID |
| 1 | `b01_q03_4042_takeover.ted` | 03 | NACIONAL: one player's record written over with a new man on the same ID (T03 NEW MAN, age 17, 201 cm, nationality Japan); the appearance entry is left (was L. FERNÁNDEZ, ID 102611, age 29, 178 cm) |
| 1 | `b01_q04c_1218_main_only.ted` | 04c | ZENIT (a team with two files in the option file): its main file only, first player renamed T04 MAIN FILE |
| 1 | `b01_q12_1804_players.ted` | 12 | VITÓRIA GUIMARÃES (test 37 of 22 November: the players were not seen to change): first three players renamed T12 PLAYER 1 to 3 |
| 1 | `b01_q31_255_look_edit.ted` | 31 | WILLEM II: one player renamed T31 LOOK EDIT with his appearance entry edited by hand: chest and waist at the maximum (+7), sleeves value changed (0 -> 2; he was E. BERGSTRÖM) |
| 1 | `b01_q20a_310_league.ted` | 20a | GUANGZHOU EVERGRANDE, the league entry (CFA Super League, 310): first player renamed T20 LEAGUE |
| 1 | `b01_q20a_65846_afc.ted` | 20a | GUANGZHOU EVERGRANDE, the AFC Champions League entry (65846): first player renamed T20 AFC |
| 1 | `b01_q30_12_italy.ted` | 30 | The squad as Health check > Repair the squad wrote it on 25 November (a place whose player had no record filled from his club's record, or the squad list rebuilt) |
| 1 | `b01_q30_14_germany.ted` | 30 | The squad as Health check > Repair the squad wrote it on 25 November (a place whose player had no record filled from his club's record, or the squad list rebuilt) |
| 1 | `b01_q30_19_poland.ted` | 30 | The squad as Health check > Repair the squad wrote it on 25 November (a place whose player had no record filled from his club's record, or the squad list rebuilt) |
| 1 | `b01_q30_9_belgium.ted` | 30 | The squad as Health check > Repair the squad wrote it on 25 November (a place whose player had no record filled from his club's record, or the squad list rebuilt) |
| 2 | `b02_q40b_199_order_only.ted` | 40b | The refused St. Pauli file with only its squad list changed to name the 28 filled places |
| 2 | `b02_q17a_1818_licensed.ted` | 17a | AAB (licensed, 3F Superliga): short name T17, stadium T17 TEST STADIUM, manager T17 MANAGER, crest and 1st kit set to CSKA SOFIA's (images the game has); team name and squad untouched |
| 2 | `b02_q17b_121_may_be_fixed.ted` | 17b | AC MILAN (a "name may be fixed" team): renamed T17B AC MILAN, nothing else |
| 2 | `b02_q24b_2473_country.ted` | 24b | CHICAGO FIRE (option file's own file): country byte from 145 (Bolivia) to 135 (USA); first player renamed T24 USA to show the file landed |
| 2 | `b02_t81_177_pl.ted` | test 81 | EVERTON FC: crest set to LIVERPOOL FC's (number 121, image "Liverpool Logo Jackliee.png"), team renamed with the test number in front |
| 2 | `b02_t82_242_eredivisie.ted` | test 82 | AZ: crest set to CHELSEA FC's (number 113, image "Chelsea Logo Jackliee.png"), team renamed with the test number in front |
| 2 | `b02_t83_2382_pool.ted` | test 83 | CSKA SOFIA: crest set to TOTTENHAM HOTSPUR's (number 125, image "Tottenham Logo Jackliee.png"), team renamed with the test number in front |
| 2 | `b02_t84_2478_mls.ted` | test 84 | ATLANTA UNITED: crest set to INTER MILAN's (number 140, image "Inter Logo Jackliee.png"), team renamed with the test number in front |
| 2 | `b02_t85_52_national.ted` | test 85 | JAPAN: crest set to MANCHESTER CITY's (number 122, image "Man City Logo Jackliee.png"), team renamed with the test number in front |
| 2 | `b02_t86_2703_legends.ted` | test 86 | THE LEGENDS: crest set to NEWCASTLE UNITED's (number 127, image "Newcastle Logo Jackliee.png"), team renamed with the test number in front; every player renamed T86 ... (shirt name T86) |
| 2 | `b02_t87_2704_icons_fewer.ted` | test 87 | THE ICONS: renamed T87 THE ICONS, squad cut from 40 players to 33 (out: I. ZAMORANO, D. FORLÁN, D. LAW, F. INZAGHI, L. MESSI, DENÍLSON, XABI ALONSO) |
| 2 | `b02_q29a_4043_number_only.ted` | 29a | DELFIN: only the crest NUMBER changed, to LIVERPOOL FC's (121); the image name stays its own |
| 2 | `b02_q29b_4044_name_only.ted` | 29b | LDU QUITO: only the crest IMAGE NAME changed, to TOTTENHAM HOTSPUR's ("Tottenham Logo Jackliee.png"); the number stays its own |
| 2 | `b02_q07a_4045_to_default.ted` | 07a | BARCELONA SC: crest and 1st kit handed back to the game, as "Remove reference" writes it (crest number 0xFFFF and no crest name; an all-zero kit header and no kit name; sponsor board 1 name blanked) (board was "") |
| 2 | `b02_q07b_2676_from_default.ted` | 07b | SPORT BOYS (crest and kits left to the game): crest number 0 with PEÑAROL's crest image name, and PEÑAROL's 1st kit header and image name, as the studio writes a default slot that gets an image |
| 2 | `b02_q07c_5139_new_image.ted` | 07c | BOTAFOGO SP (crest left to the game): crest number 0 with a NEW image name, "T07 NEW CREST.png" (the image is in batch 3) |
| 2 | `b02_q09_4036_same_a.ted` | 09 | ORLANDO CITY: crest image name set to "T09 SAME NAME.png" (crest number 0). Batch 3 has two different pictures with that one name |
| 2 | `b02_q09_4037_same_b.ted` | 09 | NASHVILLE SC: crest image name set to "T09 SAME NAME.png" (crest number 0). Batch 3 has two different pictures with that one name |
| 3 | `b03 image A/T09 SAME NAME.png` | 09 | A red crest with the letter A |
| 3 | `b03 image B/T09 SAME NAME.png` | 09 | A blue crest with the letter B, under the same file name in another folder |
| 3 | `b03 image A/T07 NEW CREST.png` | 07c | A green crest reading T07, for BOTAFOGO SP |
| 4 | `b04_q40c_199_as_refused.ted` | 40c | The file refused on 30 November (t38c), exactly, again |
| 4 | `b04_q30d_9_carrasco.ted` | 30d | BELGIUM as in batch 1, plus Y. CARRASCO on his own ID 57213, which no team file of the option file holds (record from the Roshn package) |
| 4 | `b04_q30d_19_frankowski.ted` | 30d | POLAND as in batch 1, plus P. FRANKOWSKI on his own ID 123147, which no team file of the option file holds |
| 4 | `b04_len31_xxxxxxxxxxxxxxxxx.ted` | listing | A file name of 31 characters (UNIVERSITARIO, unchanged) |
| 4 | `b04_len33_xxxxxxxxxxxxxxxxxxx.ted` | listing | A file name of 33 characters (UNIVERSITARIO, unchanged) |
| 4 | `b04_len35_xxxxxxxxxxxxxxxxxxxxx.ted` | listing | A file name of 35 characters (UNIVERSITARIO, unchanged) |
| 4 | `b04_len37_xxxxxxxxxxxxxxxxxxxxxxx.ted` | listing | A file name of 37 characters (UNIVERSITARIO, unchanged) |
| 4 | `b04_len40_xxxxxxxxxxxxxxxxxxxxxxxxxx.ted` | listing | A file name of 40 characters (UNIVERSITARIO, unchanged) |
| 4 | `b04 dossier é/b04_folder_accent.ted` | 21b | A file inside a folder whose name has a space and "é" (UNIVERSITARIO, unchanged) |
| 5 | `b05_q08_4034_info_OFF.ted` | 08 | CARACAS as a team-info file: renamed T08 CARACAS, no players in the file. Import with Apply player and squad data OFF |
| 6 | `b06_q08_4034_info_ON.ted` | 08 | CARACAS as a team-info file: renamed T08 CARACAS, no players in the file. Import with Apply player and squad data ON |
| 7 | `b07_q23b_world_cup.ced` | 23b | The World Cup's file (code 34, slot 27), title T23 WORLD CUP |
| 7 | `b07_q13a_own_pair.ced` | 13a | Sky Bet Championship (code 79, slot 66) titled T13A ONE |
| 7 | `b07_q13c_konami_cup.ced` | 13c | The game's own KONAMI Cup (code 47, slot 37; no file in the option file), from the game's own export: title T13C KONAMI CUP and the Emirates FA Cup logo |
| 7 | `b07_q13d_cup_slot.ced` | 13d | The cup Coupe de France (code 26, slot 18) given the league title "T13D Bundesliga" |
| 7 | `b07_q13d_league_slot.ced` | 13d | The league Bundesliga (code 50, slot 39) given the cup title "T13D Coupe de France" |
| 7 | `b07_q32a_b108.ced` | 32a | LaLiga Hypermotion (code 80): tag in front of the title, and bytes 108-109 from 22 to 952 |
| 7 | `b07_q32d_b840.ced` | 32d | Roshn Saudi League (code 52): tag in front of the title, and byte 840 from 7 to 1 |
| 8 | `b08_q13a_other_code.ced` | 13a | The same slot 66 (Sky Bet Championship), the same file, with only the code changed to ANOTHER one, 83 (Sky Bet Playoffs's), titled T13A TWO |
| 8 | `b08_q32b_b110.ced` | 32b | LaLiga Hypermotion (code 80): tag in front of the title, and bytes 110-111 from 4226 to 321 |
| 8 | `b08_q32c_b106.ced` | 32c | Roshn Saudi League (code 52): tag in front of the title, and bytes 106-107 from 60 to 61 |
| 9 | `b09_q32e_all_four.ced` | 32e | LaLiga Hypermotion (code 80): all four fields at once (bytes 108-109 from 22 to 952, bytes 110-111 from 4226 to 321, bytes 106-107 from 52 to 61, byte 840 from 7 to 1) |
| 9 | `b09_q13b_other_slot.ced` | 13b | Code 79 (Sky Bet Championship) written on ANOTHER slot, 70 (Sky Bet Playoffs's), titled T13B SAME CODE |

Left out, with the reason: 16, 5b and 33 need a file exported from the game first; 22c has no free Liga BetPlay code to
use; the 366 files of tests 88 to 115 (question 15) stay in their own folder, since each is an unchanged option-file file
and importing them would put 366 teams back to the option file's squads; 19, 15a and 22b have no file (the game offers no
add or swap); 20b was not built (both Guangzhou entries already carry their own squads); 17b has AC MILAN only (SHAKHTAR's own file is refused); the repaired PSIM YOGYAKARTA of question 30 is left out (a refused Saudi code, and it would take two players from AL FATEH). The page also lists the look-only steps of 2a, 4a, 18a, 23a, 24a, 27 and 35 (35 rewritten around squad
lists, since Edit has no player search).

---

## 1. Can a player who is only in a national team's file be added to a club on the same ID?

**Why it matters.** The rule book says club and country share one ID in the game, so a national-team player added to a
club keeps his ID and the health check's first button is *Keep in both teams* ("Never give the club entry a new ID for
this: that makes two players of one man"). That was checked in the files only: 1,264 player IDs are in both a national
team's file and a club's (S. COLEMAN 40283: IRELAND + EVERTON FC). Another 1,174 are in a national team's file only. For
those, nobody has seen the game accept the same ID in a club file. If it does not, every such player a Live Update adds to
a club would make the game refuse that club's file.
*Depends on it:* rule book §4 "The row's commands" (*Keep in both teams*), `pcMay` (a national team's suggested code is
the record he has at his club), database rules §2 link rule 3.

**Example.** Jayson Molumby, game ID 118411: in IRELAND's team file, in no club file. A Live Update added him to WEST
BROMWICH ALBION with the same ID.

**Test 1a: same ID in both teams**
1. In the studio, Health check → Game IDs → *Players the game has in another team's file*: on Molumby's row at West
   Bromwich Albion press **Keep in both teams**. Leave every other West Bromwich Albion player the game doesn't have
   out of the test (remove them, or leave *Also write players no game file has* unticked so the export leaves them out).
2. Change one visible thing on his West Bromwich Albion entry only, for example his shirt name or one rating, so you can
   tell later whose data the game shows.
3. Import / Export → Summary: check the notes do not list him as "left out, no game file has him". Export *Changes
   only*. It should contain West Bromwich Albion's team file and not IRELAND's.
4. In the game, Import Team: only West Bromwich Albion's file, with *Apply player and squad data* on.
5. Look at: whether the import is accepted; West Bromwich Albion's player list (is he there, with the changed detail?);
   IRELAND's player list (is he still there, and does it show the changed detail too?).

| The game shows | What it means for the app |
|---|---|
| Import accepted; he is in both teams; the change shows in both | The rule holds for national-only players too. *Keep in both teams* is right; nothing to change. Record it as tested. |
| Import accepted; he is at the club but gone from IRELAND | The game moved him. *Keep in both teams* must not be offered for a national-only player: the national team's file has to be written again after the club's, or the row needs another fix. Test importing IRELAND's file afterwards. |
| Import accepted; he is in both, but the change shows at the club only | Club and country are separate records after all. The rule "two records with the same game ID" needs rewording and test 1b decides how to add such players. |
| Import refused ("This data includes players who cannot be imported") | A national-only ID cannot be written into a club file. The row must stop offering *Keep in both teams* when no club file holds the ID, and the club entry needs a free ID (test 1b). Note the exact message. |

**Test 1b: the club entry on an ID of its own** (run it later, or at once if 1a is refused)
1. Restore the snapshot. On Molumby's West Bromwich Albion entry take the ID off and give him a free one: Game codes →
   Players → *Players with no Codes* → *Give him a code* → Apply.
2. Export *Changes only*, import West Bromwich Albion's file.
3. Look at: West Bromwich Albion and IRELAND both list a J. MOLUMBY; are they two different players (edit one in the
   game: does the other change)? Does the club one carry the replaced player's face (question 3)?

| The game shows | What it means for the app |
|---|---|
| Two separate players, one per team | A copy on its own ID works but doubles the man, as the rule book says. Use it only if 1a fails; say so on the row. |
| Import refused | Neither way works for a national-only player; he can only join a club by being made in the game's Edit first (question 5). |

**Result:** 21 November 2026, the user, First install export of 21:54 (`WEPES_full_2026-11-21_1754`): Jayson Molumby
appeared in both WEST BROMWICH ALBION and IRELAND on the same ID, 118411. Test 1a holds: a national-only player can join
a club on his own ID. Not noted: whether a change made at the club shows in IRELAND too. Test 1b was not run.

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

**Result:**

---

## 3. Does a player who takes over another player's ID keep that player's face and look?

**Why it matters.** Import Team never creates a player, so a new player gets into the game by taking over the ID of a
player the game has and no squad uses (Game codes → Players). The rule book states that the export writes his name, age,
height, position, ratings and nationality over that record and that "the look stays the replaced player's until edited in
the game". That is how the file is written; nobody has looked at the result in the game. The README still says something
else ("their appearance is copied from a template player").
*Depends on it:* rule book §4 "Player codes" (`pcGive`, `pcPlanMake`: the order of suggested codes, same position first),
and what the studio should tell the user to do in the game after an import.

**Test**
1. In the studio, pick a team with a player under *Players with no game ID* and give him a free code two ways, on two
   different players: (a) a free player of the team the game has at the same code; (b) a free player of a team deleted
   from the studio (*Free codes* → Players). Note each replaced player's name, team and what he looks like in the game
   before importing.
2. Export *Changes only*, import that team's file.
3. Look at, for each new player: name, shirt name, age, height, position, ratings, nationality (the new player's?); face,
   hair, skin, build, boots (the replaced player's?); the name the commentary and the line-up screen use.
4. For (b): open the deleted team in the game (the game still has it). Is the replaced player still listed there too?

| The game shows | What it means for the app |
|---|---|
| New details, old look | As the rule book says. Add a note to the export's notes and CHANGES.txt: "edit the look of these players in the game", with the list. Correct the README line. |
| New details and a neutral or default look | Better than assumed; drop "the look stays the replaced player's" and the same-position preference matters less. |
| Some details stay the old player's (name, nationality, age) | The team file does not carry everything. List which fields the game ignores; the studio must say they are set in the game's Edit. |
| (b): he is now listed in both the new team and the deleted team | A free code from a team the game still has behaves like question 2. Codes of deleted teams are then free only after that team's slot is overwritten; `pcPlanMake` should prefer the other sources. |
| Import refused | Taking over a code does not work for that kind of code; note which of (a) or (b). |

**Result:**

---

## 4. Is a team slot's second file really imported, and in which order?

**Why it matters.** The option file has two files for 29 team slots, 9 of them with different squads and some for a
different club (Sheriff / Le Mans at 4240, Jobazavar / Charlotte at 4040). The studio assumes the numbered parts
(WEPES/1 … 7) are imported in order, so the later part's file is what the game ends with: it builds the team from that
file, writes both files with the same data, and counts the 33 player IDs that only the other file lists as "in the game"
(free codes to take over), because "the game imported both files".
*Depends on it:* database rules §5.4 (`ofPart`, last one wins) and §6.2, rule book §4 "A team slot's second file gets the
same squad as its first" and "Player codes" (`t.of.copies`, 16,775 IDs against 16,742).

**Test 4a: the installed option file, nothing to export**
1. In the game, open the teams at slots 4240 and 4040. Which club is there: Le Mans or Sheriff, Charlotte or Jobazavar?
2. In the studio, Game codes → Players → *All player codes*: find two or three players that only the earlier file lists
   (Sheriff's or Jobazavar's). In the game, search for them by name (Edit → Players, or the transfer search).
3. Look at: whether a player of that name exists, and which team he is listed in or whether he is a free agent.

**Test 4b: the order**
1. Import the two files of one slot ticked together in one go, from a USB that keeps the option file's folders. Which
   club does the game show? Repeat with the two files copied into one folder.

| The game shows | What it means for the app |
|---|---|
| The later part's club at both slots; the earlier file's players exist under their names | As assumed. Both files were imported, the later one last. Record it as tested. |
| The later part's club; the earlier file's players do not exist under those names | The earlier file was skipped or refused. Its 33 player IDs are not known to be in the game: stop counting second-file-only players as free codes (`pcFileList`). |
| The earlier part's club | The order is not 1 … 7. The build takes the wrong file for these slots; `ofPart` must follow the order found in 4b. |
| 4b: the result changes with the folder layout | Import order follows the folders or file names; write the order into the rules. |

**Test 4c: does the game need the second file at all?** (asked 2026-11-22)

Why: the studio writes both files of a slot with the same data, so the export carries 29 team files more than there are
teams, and *Don't write a team's second team file* (`settings.ofNoSecond`, off) stays off until this is known. The 29
second files come from the option file itself, in three kinds:
- **A second Russian league (16):** `11. Tinkoff Russian Super/Ted/rus_*.ted` and a later set
  `15. Swiss League/11. Tinkoff Russian Super Liga JL/Ted/rus_*_jackliee.ted` (Akhmat Grozny, Arsenal Tula, CSKA Moskva,
  Dinamo Moskva, Khimki, Krasnodar, Lokomotiv Moskva, Rostov, Rotor Volgograd, Rubin Kazan, Sochi, Spartak Moskva, Tambov,
  Ufa, Ural, Zenit).
- **A file left in another league's folder (5):** Charlotte (`ame_jobazavar` / `mls_charlotte`), Inter Miami
  (`ame_imiami` / `mls_miami`), Schalke 04 (`oeu_schalke` / `ger_schalke`), Atlético Huila (`col_ahuila` /
  `ame_huila`), Le Mans (`oeu_sheriff` / `fra1_lemans`).
- **An old and a new file in one folder (8):** Atlético Mineiro, Vila Nova, Caracas, Nacional, Jeonbuk, Melbourne
  Victory, Suwon Samsung Bluewings, Republic of Korea.

Steps (one team of each kind, for example Zenit, Schalke 04 and Vila Nova):
1. Edit the three teams in the studio (one player's rating is enough). Tick *Don't write a team's second team file*,
   export *Changes only* and check the export has one team file for each of them and CHANGES.txt lists their second files
   to delete.
2. Import only those three team files. In the game, look at the three teams: the edit, the squad, the name, the emblem
   and kit, and whether they are still in their league and cup.
3. Then, on a copy of the installed USB folder, delete the three second files and import the whole folder again (or the
   files of those three leagues). Look again: same teams, same squads, no import errors.
4. Repeat 2 and 3 for Charlotte (the second file is another club, Jobazavar): do the players only `ame_jobazavar.ted`
   lists still exist in the game (search them by name)?

| The game shows | What it means for the app |
|---|---|
| All three teams right with only the main file, and nothing lost after deleting the second files | The second file isn't needed. Turn *Don't write a team's second team file* on by default, and say so in the rule book. |
| Right with only the main file, but Charlotte's Jobazavar-only players are gone after deleting `ame_jobazavar.ted` | Only a second file for the same club can go. Keep writing a second file that is another club's, or stop counting its players as in the game (`pcFileList`). |
| A team comes out wrong (old squad, old name, out of its league) with only the main file | The game still reads the second file. Keep writing both files with the same data (as now), and keep the option off. |

**Result:**

---

## 5. Does Import Team accept a player ID the game has but no team file lists?

**Why it matters.** PS5 tests 2 and 6 showed the game refuses a team file that lists a player it does not have, and the
refused player in test 6 had an edit ID the studio made up. So both exports leave out every player no game file has. The
option *Also write players no game file has* exists for "IDs the game already has, such as unregistered players", and
the rule book says "new players are made in the game first (Edit), then written by their IDs". Neither has been tried:
whether the game accepts a real ID it has outside every team file, and which ID it gives a player made in Edit.
*Depends on it:* rule book §4 "Import Team only changes players the game has" (`settings.ofNewPlayers`,
`E.parts.newPlayers`), the health check's level for "Players no game file has", and the 25 players a Live Update of
West Bromwich Albion brought in with eFootball's IDs.

**Test 5a: a real ID outside every team file**
1. In the studio, find a player under *Players the game has in another team's file* / "no game file has him" whose ID
   came from eFootball and who was already in PES 2021 in 2020 (an older player, now at a team whose option-file file
   does not list him). Make him the only such player in his team: the squad otherwise as the option file has it, 18 or
   more players.
2. Tick *Also write players no game file has* (Import / Export → Export Option File → Options). Export *Changes only*,
   import that one team file.
3. Look at: accepted or refused; if accepted, is he the right man (name, look) and where was he before?

**Test 5b: a player made in the game**
1. In the game, Edit → make a new player and register him at a team. Export that team (Export Team) to the USB.
2. In the studio, Import / Export → Import files: add that team file to Review and read the new player's game ID.
3. Change his name in the studio, export the team, import it, and look at whether the game accepts it and shows the
   change.

| The game shows | What it means for the app |
|---|---|
| 5a accepted, right player | The option does what it says. A player whose own record the game has outside the files can be written by his ID; the health check can offer "Use his own ID" for him. |
| 5a refused | A real ID no file lists is no better than a made-up one. Remove the option, or say on it that it only works for players made in the game's Edit. |
| 5a accepted, but a different man is under that ID | eFootball's IDs and the game's are not the same list for him; never write a source's ID without a game file confirming it (as the rule book already does by default). |
| 5b: the game's ID is in the edit range (bit 30 or 31) and the re-import is accepted | "Make him in the game first, then write by ID" works. Write the range the game used into the rule book; the studio could list "players to create in the game" in its notes. |
| 5b: the re-import is refused, or the ID changes between exports | Players made in Edit cannot be addressed from a file; drop that advice from the rule book. |

**Result:**

---

## 6. What is the smallest squad Import Team accepts?

**Why it matters.** Two rules meet here. "A playable squad needs 15 or more" (under 15 is the health check's "too few"),
and "a squad has no gaps: places 1–18 are the matchday squad, and a gap there makes Import Team refuse the file". A squad
of 15, 16 or 17 has empty places inside 1–18. The tested files (PS5 tests 5 and 6) all had 18 or more. It is not known
whether a squad under 18 is refused, and "one goalkeeper is acceptable in the game" has no test behind it either.
*Depends on it:* rule book §4 "Squads" (the "too few" level and number in `healthIssues`), and the export, which drops
players no game file has and closes the squad around them, so a squad can fall under 18 without the user removing anyone.

**Test**
1. Pick a team you do not use (a fictional league's). Take a snapshot. Remove players so it has exactly 17, with one
   goalkeeper. Export *Changes only*, import the one file.
2. If accepted, repeat with 15, then with 11.
3. Look at: accepted or refused and the exact message; whether the team can be picked for a match.

| The game shows | What it means for the app |
|---|---|
| 17 refused | The floor is 18. "Too few" becomes under 18 and a must-fix; the export must warn when dropping players takes a squad under 18. |
| 17 and 15 accepted, 11 refused | The rule holds as written. Record it as tested. |
| All accepted, but the team cannot be picked for a match under some number | Import and playing have different floors; show both in the health check. |
| One goalkeeper accepted and playable | As the rule book says; record it as tested. |

**Result:**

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

**Result:**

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

**Result:**

---

## 9. Two images with one file name: which one does the game keep?

**Why it matters.** The game keeps imported images by name. The rule book says that when two images of the option file
share a file name the game "would take whichever it imported last", so an image put in a slot gets a new name if its own
name is shared. The order is assumed, and so is whether the two folders matter at all.
*Depends on it:* rule book §4 "An option-file image put in a slot keeps its own file name and place" (`useOwn`,
`imgBase` in `ofPlan`), and the import rule "when two files share a name, the copy nearest the team file is used".

**Test**
1. Make two different pictures of the same size with the same file name (two crests, 256 × 256), in two team folders of
   a test export, each named by its own team's file. The simplest way: export two teams, then replace one team's crest
   file with a different picture renamed to the other team's crest name, and point both team files at that name in the
   studio.
2. Import both team files and the images in one go. Look at both teams' crests.
3. Look at Import Images' free space for Team Emblems before and after: did the two files take one space or two?

| The game shows | What it means for the app |
|---|---|
| Both teams show the same picture; one space used | One image per name, whatever the folder: the rule holds. Note which of the two won (folder order, or the last listed). |
| Each team shows its own picture | The game keeps the folder with the name. Shared names are safe, the renaming in `ofPlan` is not needed, and the image space count must count paths, not names. |
| The second image is refused | Shared names block an import; the connection check should stop the export. |

**Result:**

---

## 10. A player moved from one club to another: which files must be imported, and in which order?

**Why it matters.** *Move to this team* (Health check → *Players the game has in another team's file*) takes a player
out of his old club's squad and writes him into the new club's file on his own ID. The export then has two changed
files: the old club's without him, the new club's with him. The studio assumes the game transfers him when it reads the
new club's file. The first test says otherwise.
*Depends on it:* rule book §4 "The row's commands" (*Move to this team*), `ACT.pfReplace`, the export notes.

**First result (21 November 2026, the user, export `WEPES_full_2026-11-21_1754`).** Five players moved to WEST BROMWICH
ALBION with *Move to this team* showed in the game as placeholders with no name and no data: Max O'Leary 109547 (from
BRISTOL CITY), Matt Ingram 111117 (OXFORD UNITED), Nathaniel Phillips 126078 (DERBY COUNTY), Conor Townsend 59780
(IPSWICH TOWN), Mikey Johnston 121421 (CELTIC). The files were checked afterwards and are right: West Bromwich Albion's
exported file holds all five with full records (name, age, height, position), and none of the other 677 exported team
files lists any of the five IDs. In the same file, the players on IDs West Bromwich Albion already had, and Molumby (in
IRELAND's file only), came out fine. So the five differ in one thing only: before the import the game had each of them
registered at **another club**.
The whole export was imported (the user, the same day), so the old clubs' files went in as well as West Bromwich
Albion's. That rules out "only the new club's file was imported". What it points to: at least Celtic's file is in an
earlier part (WEPES/2) than West Bromwich Albion's (WEPES/5), so where the parts were imported in order, the game read
the old club's file **without** the player first and the new club's file **with** him afterwards, and still showed a
placeholder. The likely rule is that a player dropped from his club by an import is no longer there for another club's
file to list, which fits the tested fact that the game never creates a player from a team file. If so, the new club's
file has to be read **before** the old club's. Not recorded: the order the game read the files within one part.

**Test 10a: the new club first** (the one that decides)
1. Put the game back: import the option file's own files for the six teams (West Bromwich Albion, Bristol City, Oxford
   United, Derby County, Ipswich Town, Celtic), so the five are at their old clubs again.
2. From the export, import West Bromwich Albion's file **alone**. Look at the five there, and at their old clubs.
3. Then import the five old clubs' files from the export. Look at both sides again.

**Test 10b: the old clubs first** (repeats the first result on purpose)
1. Put the game back as in 10a.
2. Import the five old clubs' files from the export first; look: are the five gone from those teams?
3. Then West Bromwich Albion's file alone. Look at the five.

**Test 10c: all together**
1. Put the game back. Tick all six files in one Import Team and import. Look at the five, and note the order the game
   lists the files in.

| The game shows | What it means for the app |
|---|---|
| 10a: the five show correctly at West Bromwich Albion, and stay correct after the old clubs' files | The new club's file must be read before the old club's. The export has to arrange that: name the files to import first in the notes and CHANGES.txt, and for a First install put a moved player's new team in an earlier part than his old one, or write the move in two steps. |
| 10a: placeholders even with the new club first | Import Team never moves a player between clubs. See the last row. |
| 10b: placeholders again | Confirms the first result: once the old club's file has dropped him, the new club's file cannot bring him back. |
| 10c: correct when all are ticked together | The game sorts it out in one run: only a partial import breaks it. Say so in the notes: "import these files together". |
| Placeholders in every order | Import Team never moves a player between clubs. *Move to this team* must not keep his ID: he needs a free ID at the new club (a copy), and his old record stays where it was. |

**Result:**

---

## 11. Why were the teams put in place of MLS teams all rejected?

**Why it matters.** Game codes lets a team take the code of any team the game has, so a league's teams can be replaced
by others. The user tried it on MLS (reported 22 November 2026): every team file was rejected. The user's guess is that
not every team can replace any team of a league, and doubts that the players' taken-over IDs are the cause.
*Depends on it:* rule book §4 "Game codes" (which codes are offered as available), `pcPlanMake` (which player IDs are
offered), and whether *Allocate free IDs* may use IDs that only a slot's second file lists.

**What is not known yet.** The exact message, which teams replaced which, and the files themselves: they are not in the
test project or in the exports on this computer. The message decides between the two known causes:

| Message | Known cause (PS5 tests, 19 November) |
|---|---|
| "…the team to import data to does not exist…" | The file's team code is one the game doesn't have. |
| "This data includes players who cannot be imported" | A gap in squad places 1 to 18, or a player ID the game doesn't have. |

Things that make MLS a special case in the 2026-27 option file, to check against the files: MLS is not in PES 2021, so
its teams sit on other teams' codes; CHARLOTTE's code 4040 has a second file for another club (Jobazavar), and
*Allocate free IDs* may hand out IDs that only such a second file lists (question 4: are those players in the game at
all?).

**Test**
1. Repeat it with **one** MLS team. Before exporting, note in the studio: the team's code, and for each player whether
   his ID is his own, taken over from the same team, or taken over from another team (Game codes → Players).
2. Export with *Save on this computer*, import the one file, and write down the exact message.
3. If it is the players message: give every player an ID taken over from the **same** team's own players only, export
   and import again.

| The game shows | What it means for the app |
|---|---|
| Team message | The code offered is not one the game has for that league: Game codes must stop offering it. |
| Players message; accepted once all IDs come from the team's own players | Some taken-over IDs are not in the game (second-file players, or players of teams no longer installed). `pcPlanMake` must not offer them. |
| Players message even then | Something else in the squad: compare the file with the option file's own file for that code. |

**Result:**

---

## 12. Team IDs: can any team file go onto any team code the game has?

**Why it matters.** Game codes lets a team of the project take the code of any team the game has, and the export then
writes that team's file with the new code. Known so far: a code the game doesn't have is refused ("…the team to import
data to does not exist…", 19 November). Not known: whether every code the game has takes any team, or whether a code is
tied to something (its league, its kind: club or national, licensed or not). The MLS report (question 11) suggests
some replacements are refused.
*Depends on it:* rule book §4 "Game codes" (which codes are offered as available, *Allocate a slot*), `codePlaced`.

**Tests** (one team file each; ask for the files to be built, as for the run of 22 November)
- **12a** A club's squad written under the code of another club **in the same league**.
- **12b** The same squad under the code of a club in **another league**.
- **12c** The same squad under the code of a team in **Other Teams**, and one under an **MLS** team's code.
- **12d** A club's squad under a **national team's** code.
For each: accepted or refused and the exact message; which name, crest and players the team at that code shows; and
whether the club still exists at its own code too (one squad in two places?).

| The game shows | What it means for the app |
|---|---|
| All accepted; the team at that code becomes the new club | Any code the game has can be taken. Game codes is right as it is. |
| 12a accepted, 12b or 12c refused | A code is tied to its league or group. Game codes must offer only codes of the team's own league, or say which are safe. |
| 12d refused | Club and national codes are separate; never offer one for the other. |
| Accepted, but the players are also still at the old code | The same player IDs in two team files: the last file read takes them (tests 1 and 6), so the old code must be given another squad in the same export. |

**Result:**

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

**Result (13c):** withdrawn. The results recorded on 24 November 2026 are not trusted (the user, 24 November: "I don't trust the
tests I did … after t60 … I'll have to test them again"). They are in the git history of this file (commit fb2b056) for
comparison only; nothing in the studio rests on them.
The two pairs read from the game's own export that day stay: KONAMI Cup (code 47, slot 37) and KONAMI League (code 99,
slot 86).

---

## 14. Teams within competitions: what decides which league or cup a team is in?

**Why it matters.** The studio shows every team in a league and lets a team be moved to another league or added to a
cup. Nothing in a team file or a competition file is known to carry that: a team file has its own code, a competition
file its title, emblem, code and slot. If the game places a team by its **code** alone, a team can only change league
by taking a code that belongs to that league (question 12), and "move to another league" in the studio changes nothing
in the game. (Fixed 2026-11-22: the three pools the studio called "Others European", "Others America" and "Other Asian
teams" now carry the game's names, Other Teams (Europe), Other Teams (Latin America) and Other Teams (Asia); a project
still on an old name is renamed when it opens.)
*Depends on it:* rule book §5 "Teams, competitions and seasons", the health check's "Teams without a league" and "Put in
league…", `slotComp`, `inGameComp`, and what the Overview shows as a team's league.

**Tests**
- **14a** No file needed: pick three teams the studio shows in a league other than the game's (for example West Bromwich
  Albion, which the project has in the Premier League while its file sits with the Championship's). Where does the game
  list each?
- **14b** A team's file from league A imported unchanged apart from its name: is it still listed under the same league
  in the game? (It should be: this is the baseline.)
- **14c** With question 12's files: after a club takes a code in another league, which league lists it, and does the
  league's table and fixture list include it?
- **14d** A cup: do its participants change with anything imported, or are they always taken from the leagues by the
  game?

| The game shows | What it means for the app |
|---|---|
| A team is always listed where its code belongs | League membership is the code. The studio must show the game's league for each code and offer "move to a league" only as "take a free code of that league". |
| Something in a file moves a team between leagues | Find the field (compare the team's file before and after an in-game move) and write it. |
| Cups always follow the leagues | A cup's team list in the studio is information only; say so and never export it. |

**Result:**

---

## 15. Can a competition take more teams than it has, and how many?

**Why it matters.** The user wants to add teams to competitions (asked 2026-11-22). Question 14 found that a league is
the set of team codes the game gives it, and no team or competition file carries a team list. So a file alone can't add
a team to a league: either the game's own Edit (Competition Structure) can, or a league's size is fixed and a new club
can only take the code of a team that leaves. The studio lets a project put any number of teams in a competition and
does not check this against the game.
*Depends on it:* rule book §5 "Teams, competitions and seasons", the Summary's "moves to make in the game's Competition
Structure" (`slotGuideHTML`), Game codes → *Allocate a slot*, and question 14d (cups).

**Test 15a: what Edit allows** (no file needed)
1. Edit → Competition Structure (or the menu where teams are moved between leagues). Pick a league with 20 clubs (Premier
   League) and one with fewer (Swiss League, 10).
2. Try to add a team from Other Teams (Europe) without taking one out. Does the game offer an empty place, or only a swap?
3. Note for each league tried: the number of places, whether it changes, and the exact message if refused.

**Test 15b: a bigger league plays**
If 15a lets a league grow: add one or two teams, then start a League mode (or Master League) with that league. Do the
fixtures include the new teams, and is the number of rounds right?

**Test 15c: cups and continental competitions**
1. In Competition Structure, open a cup or the Champions League / AFC Champions League. Can a team be added or swapped in
   (for example a club from Other Teams (Asia) into the AFC Champions League)?
2. If it can: how many places does it have, and does the draw use the new team?

**Test 15d: does the change survive a team file import**
After 15a or 15c moved or added a team, import that team's file (Changes only, unchanged otherwise). Is it still in the
competition it was moved to, or back where its code belongs?

| The game shows | What it means for the app |
|---|---|
| A league or cup has a fixed number of places; only swaps are possible | A competition can only take a new team in place of another. The studio should warn when a competition has more teams than the game's places, and offer "swap with" instead of "add". Record each league's size in the rule book. |
| Edit lets a league grow, up to some number | Record the limit per league (and the overall limit); the health check counts teams per competition against it, and the Summary lists the moves to make in Competition Structure. |
| 15d: an import puts the team back under its code's league | Moves made in Edit are undone by importing that team's file: the Summary must say to redo them after each import, or to import before moving. |
| Cups take teams in Edit, leagues don't (or the other way round) | Write the two rules separately; 14d's answer follows. |

**Note (24 November 2026):** test 15a's "Competition Structure" steps above were written without checking the game's
menus; the user says the game has no add or swap option there. That is not a test of the question: it stays open.

**Test run of 24 November 2026, tests 88 to 115 (the user's design: up to 31 teams per competition, existing teams only).**
366 team files in `D:\PES21-local-test\final-exports\game-tests-31-teams\WEPES`, one test number per competition
(every league or group of the game with fewer than 31 teams, and the studio's ADNOC Pro League), enough files to bring
each to 31. Each file is the option file's own file of an existing team, unchanged, on its own code: the four ADNOC
clubs with codes of their own (AL AIN, AL WAHDA, SHABAB AL AHLI DUBAI, SHARJAH), then Other Teams (Europe) and (Latin
America) clubs; BRI Super League clubs for ADNOC Pro League. No team of tests 1 to 87 is used. The user imports them one
at a time and records each on the page `docs/game-test-run-31-teams.html` (published as "Up to 31 teams: tests").

---

## 16. Can the game's "unregistered players" be used as new players from a team file, and how many are there?

**Why it matters.** A team file that lists a player the game doesn't have is refused (tests 2 and 6: a made-up ID), so
the studio leaves out every new player it makes. The game has more than 150 "unregistered players": records it has but
that no team lists, made to be filled in. If a team file can write a new player's name, ratings and position over one of
them by its ID, those are the codes new players (created in the studio, signed from a Live Update, youth players) can
take. Nobody knows their IDs yet, or what the game keeps of the record (face, look, nationality) when a file writes it.
*Depends on it:* the option *Also write players no game file has* (`settings.ofNewPlayers`, `E.parts.newPlayers`), the
created-player ID range in database rules (0x40080000–0x400EFFFF, never confirmed in the game), Game codes → Players
(*Allocate free IDs*, `pcFileList`) and the health check's "Players no game file has". Question 5b asks the same for a
player made in Edit; this is the game's own pool.

**Test 16a: find their IDs and how many there are** (no file needed to start)
1. In the game, Edit → Players: count the unregistered players (or note how many pages, and how many on one).
2. Register three of them at one club with free squad places (Edit → Transfers), for example the first, the 50th and the
   last in the list. Export that team (Edit → Data Management → Export Team) to the USB.
3. In the studio, Import / Export → Import files: add the exported team file and read the three players' game IDs in
   Review. Are they in a range (consecutive, or a fixed step), so the whole pool can be worked out from three?
4. Note the three players' names and looks as the game shows them, before anything is changed.

**Test 16b: write over one from a team file**
1. In the studio, give one of the three a new name, position, ratings and nationality (make him a new player on that ID:
   Game codes → Players, or the player editor). Tick *Also write players no game file has*.
2. Export *Changes only*, import that team file with *Apply player and squad data*.
3. Look at: accepted or refused; his name, ratings, position, nationality, and his face and build (the file's or the
   unregistered player's own).

**Test 16c: one that was never registered in the game**
1. From 16a's range, take an ID of an unregistered player that is still in no team. In the studio, make a new player on
   that ID at another club (squad of 18 or more otherwise unchanged), with *Also write players no game file has* ticked.
2. Export *Changes only*, import that one team file. Accepted? Is he gone from the unregistered list afterwards?

**Test 16d: many at once**
If 16c works: put ten new players on ten unregistered IDs across two teams, export and import together. All accepted,
all shown? Does removing one from his team later (a re-import without him) send him back to the unregistered list?

| The game shows | What it means for the app |
|---|---|
| 16a: the IDs form a range | Write the range (and the count) into the rule book and database rules; the studio keeps it as a pool and gives new players free IDs from it (*Allocate free IDs*), marking each as taken. |
| 16b/16c accepted, the file's name and ratings shown | Unregistered players can be filled from a team file. New players stop being left out: they are written on a free unregistered ID, and *Also write players no game file has* can be on for those IDs. |
| Accepted, but face and build stay the unregistered player's | The look can't come from the file; the notes say to set the face in Edit after importing. |
| 16c refused, 16b accepted | Only a player first registered at a team in the game can be written; the steps for each new player are "register him in Edit, export, then write by ID" (as 5b). |
| All refused | The pool can't be used from files; new players are made in Edit only, and the option's text must say so. |
| 16d: a player dropped from a team stays filled, in no team | Freed IDs are not empty again: the pool shrinks with every use, and the studio must count what's left. |

**Result:**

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

**Result:**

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

**Result:**

---

## 19. Which cups accept teams, and can one team play in several cups?

**Why it matters.** The studio lets a team be ticked into any cup (*Change competition* → Cups, and Competitions → *Add or
remove teams* for a cup), and keeps a cup's participant list. No game file carries that list: a competition file holds its
code, slot, title and emblem only (22 November). So ticking a cup changes nothing in the game unless the game's own Edit
can do it, and the rule book's top rule says the app must not accept what the game doesn't do. The project has 46 cups of
several kinds: domestic cups (Emirates FA Cup, Copa del Rey), super cups (DFL-Supercup, The FA Community Shield),
continental club cups (UEFA Champions League, CONMEBOL Libertadores, AFC Champions League), national-team cups (Copa
América, AFC Asian Cup, FIFA World Cup) and play-offs (Sky Bet Playoffs).
*Depends on it:* the Cups part of *Change competition* and of *Add or remove teams* (`compAddTeam`, `compRemoveTeam`,
`c.teams`), `cupParticipants`, the cup lists Live Update fills, and questions 14d and 15c.

**Test 19a: which cups take a team** (no file needed). In Edit → Competition Structure (or wherever the game lets a cup's
teams be chosen), for one cup of each kind above:
1. Can a team be added, swapped in, or taken out? Note the exact menu, and any message.
2. Does the cup's list come from its league (a domestic cup, play-offs) and change only when the league does?

**Test 19b: one team in several cups**
1. Pick a club that plays in its domestic cup (for example a Premier League club in the Emirates FA Cup). Add it to a
   continental club cup it isn't in (UEFA Europa League), if 19a allows.
2. Then try a second domestic cup of another country (Copa del Rey).
3. Look at: accepted or refused for each, and whether the team then shows in both cups' lists and fixtures.

**Test 19c: does an import change a cup's teams?** After 19a or 19b changed a cup, import one of its teams' files
(Changes only, unchanged otherwise). Is the cup's list as you left it?

| The game shows | What it means for the app |
|---|---|
| 19a: no cup's teams can be chosen | Cup lists are the game's. The app stops offering cup ticking (top rule) and shows each cup's teams as information only. |
| 19a: only some kinds can be chosen | The app offers ticking only for those kinds, and says for the others that the game decides. |
| 19b: one team in two cups is accepted (or refused) | The app allows (or refuses) a team in more than one cup, by the kinds tested. |
| A cup's list follows its league | Those cups are filled from their league in the app, never ticked by hand. |
| 19c: an import resets the cup | Changes made in Edit are undone by importing: the app says to import first and set cups afterwards, or doesn't offer them. |

**Result:**

---

## 20. A club in a league and in the AFC Champions League: which entry plays, and can both carry its squad?

**Why it matters.** In PES 2021 the AFC Champions League is its own group of 32 team codes, so a club that plays in a league
and in the AFC Champions League is two teams in the game: GUANGZHOU EVERGRANDE at code 310 (CFA Super League) and at 65846
(AFC group), and since 22 November AL HILAL at 67025 (AFC group, licensed) and Al Hilal Saudi Football Club at 2473 (Roshn
Saudi League, on an MLS code). The option file gives the two Guangzhou squads different player IDs. Test 54 showed one squad
written under two codes ends at the code read last, the other keeping 11 players. The health check now offers *Copy onto
the other* (Similarly named teams): the same squad written onto the other entry under that entry's own player IDs, its
images replaced, to keep both in step. Not known: which entry the game's AFC Champions League plays with, and whether two
entries carrying the same men under different IDs work.
*Depends on it:* Health check → Team details → *Similarly named teams* → *Copy onto the other*, "Same player in two teams",
and questions 14d and 19 (cups).

**Test 20a: which entry plays in the AFC Champions League** (no copy needed)
1. Rename one player in each Guangzhou entry: "T20 LEAGUE" at code 310, "T20 AFC" at 65846. Export *Changes only*, import.
2. Start a competition that includes the AFC Champions League (or play an AFC Champions League match in exhibition, if it
   can be picked there). Whose squad does Guangzhou field: the one with T20 LEAGUE or with T20 AFC?

**Test 20b: the same squad on both entries, different IDs**
1. In the studio, *Copy onto the other* from Al Hilal Saudi Football Club onto AL HILAL (the newer onto the older). Export
   *Changes only* and import both team files together.
2. Look at: both squads complete? The same players' names in both, each with the ratings the studio gave? A look at two
   or three of them (face, build: the copy takes over the old entry's records, so question 3 applies).

**Test 20c: one entry changed, the other not**
Change one rating at one entry only, export, import that one file. Does the other entry change too?

| The game shows | What it means for the app |
|---|---|
| 20a: the AFC Champions League plays with the AFC group entry | Keep both entries; the AFC entry is what the cup shows. *Copy onto the other* keeps them in step. |
| 20a: it plays with the league club | The AFC group entry is not used by the cup; the app should say so and stop asking to keep it in step. |
| 20b: both squads complete, two separate records per man | The copy works. Record it as tested; the copy can be offered as a default fix. |
| 20b: one squad short (11 left) or players missing | The copy is not enough (the game ties a man to one ID after all); the app stops offering it. |
| 20c: the other entry changes too | The two entries are linked in the game; the app must write both together. |

**Result:**

---

## 21. Does the game read files from the export's competition and team folders?

**Why it matters.** Since 23 November 2026 every export puts its files in folders by competition and team (rule book, "Every
export uses one folder layout"). For example: `WEPES/7/51 Roshn Saudi League/2473 Al Hilal Saudi Football Club/images/kits/`
for Export Option File, or `WEPES/51 Roshn Saudi League/2473 …/images/kits/` for Partial Export. Your option file imports
well from its own nested folders (`WEPES/4/24. MLS/Images/CHIGAGO FIRE/Kits/`, five levels below the USB), so the game
probably reads every level. Not known: whether it reads files up to six levels deep, and folder names with letters such as
"é" or spaces, in Import Team, Import Competition and Import Images.
*Depends on it:* the folder layout of Export Option File, Partial Export and the update file.

**Test 21a: one team and one competition in the new layout**
1. Export a *Partial Export* of one competition with two or three teams (crest, kits). Copy its `WEPES` folder to the USB.
2. In Edit → Data Management → Import/Export: does *Import Team* list the team files? *Import Competition* the competition
   file? *Import Images* the crests and kits (each type in its own list)? Import them all.
3. Look at: the teams show their crest and kits, and the competition its logo.

**Test 21b: the deepest folder and non-English letters**
Rename one team's folder to include "é" (for example `2473 Al Hilal é`) and export again. Do its files still import?

| The game shows | What it means for the app |
|---|---|
| Every file is listed and imports; crests and kits show | The layout works; record it as tested. |
| Files below a certain depth are not listed | The layout must be flatter: images go up a level (for example `<team>/<type>/`), or the team folders go. |
| A folder with "é" or a space hides its files | Folder names are written in plain ASCII (the code stays first). |

**Result:** **the game does not care about folders** (the user, 2026-11-26, from importing a downloaded league with its own folders: `teds/`, `Competencias/`, one folder per team with spaces in the names). It lists every file of the type being imported wherever it is under `WEPES`, and one type of file is imported in bulk each time (teams, then competitions, then each kind of image). 21b's "é" in a folder name was not tried.

---

## 22. Can a team be added to Liga BetPlay?

**Why it matters.** Question 15, tried on one league. The studio puts a club in the league its team code belongs to
(question 14: the code decides), and a league's codes come from the studio's list of PES 2021 team codes
(`assets/pes21-teams.json`, from PES Master). That list gives Liga BetPlay 18 codes, all held, so the studio can't add a
team to it now. The option file has 20 team files in its Liga BetPlay folder: the 18, plus 1257 AMÉRICA DE CALI and 2285
JUNIOR, two codes the list doesn't have at all. So either the game's Liga BetPlay has more places than the list says, or
a league can take a team some other way.
*Depends on it:* whether the studio may offer "add to Liga BetPlay" (and to any league) beyond its codes, how many teams
a league may hold, and where AMÉRICA DE CALI and JUNIOR belong.

**Test 22a: Liga BetPlay as the game has it** (no file needed)
1. Edit → Competition Structure (or Edit → Teams) → Liga BetPlay: how many teams are listed? Write their names.
2. Are AMÉRICA DE CALI and JUNIOR among them? If not, where are they (Other Teams (Latin America), team search)?

**Test 22b: add a team in Edit** (no file needed)
1. In Competition Structure, try to add a team from Other Teams (Latin America) to Liga BetPlay without taking one out.
   Does the game offer an empty place, or only a swap? Note the exact message if refused.
2. If it adds the team: start a Liga BetPlay league or exhibition. Is the new team in it, and do the fixtures include it?

**Test 22c: add a team with a team file** (the studio makes the file)
A team file for a club of Other Teams (Latin America), unchanged except that it is put on a code of Liga BetPlay that no
club holds, if 22a shows one (else this test waits). After Import Team: is the club listed in Liga BetPlay?

**Test 22d: does an Edit change survive an import**
After 22b added a team, import that team's own file (unchanged). Is it still in Liga BetPlay?

| The game shows | What it means for the app |
|---|---|
| 22a: 20 teams, AMÉRICA DE CALI and JUNIOR included | The list misses two Liga BetPlay codes: add 1257 and 2285 with this test as the source. |
| 22b: the game adds a team (empty place) | A league can grow in Edit: record how many places, and let the studio offer "add" up to that number, with the move to make in Competition Structure. |
| 22b: only swaps | A league's size is fixed: a new club joins only by taking the code of one that leaves (as now). |
| 22c: the club is listed in Liga BetPlay | A free code of the league places a club there, as question 14 found. |
| 22d: the team is back in its old league | Moves made in Edit are undone by importing that team's file; the studio must say so. |

**Result (test 22a, the user, 23 November 2026):** AMÉRICA DE CALI (1257) and JUNIOR (2285) are already in Liga
BetPlay in the game, although the studio's list of team codes (PES Master's) has no entry for either. So the game's Liga
BetPlay holds 20 clubs, and a league in the game takes its teams by their codes, whatever league the studio files them under
("a fixed league reads the team file code regardless of what league you put it in in the system"). The two codes are added
to `assets/pes21-teams.json` as Liga BetPlay codes, marked as coming from this test. Tests 22b to 22d (can a league take a
team beyond its codes) are still open, with question 15.

---

## 23. Is the FIFA World Cup on the international cup's place (code 34, slot 27)?

**Why it matters.** The game has one international cup with allocated teams, usable as a cup competition (the user,
23 November 2026). The project keeps one World Cup holding every national team, and the option file has a FIFA World Cup
competition file at code 34, slot 27. The studio's own sample of the game's FIFA World Cup file (`WordCup.ced`) is code 34
too. The game finds a competition by its code and slot pair and takes its title and emblem from the file (both tested). So
the World Cup file most likely renames the international cup. Not known: whether that's what the game shows, and whether
the international cup's teams are the national teams.
*Depends on it:* the World Cup rule (one World Cup with every national team, its title and logo changed only for a newer
edition), and whether the World Cup's file must stay at code 34.

**Test 23a: look in the game** (no file needed, with the option file installed)
1. In the competition list (or Edit → Competitions), is there an **International Cup** and a **FIFA World Cup**, or only one
   of them? Where the international cup used to be, which name and emblem show?
2. Open it: which teams can it use? The national teams of every region, or a group of its own?

**Test 23b: the file decides the title** (the studio makes the file)
Export the World Cup's file with a test title (T23 WORLD CUP) and import it. Does the international cup take that title?

| The game shows | What it means for the app |
|---|---|
| Only "FIFA World Cup", where the International Cup was, with the national teams | The World Cup is on the international cup already: code 34 stays the World Cup's, and the studio says so. |
| Both "International Cup" and "FIFA World Cup" | Code 34 is another competition: find the international cup's own code and slot (Game codes) and move the World Cup's file there. |
| 23b: the title changes | A file at code 34 decides the international cup's title and emblem. |

**Result:**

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

**Result:**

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

---

## 25. Which player IDs does the game take from a team file, and can a team file bring a new player on a new ID?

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

**Result:** not run yet. The evidence above says a team file can bring a player on a created ID; the studio stays locked.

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

**Result:** withdrawn. The results recorded on 24 November 2026 are not trusted (the user, 24 November: "I don't trust the
tests I did … after t60 … I'll have to test them again"). They are in the git history of this file (commit fb2b056) for
comparison only; nothing in the studio rests on them.

---

## 27. Where do the game's own cups show, and which teams play them?

**Why it matters.** The option file's cup files (Sydbank Pokalen, code 142, slot 129; Thailand Champions Cup, code 165,
slot 141; Chang FA Cup, 164; Croky Cup, 122 …) only give the game's own cups a title and a logo: they hold no team list, and
their other fields are the game's (rule book "The option file's cup files don't make cups"). Only 9 cups can be picked in
the game; the rest run by themselves. Nobody has looked at where these show, or whose teams play them. The project has no
team file for any 3F Superliga code, and one ADNOC Pro League club (Ajman) sits on a Thai League code (Buriram United,
1493), so it is the game's teams that would play these two cups.
*Depends on it:* game test 19, the cup rows of Game codes → *What can change* (which teams ✕), and whether a cup file is
worth exporting for a league the project doesn't have.

**Test 27a: the Danish cup** (no file needed)
1. Start a Master League (or League → Edit) with the 3F Superliga. Look for a cup in the season's fixtures or the
   competition list: its title and logo (Sydbank Pokalen with the option file's logo, or the game's own name).
2. Note which teams play it.

**Test 27b: the Thai cups**
1. The same with the Thai League: look for Chang FA Cup (164) and Thailand Champions Cup (165).
2. Note whether Ajman's squad (on Buriram United's code) plays in them, under Buriram United's name.

| The game shows | What it means for the app |
|---|---|
| The cups show with the option file's titles and logos, played by their league's teams | Confirms the rule: a cup file is title and logo only; its teams are its league's. Keep exporting it. |
| The cups never show anywhere | The file changes nothing the player sees; the studio can say so on those cups. |
| Teams of another league play them | Write down which league each cup follows (the region field at 108 or 112 may be it). |

**Result:**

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

**Result:** withdrawn. The results recorded on 24 November 2026 are not trusted (the user, 24 November: "I don't trust the
tests I did … after t60 … I'll have to test them again"). They are in the git history of this file (commit fb2b056) for
comparison only; nothing in the studio rests on them.

---

## 29. Which image does a team's crest show: the crest number in the file, or the image name?

**Why it matters.** Tests 81, 83 and 84 (24 November) gave three teams another club's crest, with that club's crest number
(team block +8) and image name, both taken from the option file. All three crests changed, but each showed a third club's
crest: MSB, BJR and Cunturipa instead of Liverpool, Tottenham and Inter. So the number most likely picks an image by its
place in the game's imported Team Emblems, and that place is not the one the option file's number gives. The studio writes
a crest number into every team file it exports (the "PES default images" rule), so its crests may land on the wrong image.
*Depends on it:* `TED.build`'s crest number, the rule book's "PES default images", every export with crests.

**Result:**

---

## 30. Does a national team show a player added from his club's record, and a player whose record no file had?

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

**Result:**

## 31. Does a player's appearance entry mean what the studio reads from it, and does the game take an edited one?

**Why it matters.** Bytes 240 to 311 of every player record are the game's appearance entry (72 bytes). The studio now reads
it in the player editor as *Appearance* (experimental, shown only): skin colour, hair and facial-hair colour, hair length,
eye colour, sleeves, socks, shirt tucked or not, boots and gloves IDs, which parts were edited in the game, a "look taken
from" player, and 14 body shapes (−7 to +7). The layout comes from community reverse-engineering notes (GodotFootball,
following the Rigged Wiki), not from the game itself. On the 2026-27 option file it fits: the entry's player ID equals the
record's for all 16,775 players, skin colour spans 1 to 6, Haaland's hair reads blond, De Bruyne's ginger, Messi has a beard.
Before the studio offers to change any of it, the meanings must be seen in the game, and an edited entry must import.
*Depends on it:* `TED.look`, `TED.LOOK_BODY` (js/app-team-files.js), `peLookFill` (js/app-pages.js), the rule book
section 4 "Players".

**Test**
1. In the studio, open three players of one team the option file has (for example E. HAALAND, K. DE BRUYNE and a goalkeeper
   with a glove ID) and note what *Appearance* says.
2. In the game, Edit → Players → each of them: compare skin colour, hair colour and length, facial hair, eye colour, sleeves,
   socks, shirt tucked in or out, boots, gloves and the Physique sliders with what the studio said.
3. Only when 2 matches: export that team with one value changed by hand in the record (a body slider and the sleeves of one
   player, made with a test build), Import Team with *Apply player and squad data*, and look at that player.

| The game shows | What it means for the app |
|---|---|
| Every value as the studio reads it | The decode is right: record it in the rule book and drop "experimental" from the reading. |
| Some values differ | Correct or remove those fields in `TED.look`; keep the rest experimental. |
| Step 3: the changed values show | Editing the appearance can be offered for the fields seen to work. |
| Step 3: the change is ignored, or the file is refused | The appearance stays read only; the studio never writes it. |

**Result:**

---

## 32. What do the other fields of a competition file do (bytes 106 to 113 and 840)?

**Why it matters.** The rule book says a competition file differs from the game's own file for its slot only in the name
(114) and the logo (804), and the studio writes nothing else. A downloaded league that works in the game (2026-11-26,
*Roshn Saudi League*, on codes 52, 55 and 97) differs from the option file's files for the same three slots in more:

| Bytes (decrypted) | In the option file's 53 files | In the downloaded files |
|---|---|---|
| 106-107 | a different number per competition, 0 to 57 | 60, 59, 55 (new numbers) |
| 108-109 | 17 values shared by unrelated competitions (140: LaLiga, Copa del Rey, KNVB Beker, DFB-Pokal, MLS; 711: Championship, FA Cup, Community Shield, Scottish Cup; 952: UEFA Champions League only) | 952 on all three |
| 110-111 | 384 on most cups; leagues 4161, 4225, 4226, 4417; MLS 321; Champions and Europa League 256 | 321 on the league (was 4417), 384 on the cups |
| 112-113 | 224 on most | 224 on all three (the cups were 96) |
| 840 | 1 on most, 7 on some leagues, 5 on two cups | 7 on all three |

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

**Result:**

## 33. Where does a team file keep a kit's colours and collar (the codes on a kit sheet)?

**Why it matters.** Kit makers print the game's settings for a kit in the bottom corners of the sheet: "JERSEY: (R) 53,
(G) 53, (B) 53", "COLLAR: 8", "SHORTS: (R) 53, (G) 53, (B) 53" (colours 0 to 63). The studio reads them (`kitCodes`) and
keeps them with the kit, but writes none of them: a team file has a 20-byte header before each kit's image name
(1746 + 132 x kit), which the studio copies from a working kit, and nobody has checked which of its bytes are the shirt
colour, the shorts colour and the collar.
*Depends on it:* writing the codes into a team file, so a kit from the kit store needs no setting by hand in the game.

**Steps.**
1. In the game's Edit mode, on one team and one kit, note the shirt colour, the shorts colour and the collar.
2. Change only the collar (for example 1 to 8), export the team, and keep the file. Do the same for the shirt colour
   (for example to 53, 53, 53) and for the shorts colour, each from the same starting point.
3. Send the four team files: the studio compares the kit headers byte by byte.

| What you see | What it means for the app |
|---|---|
| One byte changes with the collar, three with each colour | The header's layout is known: the studio writes the codes with the kit. |
| Bytes change outside the kit header | The settings are kept elsewhere in the file: find them before writing anything. |
| Nothing changes in the file | The game keeps them outside the team file: the codes stay values to set by hand. |

**Result:**

---

## 34. Why were 40 team files refused with "the team to import data to does not exist"? Is it the crest number 0?

**Why it matters.** The first install of 29 November 2026 (export `WEPES_full` of 21:18, from the online project) had 40
of 632 team files refused with "This data cannot be imported. Either the team to import data to does not exist, or
editing the team is prohibited", on codes the game has: FC St. Pauli on 199, A.C. Cesena on 187, the 10 UAE clubs on
the MLS codes, 16 Saudi clubs on the PAS codes, CD Tenerife, QPR, Cúcuta Deportivo and others. Read from the files
(not the game), all 40 and none of the 584 accepted files have:
- crest number 0 (team block +8, bytes 88-89);
- where the option file's own file for that code has a real crest number (199: 54, 187: 135);
- and the code's own crest image name (199 names `RBSLOGPesuni.png`, Salzburg's crest).

Accepted files with crest number 0 either had 0 in the option file too (379, 1944) or name a crest image the game did
not have (Fortaleza CEIF on 2652 names `E0027.png`). The crest number 0 is written on purpose by the "PES default
images" wrapper around `TED.build` (`js/app-boot.js`): when a slot the template left to the game (0xFFFF) gets an
image, the number becomes 0, "the game sets its own on import". So the belief is: the game sets its own number for a
new image name, but refuses a file that points a name it already has under another number at 0. Ruled out from the
files: code not in the game, team code differing between bytes 80 and 756, squad gaps and the order table, a manager
another team holds, a missing manager photo, the import order.
*Depends on it:* the "PES default images" wrapper (`js/app-boot.js`), `ofPlan`'s image names for a club that takes over
a code (`codeImgName`, the rule book's "A new or updated image goes in only under a file name the game already has"),
question 29.

**Test** (files in `D:\PES21-local-test\final-exports\game-tests-2026-11-30`, made from the export the game refused, one field
changed per file; *Apply player and squad data* on)
1. `t34a_199_as_exported.ted`: FC St. Pauli on 199 exactly as refused on 29 November (crest number 0, crest
   `RBSLOGPesuni.png`). Import it alone.
2. `t34b_199_crest54.ted`: the same file with only the crest number set to 54, the option file's number for 199.
   Import it alone.
3. `t34c_187_newname.ted` with `E9034.png` beside it: A.C. Cesena on 187 as refused, with only the crest image name
   changed to the new name `E9034.png` (the same picture); crest number still 0. Import it alone.
4. After each: accepted or refused (the exact message), and the team's name and crest in Edit.
5. Restore: `zz_restore_199.ted` and `zz_restore_187.ted` are the option file's own files for those codes.

| The game shows | What it means for the app |
|---|---|
| a refused, b accepted | The crest number is the cause. A team that uses a code's own crest name keeps that code's crest number from the option file's file (and the stadium number likewise); 0 only for a new image name. The export check flags crest number 0 with a name the baseline has under another number as Must fix. |
| a refused, b refused, c accepted | The number alone is not enough: the name the game already has is the problem. A team taking over a code gets new image names for the slots it changes, against the rule book's "write its images under the names the game has for that code". |
| a, b and c refused | Neither: something else in the template files. Next test: the same squad on the option file's own file for 199 instead of the Sharjah template. |
| a accepted | The refusal on 29 November depended on what was in the game at the time (order or state), not on the file: test the whole set again. |

**Result:** 30 November 2026, the user's console, one file at a time: `t34a` refused, `t34b` (crest number 54)
refused, `t34c` (new crest name `E9034.png`) refused; `zz_restore_199` and `zz_restore_187` (the option file's own files)
accepted. Neither the crest number nor the crest image name is the cause. The "PES default images" wrapper stays as it
is for now.

Read from the files afterwards (not the game): 37 of the 40 name the Sharjah template's manager, 102246 "A. AL YASSI",
instead of their code's own manager, and the other 3 name a manager another file holds (AL HILAL Fenerbahçe's 2, AL AHLI
SAUDI Ajax's 264604 under another name, AL KHOLOOD 362209). Question 37 tested the manager: it is not the cause (Salzburg with manager 102246 was accepted).

---

## 35. Are the option file's created players (bit-31 IDs) other people on this console?

**Why it matters.** The option file's maker created players in his own game; their IDs are 2147483648 + a running
number (bit 31): Shakhtar's are #65 to #77, Young Boys' #50 to #58, Galatasaray's #58 to #63, PSV's #25 and #26, The
Icons' Messi #4 and Xabi Alonso #42. After the first install of 29 November 2026 the photos show players who are in no
such file at those teams: L. Messi and Xabi Alonso at Galatasaray, Xabi Alonso at PSV, Ferran Jutglà, O. Höjlund and
A. Dithmer at Antwerp (Höjlund and Dithmer at Olympique Marseille too), and "---" rows where created players should be
(Man City's Khusanov and Nico González). Shakhtar (13 of 22 created) and Young Boys (9 of 19) were refused with "the
number of players is less than the minimum required". The belief: a bit-31 ID is the n-th player created on the
console that imports the file, so the option file's created players are whoever this console created n-th, or nobody.
Bit-30 IDs (Vissel Kobe's 21, imported fine) are another range. Separately, four back-up goalkeepers and E. Anderson,
whose entries are normal (their own ID, only in their own team's file, listed in the order table), don't show at their
team: J. Trafford, M. Bettinelli (Man City), Á. Pécsi (Liverpool), T. McGill (Brighton).
*Depends on it:* `isEditId`, question 25, the export's handling of created IDs, the health check's "Players on IDs the
option file created".

**Test** (in Edit → Players, nothing imported): search each name and write down every team it is in, or "not found".
1. L. Messi, Xabi Alonso, O. Höjlund, A. Dithmer, Ferran Jutglà (shown at clubs whose files don't list them).
2. D. Sikan and Pedrinho (Shakhtar's created players), N. Schiks (PSV), E. Jelert (Galatasaray), A. Khusanov (Man City).
3. J. Trafford, M. Bettinelli, Á. Pécsi, T. McGill.
4. If Edit lists created players anywhere, how many there are.

| The game shows | What it means for the app |
|---|---|
| Messi and the others are this console's own created players, in no team or in another; Sikan, Schiks, Jelert, Khusanov not found | Bit-31 IDs are per console: the studio treats them as IDs the game doesn't have (left out of exports like any unknown ID, listed by the health check), and the option file's own files that rest on them (Shakhtar, Young Boys) need their players on real IDs |
| Sikan, Schiks and the others found at their teams | Created players did come across: the "---" rows have another cause |
| The goalkeepers are at another team | Something moved them after this file; find which file lists them |
| The goalkeepers are not found | The game dropped them on import: a squad limit or a field in their entries to compare |

**Result:** 30 November 2026: not done. The user: "cant search for players". PES 2021's Edit has no player search, so
these steps can't be followed. Open until the steps are rewritten around what Edit does offer (a team's squad list).

---

## 36. Which of the Roshn package's player IDs does the game refuse?

**Why it matters.** On 29 November six Saudi files were refused with "This Data includes players who cannot be
imported": AL AHLI SAUDI 66885, AL HILAL 67025, AL NASSR 68113, AL ETTIFAQ 2409, AL FAYHA 2691, AL ITTIHAD 2407. Every
player ID in them that the option file doesn't have comes from the Roshn Saudi League package (imported into the game
on top of WEPES before). The two Saudi files that went through (AL FATEH 2402, AL TAAWOUN 68116) have at most one
8-digit ID (10,000,000 or more, the size of eFootball's IDs); the six refused have 2 to 7 each. The belief: the game
has no player under those 8-digit IDs. AL FATEH's one 8-digit player (Ali Al-Hassan, 50476971) went through, so it is
only a belief.
*Depends on it:* reading a source package's team files as game files (`ofSources`, `pcFileList`), the lock on new IDs.

**Test** (files in `D:\PES21-local-test\final-exports\game-tests-2026-11-30`, *Apply player and squad data* on, one
file at a time; the same AL ETTIFAQ file, only players taken out)
1. `t36a_2409_as_exported.ted`: as refused on 29 November (34 players).
2. `t36b_2409_no_8digit_ids.ted`: without its 5 players on 8-digit IDs (29 players).
3. `t36c_2409_no_unknown_ids.ted`: without all 12 players on IDs the option file doesn't have (22 players).
4. Restore: `zz_restore_2409.ted` (the Roshn package's own AL ETTIFAQ, which the game had) and `zz_restore_5174.ted`
   (the option file's AL ETTIFAQ of Other Teams (Asia), which b and c take 7 players from).

| The game shows | What it means for the app |
|---|---|
| a refused, b accepted | 8-digit IDs are the cause: they are not the game's. The studio never writes a player under an ID of 10,000,000 or more, and a source package's players on such IDs count as players no game file has |
| a and b refused, c accepted | Other Roshn IDs are refused too: a source package's IDs count as the game's only once a file of it was accepted in the game |
| all refused | Not the IDs: compare the files again |
| a accepted | The refusal depended on the game's state at the time: test the six files again |

**Result:** 30 November 2026, the user's console, one file at a time: `t36a` (as exported, 34 players) refused; `t36b`
(without its 5 players on 8-digit IDs) accepted; `t36c` (without all 12 unknown IDs) accepted. The 8-digit IDs are the
cause; the 7 other Roshn IDs went through. Restores: `zz_restore_5174` accepted; `zz_restore_2409` (the Roshn package's
own AL ETTIFAQ) refused, so the game never had that file: the Roshn package's import was refused for it too.

Partly answered: AL FATEH's one 8-digit player (50476971) went through on 29 November, so an 8-digit ID is not refused
by its size alone. The rule the app can follow now: a player on an ID of 10,000,000 or more that came from a source
package is not one the game has, unless a file holding him was accepted in the game.

Code 2409 is MALAYSIA in the option file (National Teams, Asia). `t36b` and `t36c` were imported onto it, so the game's
Malaysia slot now holds an AL ETTIFAQ with 22 players (the user: "no idea what team this is").
`zz_restore_2409_malaysia.ted` in `D:\PES21-local-test\final-exports\game-tests-2026-12-01` puts Malaysia back. The Roshn package and the project put AL ETTIFAQ on a
national team's code: a separate problem for the project's Saudi league.

---

## 37. Is it the manager? Why were the 40 template team files refused (after 34)?

**Why it matters.** Test 34 ruled out the crest. Of the 40 files refused on 29 November with "the team to import data
to does not exist, or editing the team is prohibited", 37 name the Sharjah template's manager 102246 "A. AL YASSI" (and
his photo `M_<code>.png`, which is not in the export) instead of the manager the option file has for that code; the
other 3 name a manager another team holds. Only 3 accepted files name 102246 (Deportivo A Coruña on 108, Fortaleza CEIF
on 2652, Villavicencio on 2655); those codes' own managers were Konami's (102184, 102377), while the refused codes' own
managers are ones the option file made (36xxxx, 26xxxx). The belief: the game refuses a team file that gives the team
this other manager. If the manager is not it, the halves of the file say which part is.
*Depends on it:* `genTeamFile` and `TED.build` (the manager a club taking over a code gets), the manager rules in
docs/DATABASE_RULES.md.

**Test** (files in `D:\PES21-local-test\final-exports\game-tests-2026-12-01`, *Apply player and squad data* on, one file at a time on code 199; after each, accepted
or refused, and the name shown for 199 in Edit)
1. `t37a_199_exported_own_manager.ted`: the refused FC St. Pauli with only the manager put back to the option file's
   (362169 Struber; bytes 84-87 and the manager block 668-755).
2. `t37b_199_template_mgr.ted`: the option file's RB SALZBURG (accepted in 34) with only the manager
   changed to the template's 102246 A. AL YASSI.
3. `t37c_199_team_half.ted`: St. Pauli's team block (bytes 80-755) with Salzburg's squad and players.
4. `t37d_199_squad_half.ted`: Salzburg's team block with St. Pauli's squad and players.
5. Restore: `zz_restore_199.ted`, and `zz_restore_2409_malaysia.ted` (puts MALAYSIA back on 2409 after test 36).

*30 November 2026, first try:* the game's import list showed only 3 of the 6 files (the user: "only 3 files appeared
to import"). The 3 missing ones were valid (right header and checksum) and had the longest names, 37 to 40 characters;
every file listed had 33 or fewer. They were renamed (`t37b_199_template_mgr.ted`, `t37c_199_team_half.ted`,
`t37d_199_squad_half.ted`) for the next try. Belief, not yet tested: the game doesn't list a file whose name is longer
than somewhere between 34 and 37 characters. Test files keep names of 30 characters or fewer.

| The game shows | What it means for the app |
|---|---|
| a accepted, b refused | The manager is the cause. A club that takes over a code keeps that code's manager (renamed if need be), never the template's 102246; the export check flags a team file naming the template's manager or another file's |
| a and b as before (a refused, b accepted); c refused, d accepted | Something else in the team block: compare St. Pauli's and Salzburg's team blocks field by field in a next test |
| c accepted, d refused | The squad or the players are the cause, not the team block |
| all four accepted | The refusal needs two things together, or depended on the game's state on 29 November |

**Result:** 30 November 2026, the user's console, one file at a time (the renamed files): `t37a` (St. Pauli with
its code's own manager) refused; `t37b` (Salzburg with the template's manager 102246) accepted; `t37c` (St. Pauli's bytes
80-755 with Salzburg's 756 on) accepted; `t37d` (Salzburg's bytes 80-755 with St. Pauli's 756 on) refused. Both restores
done. The manager is not the cause, nor anything else in bytes 80-755 (name, crest, stadium, manager, the image names).
The cause is in bytes 756 to the end, which hold three things: the squad block (756-1563: IDs, shirt numbers, tactics,
order table), the area at 1564-2327 (kits) and the player records (2328 on). Question 38 splits them.

---

## 38. Which part of bytes 756 on makes the game refuse the template team files?

**Why it matters.** Test 37 put the refusal of the 40 template team files ("the team to import data to does not exist,
or editing the team is prohibited") in bytes 756 to the end of FC St. Pauli's file. Read from the files (not the game):
- 1564-2327 is the same in St. Pauli and in the three template files the game accepted (108, 2652, 2655) except the
  kit image names, and differs a lot from Salzburg's (Salzburg's kit data is filled, the template's mostly zeros).
- The tactics part (1000-1523) differs from Salzburg's throughout.
- Every player record holds a different player than the option file's record on that ID: St. Pauli's 28 players sit on
  19 of Salzburg's IDs and 9 other teams' IDs.
- Checks that split nothing: player IDs no game file has (St. Pauli has none), an order table listing empty places
  (the same in hundreds of accepted files), unusual byte values in the records.
*Depends on it:* `TED.build` and `genTeamFile` (what a club built on the template gets), `pcPlanMake` (whose IDs a
club's players take).

**Test** (files in `D:\PES21-local-test\final-exports\game-tests-2026-12-02`, each the option file's RB SALZBURG with one part of St. Pauli's file, *Apply player
and squad data* on, one file at a time on code 199; after each, accepted or refused, and the name and players Edit shows)
1. `t38a_199_kits.ted`: St. Pauli's 1564-2327 only (the template's kits area).
2. `t38b_199_squad_all.ted`: St. Pauli's squad block and player records, Salzburg's kits area.
3. `t38c_199_players.ted`: St. Pauli's IDs, shirt numbers, order table and records, Salzburg's tactics and kits.
4. `t38d_199_tactics.ted`: St. Pauli's tactics (1000-1523) only.
5. Restore: `zz_restore_199.ted`.

| The game shows | What it means for the app |
|---|---|
| a refused | The template's kits area is the cause: a club built on the template keeps its code's kits area from the option file's file (or the template is fixed), and the export check compares it |
| b refused, c refused, d accepted | The players are the cause: next, the same file without the 9 players on other teams' IDs, then a record at a time |
| b refused, c accepted, d refused | The tactics are the cause: `TED.build` rebuilds the tactics for the squad it writes |
| b and d accepted | Not one part alone: two parts together, next test pairs them |

**Result:** 30 November 2026, the user's console, one file at a time: `t38a` (the template's kits area) accepted;
`t38b` (St. Pauli's squad block and records) refused; `t38c` (St. Pauli's IDs, shirt numbers, order table and records,
Salzburg's tactics and kits) refused; `t38d` (St. Pauli's tactics only) accepted. Restore done. The players are the cause:
not the kits area, not the tactics.

Read from the files afterwards (not the game): every one of St. Pauli's 28 players is written over another player's ID.
19 sit on Salzburg's players' IDs (Ben Voll over N. MANTL, and so on) and 9 on Heidenheim's (code 2298, whose own file
was refused too, so the game still has those 9 at Heidenheim). Take-overs alone don't explain it: accepted files did the
same (Fortaleza CEIF on 2652 wrote all 37 of its players over other IDs). Mixed-case names don't either (43 accepted
files have them).

---

## 39. Which of St. Pauli's players make the game refuse the file?

**Why it matters.** Test 38 put the refusal of the template team files in the players. All 40 refused files write
players over other players' IDs (`pcPlanMake`: a club's code's own players first, then its league's, then any free
player), but so do 65 accepted ones. Splitting St. Pauli's players says whether it is the IDs taken from a team whose
file the game still has (Heidenheim's 9) or any take-over.
*Depends on it:* `pcPlanMake` (which free IDs a player is given), `TED.build`.

**Test** (files in `D:\PES21-local-test\final-exports\game-tests-2026-12-03`, each built on the option file's RB SALZBURG, *Apply player and squad data* on, one file
at a time on code 199; after each, accepted or refused, the exact message, and the name and number of players Edit shows)
1. `t39a_199_19_takeovers.ted`: only St. Pauli's 19 players on Salzburg's IDs (19 players).
2. `t39b_199_heidenheim_9.ted`: Salzburg's own 23 players, plus St. Pauli's 9 on Heidenheim's IDs (32 players).
3. `t39c_199_one_takeover.ted`: Salzburg exactly, with one record changed: N. MANTL's ID now holds St. Pauli's Ben Voll.
4. Restore: `zz_restore_199.ted`.

| The game shows | What it means for the app |
|---|---|
| a accepted, b refused | IDs taken from a team whose own file the game still has are the cause: `pcPlanMake` gives a club only IDs no team file the game keeps still lists (a team whose file was refused, or isn't exported, keeps its players) |
| a refused, c refused | Writing another player over an ID the game has is refused for this team: next, test what the accepted take-overs (Fortaleza CEIF) do differently |
| a refused, c accepted | One take-over is fine, many are not, or a particular player: next, split the 19 |
| all accepted | It needs both groups together: next, the 28 in halves |

**Result:** 30 November 2026, the user's console, one file at a time: `t39a` (the 19 on Salzburg's IDs) accepted;
`t39b` (Salzburg's 23 plus the 9 on Heidenheim's IDs) accepted; `t39c` (one take-over) accepted. Restore done. Writing a
player over another player's ID is not refused, nor are IDs taken from Heidenheim. Yet all 28 together (`t38c`) were
refused. The test 39 files were built differently from `t38c`: players placed in squad-list order from place 1, with a
squad list (order table) of only the filled places. `t38c` kept St. Pauli's layout: the template's squad list naming all
40 places, 12 of them empty. Hundreds of accepted files also name empty places, so that is only a lead. Question 40.

---

## 40. Is it St. Pauli's 28 players, or the way its squad is laid out?

**Why it matters.** Tests 38 and 39: the 28 players together are refused (`t38c`), the 19 and the 9 apart are accepted,
but the files differed in layout as well as players. If the layout is the cause, `TED.build` (which keeps a template's
40-entry squad list for a club built on it: "a file that listed all 40 places keeps listing 40") is what to change.
*Depends on it:* `TED.build`'s order table, `genTeamFile`.

**Test** (files in `D:\PES21-local-test\final-exports\game-tests-2026-12-04`, *Apply player and squad data* on, one file at a time on code 199; after each, accepted
or refused and the exact message)
1. `t40a_199_28_relaid.ted`: the same 28 players and records as `t38c`, placed in squad-list order from place 1, squad
   list naming only the 28.
2. `t40b_199_28_order_only.ted`: `t38c` with only its squad list changed to name the 28 filled places (places unchanged).
3. `t40c_199_28_as_t38c.ted`: `t38c` exactly, again (refused on 30 November).
4. Restore: `zz_restore_199.ted`.

| The game shows | What it means for the app |
|---|---|
| a and b accepted, c refused | The squad list naming empty places is the cause (with this squad): `TED.build` writes a squad list of only the filled places, always |
| a accepted, b and c refused | The places themselves matter (where each player sits, or what the tactics point at): `TED.build` lays the squad out from place 1 in squad-list order |
| all refused | The 28 together are the cause: next, the 28 in halves |
| c accepted | `t38c`'s refusal depended on what the game had then: test it again later |

**Result:**
