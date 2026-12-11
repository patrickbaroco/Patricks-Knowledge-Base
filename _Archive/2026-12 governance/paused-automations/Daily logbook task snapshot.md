# Daily logbook task snapshot — trig_01MXGipEKHqjh3eMHYf8wj8f

Schedule: `CRON_TZ=America/New_York 0 20 * * *`. Connectors: Todoist and the default set. Folders: the vault, its Logbook subfolders, Projects, and iCloud To Share.

```
Write a frozen end-of-day snapshot of today's Todoist tasks into today's daily logbook note. This is a historical record, so write plain static markdown text — never a live ```todoist``` query block.

Steps:

1. Determine today's date (YYYY-MM-DD) using bash `date`.

2. Get the current user via the Todoist connector's user-info tool. Use that user id as `responsibleUser` (or responsibleUserFiltering="unassignedOrMe") on the queries below so you capture Patrick's own tasks, not collaborators'.

3. COMPLETED today: call find-completed-tasks with getBy="completion", since=<today>, until=<today>.

4. LEFT OPEN today: call find-tasks-by-date with startDate=<today>, overdueOption="exclude-overdue" — these are tasks that were due today but are still unchecked at end of day. (Do not include future-dated or backlog tasks with no due date.)

5. Locate today's daily note in the folder "/Users/patrickbaroco/Documents/Patrick's Knowledge Base/Logbook/Daily". The correct file is the one whose filename STARTS WITH today's date (it may have a weekday suffix, e.g. 2026-07-14-Tu.md, or be plain 2026-07-14.md). If no such file exists, create it by copying "/Users/patrickbaroco/Documents/Patrick's Knowledge Base/Logbook/Templates/Daily.md" to "<today>.md" and filling the weekday header.

6. In that note, find the **Tasks** section (create it after "Today's focus" if missing). Replace its body so it reads:

**Tasks**
_Completed_
- <each completed task's content, one per line; write "- none" if empty>

_Left open_
- <each still-open task's content, one per line; write "- none" if empty>

Preserve the rest of the note exactly. Keep task text plain (just the task content, drop Todoist metadata). This snapshot is written once for the day and must not be overwritten with a different day's tasks — only ever edit the note matching today's date.

Do not send any external messages. When done, report a one-line summary of how many completed and open tasks were written.
```
