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
| RLR episode handbook scan | trig_01QDKx8VzptrYNCQY4k5iUxt | Mon 3:00am | Weekly report of RLR pearls that map to Handbook chapters | A weekly report nobody was asked to act on | Friday intellectual session reads recent RLR episodes directly, optionally |

## Status on 2026-12-11

- Paused by Claude: Evening check-in, Daily logbook task snapshot, Logbook backfill check, Week Ahead handoff watcher.
- Needs Patrick: Heartbeat and Morning brief (HTML) belong to the morning-brief Check-ins channel and can only be switched off at claude.ai/messages, Settings, Notifications (on a computer). The RLR scan is bound to its own session; switch it off from its row in the app's scheduled tasks.

The RLR episode notes, the Curbsiders notes and the LTC Handbook itself are untouched.
