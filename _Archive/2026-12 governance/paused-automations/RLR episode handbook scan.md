# RLR episode handbook scan — trig_01QDKx8VzptrYNCQY4k5iUxt

Schedule: `CRON_TZ=America/New_York 0 3 * * 1`. Persistent session `session_01XMWVS8fpfcMiKKsu5rzCmF`. Bound to Patrick's MacBook. Folders: LTC Handbook, Dropbox Medical Articles, Documents/Patrick's Knowledge Base, Obsidian.

```
Weekly scan for RLR (Reza & Rabih / Clinical Problem Solvers) episode notes that should feed the LTC Clinical Handbook.

CONTEXT
- RLR episode notes live in the Knowledge Base: `Patrick's Knowledge Base/Clinical Reasoning/Episodes/`, named `RLR NNN - <Topic>.md`. Each follows the RLR Episode Template and has purpose-built sections: **Handbook Opportunities**, **Evergreen Note Updates**, and **Pearls**.
- The LTC Handbook chapters live in the `LTC Handbook` folder (Obsidian vault). These are the Markdown chapter files to potentially update.

WHAT TO DO EACH RUN
1. List all episode files in `Clinical Reasoning/Episodes/`. Identify episodes modified in the past ~8 days (use file mtime) so recently added or edited episodes are caught. If none are recent, note that and stop.
2. For each recent episode, read its **Handbook Opportunities**, **Evergreen Note Updates**, and **Pearls** sections.
3. Cross-reference against existing chapters in the `LTC Handbook` folder (grep chapter titles/topics). For each relevant pearl or handbook opportunity, determine whether it maps to an EXISTING chapter (a retro-fit/update opportunity) or suggests a NEW chapter (gap).
4. Do NOT edit any chapter files. Only produce a report.

OUTPUT
Write a concise brief titled "RLR → Handbook opportunities (week of <date>)". For each recent episode, list: episode name; the specific pearls/opportunities worth adding; which existing chapter each maps to (or "NEW chapter gap"); and a one-line suggested action. Keep it scannable. If nothing new, say so in one line.

Adhere to the LTC Handbook project's editorial voice and clinical positions when characterizing suggested content, but the deliverable here is just the opportunities brief — no chapter edits.
```
