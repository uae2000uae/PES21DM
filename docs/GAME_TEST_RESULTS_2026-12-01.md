# Game test results, 1 December 2026: batches 1 to 6

The user ran batches 1 to 6 of the test run of 30 November 2026 (`D:\PES21-local-test\final-exports\game-tests-all\WEPES`)
and stopped there. This page reads the 32 answers saved on the results page against what each file contained.
Batches 7 to 9 (competition files) were not seen by the game and are not covered here. Batch 10 (question 15) was not run.

How to read it:

- **Seen** is what the user pressed or wrote on the results page. Quotes are the user's words.
- **From the files** is what the test file and the files the game holds contain. It is read with a script, not seen in the game.
- **Inference** is my reading of the two together. It is not a game result.

"The game's file" for a team means the export of 29 November if the game accepted it, otherwise the option file's own file.

Nothing in `docs/GAME_TESTS.md`, the rule book or the code was changed. The proposed edits are at the end.

## Summary

| Question | State | Answer in one line |
|---|---|---|
| 2 | Answered | A player listed by a second club moves to it; the first club is "One player short". |
| 7 | Partly | Handing a crest back did not change it ("The old one"). A crest given to a default slot did not show. Kits and boards not looked at. |
| 8 | Answered | Setting OFF: nothing changed, not even the name. Setting ON: name changed, squad became 25 "---" rows. |
| 17 | Partly | AC MILAN's name is not fixed: it showed "T17B AC MILAN". AAB's five fields were not judged. |
| 18 | Answered | Both players written on NASHVILLE SC's IDs show at ORLANDO CITY by name; NASHVILLE SC is "Gone, squad shorter". |
| 24 | Answered | The country number in the file changed nothing ("Unchanged"). |
| 25a | Partly | MANCHESTER CITY imported alone still has "3 slots with ---", FEYENOORD 1. Import order is not the cause. Which players is not known. |
| 25b | Answered for the IDs tried | All three files with new IDs were refused ("players who cannot be imported"). |
| 25e | Partly | A different man written on another club's player ID is accepted and shows by name. GUARANÍ was not found. |
| 26 | Partly | The crest changed at EVERTON, CSKA SOFIA and ATLANTA UNITED, but to "A third club's". AZ, JAPAN and THE LEGENDS kept their own. |
| 28 | Mostly answered | Classic Teams: the name changes, the crest does not, the squad list is taken, the players' names are not. THE ICONS showed 32, not 33. |
| 30 | Partly | The repaired squads show the added player by name. The two players no file holds were accepted and do not show at all. |

## Results, file by file

### Batch 1: players

| File | Seen | From the files |
|---|---|---|
| `b01_q25b_351_two_new` SPARTA ROTTERDAM | Refused, "players who cannot be imported" | Two new players on IDs 2147545253 (0x8000F0A5) and 1073940351 (0x4003077F). No file anywhere has used them. |
| `b01_q25b_250_ranges` TWENTE | Refused, same message | Four new players: 1073940352 (0x40030780), 2147545254 (0x8000F0A6), 16971776 (0x0102F800), 1067986. |
| `b01_q25b_349_ten_new` HERACLES | Refused, same message | Ten new players on 0x40030781 to 0x4003078A. All ten are in the bit 30 range. |
| `b01_q25e_4038_taken_id` PEÑAROL | Accepted. T25E TAKEN ID "By name". GUARANÍ: "cant see both GUARANÍ, or E. BENÍTEZ's" | One new man on ID 58152, which GUARANÍ's file holds as E. BENÍTEZ. |
| `b01_q02_4044_two_clubs` LDU QUITO | Accepted. LDU QUITO lists J. VARGAS "Yes". DELFIN "One player short" | J. VARGAS (55739) added with his own record; DELFIN's file has 27 players. |
| `b01_q18_4036_freed_ids` ORLANDO CITY | Accepted. "Both by name". NASHVILLE SC "Gone, squad shorter" | Two new men on 55660 and 56029, the IDs of D. LOVITZ and T. BUNBURY of NASHVILLE SC (23 players). |
| `b01_q30_12_italy` | Accepted. R. BELLANOVA "By name". At his club "Gone"; "his club has only 11 players" | The file is byte for byte what the game was given on 29 November. ATALANTA BC's file has 25 players, R. BELLANOVA (119151) among them. |
| `b01_q30_14_germany` | Accepted. B. HENRICHS "By name". At his club "Still there"; "the club has one --- in it." | Same as the game's file. RB LEIPZIG's file has 30 players, all with a record and all in the squad list. |
| `b01_q30_19_poland` | Accepted. K. PIĄTEK "By name". "no idea where SALERNITANA i" | 23 players; the game's file had 24 (P. Frankowski on 143905 is left out). |
| `b01_q30_9_belgium` | Accepted. "No "---" row" | 21 players; the game's file had 22 (Yannick Carrasco on 1073870364 is left out). |

**Inference**

- *Why three refusals and three acceptances.* The accepted files (25e, 2, 18) only use IDs that a file in the game
  already holds. The refused ones use IDs nobody holds. The ten-player file has only bit 30 IDs, so a new bit 30 ID at
  0x4003xxxx is refused. The other two files each mix ranges, so they cannot say which range caused the refusal.
- The new IDs were placed 0x2000 above the highest ID of every package on disk. The option file's own highest are
  0x40021727 (bit 30) and 0x8000009F (bit 31). So the test does not say whether a new ID *just above* the highest, or a
  free one *inside* the used range, would be taken. The Roshn package's bit 30 players (up to 0x4002126B) did show.
- *ITALY and GERMANY.* Their files changed nothing, so the import was not the reason for what the user saw at the clubs.
  ATALANTA BC with 11 players is not explained by any file: its file has 25, and no batch 1 file takes more than 2 of
  them. RB LEIPZIG's file is complete, yet one row is "---": 14 of its 30 players are on created or newer IDs (see 25a).
- Question 25e's second half and POLAND's club were not looked at. Both can be looked at now without importing anything,
  unless the restore batch has been run.

### Batch 2 and 3: team details, crests, kits

| File | Seen | From the files |
|---|---|---|
| `b02_q17_1818_licensed` AAB | Accepted. No button pressed; "no idea what the old was" | Short name AAB → T17, stadium Aalborg Portland Park → T17 TEST STADIUM, manager MARTÍ CIFUENTES → T17 MANAGER, crest and 1st kit from the game's own → CSKA SOFIA's. |
| `b02_q17_121_may_be_fixed` AC MILAN | Accepted. Name shown: "T17B AC MILAN" | Only the name changed. |
| `b02_q24_2473_country` CHICAGO FIRE | Accepted. Country or flag: "Unchanged" | Country number 145 → 135. Built from the option file's own file, because the game refused the export's file for this code. |
| `b02_q26_177_league_file` EVERTON FC | Accepted. Crest "A third club's": "MSB crest(not sure if it is the same)". Name "Changed" | Crest number 116 → 121 and image name → "Liverpool Logo Jackliee.png" (LIVERPOOL FC's). |
| `b02_q26_242_own_league` AZ | Accepted. Crest "Its own". Name "Not changed" | Crest → number 113, "Chelsea Logo Jackliee.png". |
| `b02_q26_2382_pool` CSKA SOFIA | Accepted. Crest "A third club's": "crest shows BJR, not sure what team". Name "Changed" | Crest number 4 → 125, "Tottenham Logo Jackliee.png". |
| `b02_q26_2478_mls` ATLANTA UNITED | Accepted. Crest "A third club's": "crest CUNTURIP". Name "Changed" | Crest → number 140, "Inter Logo Jackliee.png". |
| `b02_q26_52_national` JAPAN | Accepted. Crest "Its own". Name "Not changed" | Crest → number 122, "Man City Logo Jackliee.png". |
| `b02_q28_2703_legends` THE LEGENDS | Accepted. Crest "Its own". Name "Changed". Players show as T86: "No" | Crest → number 127 (NEWCASTLE UNITED's); all 40 players renamed "T86 …", shirt name T86. Checked: the names are in the file. |
| `b02_q28_2704_icons_fewer` THE ICONS | Accepted. Players: "Another number", "32 PLAYERS". Name "Changed" | 33 players in the file (7 taken out of 40). |
| `b02_q07_4045_to_default` BARCELONA SC | Accepted. Crest: "The old one". "CANT TEST THE REST NOW" | Crest number 15 → 0xFFFF and no crest name; 1st kit header zeroed and no kit name; sponsor board 1 name blanked. |
| `b02_q07_2676_from_default` SPORT BOYS | Accepted. Crest: "Another picture", "sba cres" | Crest number 0xFFFF → 0 with PEÑAROL's image name; PEÑAROL's 1st kit. |
| `b02_q07_5139_new_image` BOTAFOGO SP | Accepted. Crest after batch 3: "Another picture", "same crest bfc" | Crest number 0xFFFF → 0 with the new name "T07 NEW CREST.png". |
| `b03 image` T07 NEW CREST.png | "Imported". "the team cannot edit the emblem anyway. option disabled in team edit.." | A new 256 × 256 crest. |

**Inference**

- *Names.* EVERTON FC, CSKA SOFIA, ATLANTA UNITED, AC MILAN, THE LEGENDS and THE ICONS took the file's name. AZ and JAPAN
  kept the game's. This matches the known rule (licensed teams keep the game's name) and adds: AC MILAN is not fixed, and
  the Classic Teams take a name.
- *Crests split the same way as names.* Where the name changed, the crest changed too; where the name is fixed (AZ,
  JAPAN) the crest stayed. THE LEGENDS is the exception: name changed, crest did not.
- *The wrong crest.* I could not match "MSB", "BJR" or "CUNTURIP" to any team, short name or image name in the option
  file or the export (SPORT BOYS' short name is SBA; no team has MSB, BJR or CUN). The three crests the files asked for
  (Liverpool, Tottenham, Inter) are in the game under crest numbers 121, 125 and 140 according to their own team files.
  So the game did read the crest field, but did not land on the image the file names. The likely reading is that the
  game goes by the crest *number* and its numbering of imported emblems is not the one written in the team files. This
  needs a test of its own before the studio lets a team borrow or change a crest.
- *"sba cres" and "bfc".* SPORT BOYS (short name SBA) and BOTAFOGO SP both have crests the game supplies. The user saw
  what looks like the game's own crest still there in both. So crest number 0 plus an image name did not put the image
  on a team whose crest is the game's. The user adds that the emblem cannot be edited in the game for that team at all.
- *BARCELONA SC.* The crest stayed "The old one" after the file handed it back with 0xFFFF and no name. So "Remove
  reference" does not bring back the game's own crest on a team that has an imported one.
- *Country.* The number at team block +14 does not change what Edit shows.

### Batch 4: second round

| File | Seen | From the files |
|---|---|---|
| `b04_q30_9_carrasco` BELGIUM | Accepted. T30 Y. CARRASCO "Not at all". At AL SHABAB: "Can't tell", "AL SHABAB doesnt exist" | 22 players. T30 Y. CARRASCO on 57213, an ID no team file of the option file holds; record from the Roshn package. |
| `b04_q30_19_frankowski` POLAND | Accepted. T30 P. FRANKOWSKI "Not at all" | 24 players. T30 P. FRANKOWSKI on 123147, an ID no team file holds. |
| `b04_q28_2703_other_squad` THE LEGENDS | Accepted. Shows "NACIONAL's players", "23 players". NACIONAL's own count not given | NACIONAL's 23 players, numbers, squad list and tactics under the name T28 NACIONAL SQUAD. |

**Inference**

- A file listing a player on an ordinary ID that no team holds is **accepted**, and the player simply is not there. A
  file listing a player on a far-off created ID is **refused** (batch 1). So "accepted" does not mean every listed
  player arrived.
- THE LEGENDS' code takes any squad. Together with batch 2: on that code the squad list is applied but the Classic
  players' own names are not rewritten by the file.
- Whether NACIONAL was left with 11 was not answered.

### Batches 5 and 6: team-info file, and three squads alone

| File | Seen | From the files |
|---|---|---|
| `b05_q08_4034_info_OFF` CARACAS | Accepted / Refused not pressed. Name "CARACAS". "no idea. 25 players" | Name T08 CARACAS, no players. Imported with *Apply player and squad data* OFF. |
| `b06_q08_4034_info_ON` CARACAS | Accepted. Name "T08 CARACAS". Players "Emptied": "25 places total, all show "---". also crest changed to C" | The same file, setting ON. The crest fields are the same as the game's file (number 70, CaracasLOGpesuni.png). |
| `b06_q25a_173_man_city` | Accepted. "Some "---" rows", "3 slots with ---" | The option file's own file: 27 players, each with a record, each in the squad list. |
| `b06_q25a_267_villarreal` | Accepted. "All by name" | The export's file: 23 players (the option file's had 25; Pape Gueye and Pau Cabanes are out). |
| `b06_q25a_117_feyenoord` | Accepted. "Some "---" rows", "1 --- slo" | The export's file: 26 players. |

**Inference**

- *Setting OFF.* The file's new name did not show and the 25 players stayed. With the setting off, this file changed
  nothing the user could see. The row has no Accepted or Refused, so a refusal cannot be ruled out.
- *Setting ON.* A team file with no players empties the squad: the 25 places stay as "---" rows. The crest change to
  "C" is not explained by the file, which names the same crest as before.
- *MANCHESTER CITY.* Imported alone, it still has three "---" rows, the same number as in the photos of 24 November.
  So the order files are imported in is not the cause. Six of its players are on created or newer IDs: A. KHUSANOV
  (2147483758), NICO GONZÁLEZ (2147483759), MAX ALLEYNE (140542), J. TRAFFORD (141479), E. ANDERSON (140816),
  R. LEWIS (385284). The user did not say which rows are empty or how many rows there are in all.
- *VILLARREAL CF.* "All by name" with 8 players on created or newer IDs, among them four that were missing on
  24 November (RAFA MARÍN, S. MOURIÑO, W. KAMBWALA, D. CONDE). If the count is 23, created and newer IDs are not the
  cause by themselves. The user gave no count.
- *FEYENOORD.* One "---". Two of its created IDs are also used for a different man in another club's file:
  2147483670 is G. ZECHIËL here and DENÍLSON at THE ICONS; 2147483671 is T. BEELEN here and M. LAZEVIĆ at ABERDEEN.
  24 created IDs are shared like this between two club files in what the game was given (list below).

## Created IDs used by two club files

From the files the game holds. A club whose file lists a player takes him from the other club (answered fact), so one
of each pair loses a player, or shows the other club's man.

| ID | First club | Second club |
|---|---|---|
| 2147483670 | FEYENOORD: G. ZECHIËL | THE ICONS: DENÍLSON |
| 2147483671 | FEYENOORD: T. BEELEN | ABERDEEN: M. LAZEVIĆ |
| 2147483690 | CELTIC: L. ABADA | THE ICONS: XABI ALONSO |
| 2147483660 | KØBENHAVN: C. SÖRENSEN | THE ICONS: R. GIGGS |
| 2147483662 | KØBENHAVN: V. LUND | THE ICONS: IRWIN |
| 2147483652 | PSIM YOGYAKARTA | THE ICONS: L. MESSI |
| 2147483648 | ANTWERP: N. DEVALCKENEER | THE LEGENDS: RONALDINHO G. |
| 2147483706 | GALATASARAY: E. JELERT | YOUNG BOYS: M. DEME |
| 2147483705 | SLAVIA PRAHA: D. JURÁSEK | YOUNG BOYS: M. KELLER |
| 2147483665 | BIRMINGHAM CITY: T. IWATA | KØBENHAVN: E. ACHOURI |
| 2147483725 | SHAKHTAR DONETSK: O. KASHCHUK | CRVENA ZVEZDA: O. GLAZER |
| 2147483767 | AS ROMA: N. EL AYNAOUI | Fortaleza CEIF: Kevin Balanta |
| 2147483773 | FC BARCELONA: R. BARDGHJI | Villavicencio BN: Daniel Mantilla |
| 2147483651 | AL ITTIHAD: G. ILENIKHENA | ANTWERP: G. ILENIKHENA (same man) |
| 1073800712 | AL ITTIHAD: HASAN KADESH | AL TAAWOUN: Oscar Dorley |
| 1073871672 | AL ETTIFAQ: A. HINDI | AL AHLI SAUDI: RAYAN HAMED |
| 1073877557 | AL ETTIFAQ: K. GHANNAM | AL HILAL: S. MANDASH |
| 1073877548 | AL HILAL: M. AL-HARBI | AL FATEH: Abdulrahman Al-Khaibari |
| 1073803540 | SC PADERBORN 07: S. MICHEL | Fortaleza CEIF: Julián Candelo |
| 1073806720 | AL FATEH: Abdulaziz Al-Fawaz | GARUDAYAKSA FC: ASEP BERLIAN |

Four more pairs are the same club filed under two codes (DEPORTIVO DE LA CORUÑA twice, REAL BETIS BALOMPIÉ, IPSWICH TOWN).

**Inference.** THE ICONS' test file kept R. GIGGS and IRWIN, whose IDs KØBENHAVN's file also uses. That is the most
likely reason THE ICONS showed 32 and not 33: the test did not show that the Classic squad cannot be 33. The answer
"the number of players can change" stands (40 → 32).

## Question by question

### 2. One player ID in two club files
**Answered.** *Seen:* LDU QUITO lists J. VARGAS; DELFIN is "One player short".
The player moves to the club whose file was imported; no "---" row is left behind. This confirms the answered fact
"a club whose file lists a player takes him from his old club", now with the old club's file not imported.
*For the app:* no change. The export check's rule "no player ID in two club files" stays.
*Still unknown:* nothing.

### 7. "PES default image" markers, both ways
**Partly answered.** *Seen:* BARCELONA SC's crest after handing it back: "The old one". SPORT BOYS: "Another picture",
"sba cres". BOTAFOGO SP after the image import: "Another picture", "same crest bfc". "the team cannot edit the emblem
anyway. option disabled in team edit.." Kits and sponsor board: "CANT TEST THE REST NOW".
*Inference:* neither direction worked for crests. A blank crest (0xFFFF, no name) does not restore the game's own
crest. Crest number 0 with an image name does not give a crest to a team whose crest the game supplies.
*For the app:* the rule "PES default images" (rule book; `ofOwnSlot`, `pesOwnTag`, `msRemove` in `js/app-boot.js`).
*Remove reference* must not promise "the slot shows the game's own image" for a crest. Choosing a crest for a
PES-default slot should be off for teams whose emblem the game locks, until a way that works is found.
*Still unknown:* home kit and sponsor board in both directions (same files, look only). Whether a crest *number* other
than 0 is needed for the image to show (see 26).

### 8. A team-info file with the setting on
**Answered.** *Seen:* OFF: name "CARACAS", "25 players". ON: name "T08 CARACAS", players "Emptied", "25 places total,
all show "---"", "crest changed to C".
A team file with no players must never be imported with *Apply player and squad data* on: it wipes the squad.
*For the app:* the export must never write a team file without its players, and the export notes should say so. If
the studio has a "team info only" export, it needs the warning or removal.
*Still unknown:* whether the OFF import was accepted (not pressed), and why the name did not change with OFF. The
crest "C" on the ON import.

### 17. Licensed team fields; "name may be fixed" teams
**Partly answered.** *Seen:* AC MILAN shows "T17B AC MILAN". AAB: "no idea what the old was".
*For the app:* AC MILAN is not a fixed-name team; `crTeamNames` and the "name may be fixed" tag can drop it.
*Still unknown:* AAB's short name, stadium, manager, crest and kit. No new import is needed: the old values are AAB,
Aalborg Portland Park, MARTÍ CIFUENTES, the game's own crest and kit; the file's are T17, T17 TEST STADIUM,
T17 MANAGER, CSKA SOFIA's crest and kit. The results page should show the old value beside each button.

### 18. What the game keeps of a deleted team
**Answered.** *Seen:* ORLANDO CITY shows "Both by name"; NASHVILLE SC is "Gone, squad shorter".
An ID freed in the studio by deleting a team can be given to a new player of another team. The game shows the new man,
and the old team, still in the game, just loses those players.
*For the app:* *Allocate free IDs* may reuse IDs of players of a deleted team. No "---" is left at the old team.
*Still unknown:* nothing for the app.

### 24. A team's country number
**Answered.** *Seen:* "Unchanged".
*For the app:* the country field of a team file decides nothing visible; the studio can keep writing the option file's
value and need not offer it as an edit.

### 25a. Why complete squads show "---"
**Partly answered.** *Seen:* MANCHESTER CITY "3 slots with ---"; FEYENOORD "1 --- slo"; VILLARREAL CF "All by name".
Import order is ruled out for MANCHESTER CITY (third row of the question's table). A complete file can still show
"---".
*For the app:* the health check *Squads that will show "---"* cannot yet say which players. No code change yet.
*Still unknown:* which players are the "---" rows and how many rows each squad has. The fastest test is to look, not
import: note the names missing at MANCHESTER CITY and FEYENOORD, and count VILLARREAL CF's rows (23 expected).

### 25b. New players on new IDs
**Answered for the IDs tried.** *Seen:* all three files refused, "players who cannot be imported".
*Inference:* IDs that no file in the game holds, placed far above the highest ones, are refused, at least in the
bit 30 range.
*For the app:* `NEW_IDS_TESTED` in `js/app-game-files.js` stays `false`. The rule "never a made-up ID" stays.
*Still unknown:* a new ID just above the option file's highest (0x40021728, 0x800000A0), and a free ID inside the
used range. One player per file, so each range gives its own answer.

### 25e. A different man on another club's ID
**Partly answered.** *Seen:* PEÑAROL shows T25E TAKEN ID "By name". "cant see both GUARANÍ, or E. BENÍTEZ's".
With question 18: writing a new man over an ID the game holds works and shows the file's name.
*Still unknown:* what GUARANÍ has in his place (look only).

### 26. Team emblems
**Partly answered.** *Seen:* EVERTON FC, CSKA SOFIA, ATLANTA UNITED: "A third club's" ("MSB", "BJR", "CUNTURIP").
AZ, JAPAN, THE LEGENDS: "Its own".
A team file can change the crest of a team whose name it can change, and cannot where the name is fixed (the Classic
Teams keep theirs although the name changes). But the crest that showed was not the one the file named.
*For the app:* `CR_GROUPS` *Team emblems* column (`js/app-boot.js`): ✕ for the game's own licensed leagues, national
teams and Classic Teams. For the others it is not a clean ✓ yet.
*Still unknown:* how the game picks the image. One test: a team that can change, given (a) its own image name with
another team's crest number, (b) another team's image name with its own crest number.

### 28. THE ICONS and THE LEGENDS
**Mostly answered.** *Seen:* both accepted. Names "Changed". THE LEGENDS' crest "Its own"; its players show as T86:
"No". THE ICONS: "32 PLAYERS". THE LEGENDS' code with another squad: "NACIONAL's players", "23 players".
*For the app:* Classic Teams row of `CR_GROUPS`: team name ✓, emblem ✕, players (who is in the squad) ✓, number of
players ✓. A Classic player's own name cannot be changed by the file.
*Still unknown:* whether NACIONAL lost its players to THE LEGENDS (expected, by the answered fact). Why 32 and not 33
(see the shared IDs above).

### 30. National team squads
**Partly answered.** *Seen:* R. BELLANOVA, B. HENRICHS and K. PIĄTEK "By name". BELGIUM "No "---" row".
B. HENRICHS "Still there" at RB LEIPZIG. R. BELLANOVA "Gone" from his club, "his club has only 11 players".
Step 2: T30 Y. CARRASCO and T30 P. FRANKOWSKI "Not at all", both files accepted.
*Inference:* *Repair the squad* is right for a player his club's file holds: he shows in his country, and Germany's
case shows he stays at his club. A player no team file holds cannot be brought by a national team's file: the file is
accepted and he is left out.
*For the app:* `sqRepair` and `sqFill` (`js/app-health.js`) keep the fill from the club's record. *Also write players
no game file has* should go, or say plainly that the game leaves such a player out; the repair removes that place.
*Still unknown:* ATALANTA BC. Its file has 25 players and nothing imported takes them, so "11 players" needs a second
look before the table's row "gone from his club" is believed. SALERNITANA was not found.

## Results where the test file or the page was at fault

- **25b:** three files, but only one clean answer. Each file should have carried one ID range, and one should have
  used an ID next to the highest in use. The IDs were all far outside it.
- **28, THE ICONS:** the file kept two players whose IDs KØBENHAVN's file also uses, so the count of 32 does not
  measure what it was meant to.
- **17, AAB:** the page did not say what the old values were, so the user could not judge.
- **25e, 30 (POLAND), 30 (BELGIUM step 2):** the page named clubs without their league, at the time (GUARANÍ,
  SALERNITANA), or named one that is not in the game under that name (AL SHABAB).
- **8, OFF:** no Accepted or Refused recorded.
- **25a:** the page asked for a button only; the names of the missing players and the row count are what is needed.
- **26:** the test proves the crest changes but cannot say why the wrong one shows, because number and name were
  changed together.

## Proposed edits (not made)

`docs/GAME_TESTS.md`
- Fill the **Result** lines of 2, 8, 18 and 24 with the answers above and mark them *Answered*.
- 7, 17, 25, 26, 28, 30: *Partly answered*, with what is left as listed under "Still unknown".
- "Already answered in the game": add
  - a team file with no players, imported with the setting on, leaves every squad place as "---";
  - with the setting off, the same file changed neither the name nor the players;
  - a player on an ID no team holds is left out silently when the ID is an ordinary one, and the file is refused when
    it is a far-off created ID;
  - a new man written on an ID another club holds shows by name at the new club, and the old club is one shorter;
  - AC MILAN takes a name from its file;
  - Classic Teams take a name and a squad from a file, not a crest and not player names;
  - a team's country number changes nothing in Edit.

Rule book (`pes21-rules`)
- "Never a made-up ID" and "The lock on new IDs": add test 25b of 1 December as the **Why**.
- "PES default images": a blank crest does not restore the game's crest; crest number 0 with a name does not show on a
  team whose emblem the game locks.
- "Squads the game can't show whole": the repair from the club's record is tested; players no file holds are left out
  by the game.
- New rule: never export a team file without its players.

Code (after the user agrees)
- `js/app-boot.js`: `CR_GROUPS` cells for Classic Teams and for emblems of fixed-name competitions; the *Remove
  reference* wording.
- `js/app-health.js`: the option *Also write players no game file has*.
- The export check: warn when a created ID is listed by two club files (24 cases in the current export).

---

## What went wrong with the test set itself (written 1 December 2026, after the user stopped)

The user: "check why your test created so much junk. don't waste my time and effort. give me clean way forward."

### AL FATEH's file was refused (`b10_t115_05_2402.ted`)

- *From the files:* the test file is the studio's AL FATEH file from the export of 29 November. 21 of its 33 players are
  on IDs that are in no team of the option file (new IDs such as 0x400191BA, and 54957 to 54970).
- *From the build script:* every test file was to start from "what the game holds". For that, the script kept a list of
  the 48 team codes the game refused on 29 November, typed by hand. 19 of the 20 Roshn Saudi League codes are on it.
  2402 is the one that is missing.
- *Inference:* the game refused AL FATEH on 29 November as it did the other 19, and holds the option file's team on that
  code (BORNEO FC). The test file handed it the refused file again. Today's question 25b result says the same thing:
  files with players on new IDs are refused. The user did not give the game's message for this file.

### Why the set had so much in it that was no use

| What | Why it happened |
|---|---|
| Batch 10: 361 files in 28 "tests" | Copied whole from the design of 24 November without asking what a file can prove. Each file is an existing team's own file on its own code. No team file names a league, so none can add a team to one. The 28 tests repeat the same teams. |
| League names the user's game does not have | The rows took PES's own league names from the old page ("English 2nd Division") instead of the option file's ("Sky Bet Championship"). The project rule is to answer from the option file once it is loaded. |
| A file the game cannot take (2402) | The base of every file rested on a hand-typed list, never checked against the files. A check for "players on IDs no option-file team has" would have caught it. That check is run now on what is left: batch 11 has none. |
| Results that cannot be explained (26, 28 THE ICONS, 25b) | Two things changed in one file (crest number and name; squad size and shared IDs; several kinds of new ID). One change per file is the rule for the next set. |
| Rows the user could not answer (AAB, AL SHABAB, SALERNITANA, 25a) | The page did not show the value before the import, named teams by a name the game does not use, or asked for a button where a count was needed. |
| 445 files in one folder | Done and undone batches, team and competition files together. |

### What is left, and the folder for it

`D:\PES21-local-test\final-exports\game-tests-left\WEPES`, 52 files: batches 7, 8, 9 (12 competition files, questions 13
and 32), batch 12 (8 files that put the competitions back) and batch 11 (32 files that put back the teams batches 1 to 6
changed). Batch 10 is dropped. Checked for batch 11: every file is the 29 November file the game accepted or the option
file's own, and none lists a player ID that no option-file team has.

Not put back by any file: the crest picture `T07 NEW CREST.png` stays among the game's images. ATALANTA BC with 11
players is not caused by any test file (its file has 25 and no test file takes them); it needs a look after batch 11.

### Rules for the next set of tests

1. The user picks the questions from a tick list first (already a standing rule).
2. One change per file, and a control file beside it.
3. Every file is checked before it is handed over: valid, 30 characters or fewer, and no player ID the game does not have
   unless that is the thing under test.
4. Every row names the team and league as the user's game shows them, and shows the value before the import.
5. No test whose file cannot change what the row asks about.
