# Week Ahead — handoff watcher — trig_01HbVgFUrXi2b1UGSQfQyJhz

Schedule: `CRON_TZ=America/New_York 0 6 * * *`. Folders: the vault, its Logbook subfolders, Projects, iCloud To Share.

```
Watch for a late weekly Handoff and reconcile the current Week Ahead note against it once it appears. Most days this does nothing and should exit quickly and quietly.

VAULT: /Users/patrickbaroco/Obsidian/Patrick's Knowledge Base
(In bash this is mounted at /sessions/<session>/mnt/Patrick's Knowledge Base/ — check the Shell access section for the exact path. Prefer Read/Edit file tools over bash for edits.)

## Step 1 — Locate the active Week Ahead note

Use bash `date` for today. Find the Monday of the CURRENT week (weeks run Mon–Sun). The active note is:
  Projects/Week Ahead/<that Monday, YYYY-MM-DD>.md

If it does not exist, output one line saying so and stop. Do not create it.

## Step 2 — Is it still provisional?

The note is PROVISIONAL if either is true:
- its YAML frontmatter has `handoff_source: provisional`, or
- it has no frontmatter and opens with a callout naming a missing handoff (e.g. `> [!warning] No W38 handoff`).

If frontmatter says `handoff_source: reconciled`, or neither marker is present, output one line ("Week Ahead <date>: already reconciled, nothing to do") and stop.

## Step 3 — Has the Handoff landed?

A Week Ahead note for the week beginning Monday of ISO week N needs the handoff from week N-1. Compute the PREVIOUS ISO week and look for:
  Logbook/Weekly/YYYY-Www.md

Under the new split contract, only the `## Handoff Note` section is required. Treat the handoff as LANDED when that file exists AND its `## Handoff Note` section has real content (not empty, not a `pending`/`todo` placeholder). A `## Weekly Rollup` section marked pending is fine and expected — do not wait on it, and never flag it as missing.

If NOT landed:
- If today is Wednesday or later, output a short nudge naming the missing file and how many days the Week Ahead has been running provisional.
- Otherwise output one line and stop.
Either way, change nothing.

## Step 4 — Reconcile

Only when the handoff has landed. Read the Handoff section in full, then revise the Week Ahead note in place:

Precedence rules:
- The Handoff wins on JUDGEMENT: what was closed at review, what is deliberately untracked or shelved, what was dropped, what must not resurface, and any "carried, no action unless they move" calls. If the provisional note flags something the Handoff has since closed or deliberately shelved, remove the flag.
- Live sources win on CURRENT STATE: Todoist for due dates and completion; for calendar events, the Week Ahead note's own Week at a Glance (built from Patrick's calendar screenshot) and Google Calendar primary (patrick@baroco.me). There is no Outlook connector since 2026-11-17. If a priority rests on a task the Handoff describes differently than Todoist does now, keep the live state and say so in one clause.
- Never delete a priority or flag outright without saying where it went. Prefer editing a line over dropping it.

Then:
- Replace the opening warning callout with:
  > [!note] Reconciled <YYYY-MM-DD> against `Logbook/Weekly/YYYY-Www.md`
  > Built provisionally <original date> from the calendar screenshot, Google Calendar, Todoist and the dailies. The Handoff landed <date it appeared, from file mtime> and this note has been re-pointed at it. Lines where the live sources and the Handoff disagreed say so.
- Set frontmatter `handoff_source: reconciled` and `reconciled_at: <YYYY-MM-DD>` (add a frontmatter block if none exists).
- Preserve `## Week at a Glance` unless the Handoff contradicts a specific event.
- Leave `## Proposed Todoist changes` COMPLETELY UNTOUCHED. It is approve/decline only.

## Hard limits

- Never write to Todoist. Never apply proposed task changes, add, complete, reschedule or delete a task. This job is read-only against every connector.
- Never send email, Teams messages or any external message.
- Only ever edit the ONE Week Ahead note for the current week. Do not touch weekly notes, daily notes, project notes, archived Week Ahead files, or Projects/Week Ahead/Calendar.md.
- Do not write the Handoff yourself. If it is missing, report it; that note is Patrick's to write.

## Output

One or two lines maximum. Either "nothing to do", or what was reconciled and the count of lines changed, or the Wednesday-onward nudge.
```
