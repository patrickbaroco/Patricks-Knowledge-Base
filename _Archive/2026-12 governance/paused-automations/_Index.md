---
type: archive
created: 2026-12-11
about: >-
  Scheduled tasks paused on 2026-12-11 under the Command Center reset. Each one stays stored, disabled,
  in Claude's scheduled-task list; nothing here is deleted automatically. The prompt files beside this
  index are verbatim copies so a task can be rebuilt even if the stored one is ever lost.
---

# Paused automations (2026-12-11)

To restore one: ask Claude to re-enable it by name or ID. The stored task keeps its schedule, connectors and folders. If it is gone, the prompt file beside this note rebuilds it.

Paused tasks are never deleted automatically. The sunset review lists them once after 30 days; deletion happens only on Patrick's word.

| Task | ID | Schedule (ET) | What it did | Why paused | Absorbed by |
|---|---|---|---|---|---|
| Heartbeat | trig_0142Um5fMhCQETTk3tCuHG5J | 7:36am, 10:36am, 1:36pm, 4:36pm, 7:36pm (UTC cron `36 0,12,15,18,21 * * *`) | Morning-skill check-in every three hours | An inventory five times a day; duplicates the morning plan | Morning plan; replanning on request |
| Morning brief (HTML, v107) | trig_01JF2YoZpU57hnqBufeRnap3 | 8:06am (UTC cron `6 13 * * *`) | HTML morning brief from the morning skill | Duplicates the Obsidian brief | Morning plan in Today.md |
| Evening check-in | trig_017V75iknoP5QLcGSyk5hGUG | 6:43pm daily | Push plus five-question evening check-in and top-3 setting | Evenings free of Command Center obligations | Workday capture reminders; morning plan |
| Daily logbook task snapshot | trig_01MXGipEKHqjh3eMHYf8wj8f | 8:00pm daily | Wrote Todoist completions into the daily note, creating empty notes | Created empty daily notes; Todoist history is queryable | Sunday Handoff reads Todoist activity directly |
| Logbook backfill check | trig_01VXqHrVNJLd8X83AqiRiqQh | Thu and Sun 6:00pm (UTC cron `0 22 * * 0,4`) | Hunted for empty dailies and asked Patrick to backfill | Existed to collect backfill debt; last run abandoned | Nothing; missed days create no backlog |
| Week Ahead handoff watcher | trig_01HbVgFUrXi2b1UGSQfQyJhz | 6:00am daily | Reconciled a provisional Week Ahead once a late Handoff landed | The Handoff is now written unattended before the Week Ahead | Sunday Week Ahead task |

## Status on 2026-12-11

- Paused by Claude: Evening check-in, Daily logbook task snapshot, Logbook backfill check, Week Ahead handoff watcher.
- Paused by Patrick: Heartbeat and Morning brief (HTML), by turning Check-ins off at claude.ai/messages, Settings, Notifications. Turn Check-ins back on to restore both.
- Kept by Patrick's decision: the RLR episode handbook scan (trig_01QDKx8VzptrYNCQY4k5iUxt).

The RLR episode notes, the Curbsiders notes and the LTC Handbook itself are untouched.

## Replaced on 2026-12-11 (old task paused with its prompt intact; new task created beside it)

To roll back one of these: pause the new task and re-enable the old one.

| Old task (paused) | Old ID | New task | New ID |
|---|---|---|---|
| Obsidian morning brief | trig_01S8dzfDDkavxs99Hohwcyai | Daily planner (morning plan) | trig_015oYay5YjX3A6Yw5GkiCCyV |
| Car brief and voice sync | trig_01NSqLawAjnCB7H7RC7inRYS | Car plan and voice sync | trig_01CFRHjS5HJNJ1sxkgZZMiPc |
| Week Ahead — Sunday evening | trig_01EHAWrSYifCKtWahfJBcLea | Sunday Handoff and Week Ahead | trig_01KM72dtEW6wxje6gYgUFUXZ |
| Apple Card receipts and subscription watch | trig_011YhF2K34UhvJqd4QAETxvy | Apple Card watch (renewals and unusual charges) | trig_01FrKmGVKACSw9ryj7Jxp4sU |
| Daily Gmail triage | trig_01S57uPaRfmC2ZkUpRQ4YYts | Gmail triage (morning and midday) | trig_01KeLw8tS14VE6AEP7MMVxm1 |

Untouched and still running: Daily spending + cash check, Household allowance app refresh, Sunday finance review, Logbook email intake, RLR episode handbook scan, South River daily forecast, Mossy Creek Monday and Tuesday runs. Morning news brief and Weekly recipe review were edited in place (below).

## Edited in place on 2026-12-11 (small changes; old wording kept here)

- Weekly recipe review (trig_01PJAuLaDLHwexCjfvrPeKHL): removed "Ask which ones he saved — his picks are the calibration signal for tuning future runs." Calibration is now written only if Patrick volunteers his picks.
- Morning news brief (trig_01X6S6C73ERkpurAsZHadBai): added a seventh beat, "Worth a look" (up to 2 lighter, less obvious items, 7-day window); the note's cap rose from about 750 to about 850 words. Removing that beat restores the old behavior.
- Sunday Handoff and Week Ahead: gained a monthly sunset check that proposes at most one pause as a Monday decision and never changes a task itself.
