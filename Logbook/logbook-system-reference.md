---
rewritten: 2026-12-11
about: >-
  Short reference for every task that writes daily notes. Governing rules are in [[_Operating Charter]].
  The 3,000-word version is in _Archive/2026-12 governance/originals/logbook-system-reference.md.
---

# Logbook System Reference

The logbook is Patrick's record of substantive professional work, with room for personal notes when he captures them. Captures come in by voice (Claude voice mode in the car, Wispr Flow recordings and Flow Notes) and by forwarded "log" emails; scheduled tasks file them. Patrick never fills in a note by hand unless he wants to.

## When a note exists

A daily note is created only when something is captured for that day. A day with nothing captured has no note, and a missing note is never a gap to fill.

## Template

`Logbook/Daily/YYYY-MM-DD-dd.md` (dd = Mo Tu We Th Fr Sa Su), from `Logbook/Templates/Daily.md`. The first line is the weekday name; Obsidian adds the date. Sections, all optional:

- **Where** — the facility if Patrick was rounding; otherwise omit.
- **Work** — substantive administrative and leadership work, significant discussions, decisions and genuine follow-ups. One paragraph per item, opening with a bold lead sentence. Add an approximate duration when a calendar entry or Patrick's capture gives one ("about 45 minutes"); never invent one. Routine rounds need a line at most.
- **Personal** — only what Patrick chose to capture.
- **Journal** — reflection, in his words.
- **Training** — only if he captured it; never pulled in to fill the section.
- **Inbox** — something left for Patrick to do that he committed to. Ideas go nowhere unless he asks.

Older notes carry Today's focus, Tasks, Outcome and Tomorrow's top 3. Leave them as they are; new notes do not use them.

## Voice and privacy

First person, Patrick's words, tidied only for dictation. Full sentences, no interpretation beyond what he said. Person-first language, generic drug names. "Dr. Ritchie" in a transcript is Dr. Rucci. Never carry patient names, ages, diagnoses tied to a person, dates of birth, MRNs, room numbers or facility-identifying case details into the vault; reduce a case to the question it raised.

## Pointers

Work on something with its own `Projects/` note gets one line in the daily and "See [[note]]." Requests for Claude go to `Logbook/For Claude.md`.

## Weekly and monthly

The Sunday Week Ahead task writes the Handoff in `Logbook/Weekly/YYYY-Www.md` unattended. There is no weekly Rollup. After a month closes, the first Sunday run writes `Logbook/Monthly/YYYY-MM.md` from that month's notes and moves them to `Logbook/Daily/Archive/YYYY-MM/`.
