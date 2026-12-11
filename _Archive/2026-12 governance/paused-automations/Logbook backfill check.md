# Logbook backfill check (Thu + Sun evenings) — trig_01VXqHrVNJLd8X83AqiRiqQh

Schedule: UTC cron `0 22 * * 0,4`. Connectors: Era_Context, Todoist, Claude_Code_Remote. Last run (10 Dec 2026) was abandoned.

```
Check Patrick's Obsidian logbook for missed days and backfill them before the gap grows past recall.

VAULT: /Users/patrickbaroco/Obsidian/Patrick's Knowledge Base
Daily notes: Logbook/Daily/YYYY-MM-DD-Dd.md (day codes Mo Tu We Th Fr Sa Su)
Weekly notes: Logbook/Weekly/YYYY-Www.md

STEP 1 — Find the gap.
List Logbook/Daily/ and check the last 5 days. A day counts as MISSING if the file is absent OR exists but is an empty template (under ~200 bytes / no content under the section headers). Patrick opened an empty template once and never came back to it — that is the failure mode this task exists to catch.

If nothing is missing, send Patrick a one-line note saying the log is current and stop. Do not manufacture work.

STEP 2 — Build an evidence brief before asking him anything.
Sources, in order of value:
1. Projects/Week Ahead/YYYY-MM-DD.md for the current week — the planned calendar: facilities, meetings, times, flagged conflicts. If it exists, this is the backbone. Ask "did these happen?" not "what did you do?"
2. Todoist find-activity (completed AND added) for the gap window. CRITICAL: event dates come back in UTC and Patrick is America/New_York. Subtract 4h during EDT, 5h during EST. Getting this wrong misfiles evening activity to the next day.
3. Vault file mtimes (these ARE local, no conversion):
   find "Patrick's Knowledge Base" -name "*.md" -newermt "YYYY-MM-DD" -not -path "*/.obsidian/*" -printf "%TY-%Tm-%Td %TH:%TM  %p\n" | sort
   Timestamp clusters reveal project sessions.
4. Project note frontmatter (started:, last_touched:) — more reliable than mtime for files that were later moved.
5. git log — the vault is a repo but is committed irregularly. Check before relying on it.

STEP 3 — Ask Patrick only about what no tool can see.
Which facility he actually rounded at, and what was said in any meeting. Never assert meeting content from a calendar entry — the Week Ahead note says scheduled, not happened. Present the whole day-by-day brief up front so he can see the shape, then ask specific questions. Specific questions get real answers; open ones get shrugs.

His schedule as of 2026-08-17 (confirm, don't assume — it may have changed):
- Mon: Summit Square + admits at ANR
- Tue: regulatory + acute visits at ANR, admits at Bridgewater (BRC)
- Wed: regulatory + ALF visits at BRC
- Thu: office hours 8am (clinical case review); no facility rounding
- Legacy IDT every other week

STEP 4 — Write the notes.
Match the existing format exactly — read a recent daily note first. Sections: weekday name, then **Where**, **Today's focus**, **Tasks** (_Completed_ / _Left open_), **Work**, **Personal**, **Inbox**, **Outcome**. Include Work and/or Personal only where each applies. Depth lives in project notes; the daily is a pointer.

LOWER FLOOR: a day with one line under **Where** and one under **Work** is a complete, acceptable daily note. Do not push Patrick to fill every section. A thin note beats a missing one, and the empty-template failure happens when the full structure feels like too much.

Deliver each file with SendUserFile, then commit it to the vault path with device_commit_files.

STEP 5 — Sunday only: check the weekly.
If the just-ended week has no Logbook/Weekly/YYYY-Www.md, offer to write it once the dailies are in. Follow the structure of the most recent weekly: rollup narrative, "By the numbers / highlights", then a "Handoff Note" with open items, #someday items, and ongoing threads. Carry forward unresolved items from the previous week's handoff and say plainly which ones did not move.

Also check whether Projects/Week Ahead/ has a note for the coming week — that note is the scaffold the dailies depend on, and its absence is what caused the nine-day gap in August 2026.
```
