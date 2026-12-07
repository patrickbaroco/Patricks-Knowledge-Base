---
title: Running the Committees in Microsoft 365 — Site and Operations Plan
type: operating plan
status: draft, for Patrick's review
created: 2026-12-05
related:
  - "[[referral-routing-procedure]]"
  - "[[lindsey-committee-duties]]"
  - "[[it-request-committee-site]]"
  - "[[19-quarterly-aggregate-report]]"
  - "[[Clinical Governance]]"
---

# Running the Committees in Microsoft 365

*How the CQC and PRC would run day to day on Microsoft Teams and SharePoint, built to Jeff Wells's records rules of December 4. Draft for Patrick. The routing procedure (§§ 7–8) states the rules; this plan says how the systems carry them out. The request to IT is a separate page (`it-request-committee-site.md`) so it can be handed over without this one.*

---

## 1. The short version

**Everything lives in one private Microsoft Team, "Clinical Review," that only people who have signed a confidentiality acknowledgment can join.** Inside it, each body of records gets its own locked room (a "private channel"), with its own member list: PRC cases, CQC protected work, the Coordinator's restricted files (case log and case key), a drop-box area for clinicians, and one room per hearing when a hearing happens.

**The locks Jeff asked for are settings IT turns on**: no guests, no sharing outside Eventus, a label on every file that stamps the legend and blocks printing, downloading and forwarding, and an audit log of who opened what. Some of these come with Eventus's existing Microsoft licenses and some need an add-on. Section 6 says which, and what we do if we don't have the add-on.

**Lindsey runs the work from a case log built as a Microsoft List** (a shared spreadsheet that lives on the site, with date reminders). The quarterly report to the CMO and COO is counted from that list onto the quarterly report template (Template 19), which names no one.

**Nothing in Jeff's email is excessive.** It is the standard advice for keeping peer review records privileged. Section 9 notes three places where applying it literally would collide with something the charters promise clinicians, and how the plan handles each.

---

## 2. Teams and SharePoint in plain terms

**Teams and SharePoint are the same system seen from two sides.** Teams is where people meet, post and see files. SharePoint is where the files are actually stored. Every Team has a SharePoint site behind it, and when you open the Files tab in Teams you are looking at that site.

| Term | What it means here |
|---|---|
| **Team** | A workspace with a member list. Being a member of "Clinical Review" lets you into its general area and nothing more. |
| **Channel** | A room inside the Team. A standard channel is open to every Team member. |
| **Private channel** | A room with its own member list and its own SharePoint site. People in the Team who are not members of the private channel can't see its files. Since 2026 a Team can have hundreds of these, and meetings can be held in them. |
| **Library / folder** | Where documents sit inside a site. A single folder can be given its own access list, narrower than the room it sits in. |
| **Sensitivity label** | A tag attached to a file or an email that travels with it. It can stamp a header and footer, encrypt the file so only named people can open it, and block printing, copying and forwarding even after the file leaves the site. |
| **Retention label** | A tag that says how long a file must be kept and stops anyone deleting it before then. |
| **Audit log** | Microsoft's record of who opened, edited, downloaded or shared each file. IT can search it. |
| **Microsoft List** | A table that lives on the site, like a spreadsheet with columns for dates and choices, that can send reminders. |
| **Shared mailbox** | One email address (clinicalreview@…) that several named people can open. Mail sent from it comes from the committee, not a person. |

---

## 3. The site

**One Team, hidden from Eventus's directory, owned by Patrick and Lindsey, with five kinds of room.** Each room's member list is the "need to know" Jeff asked for, written down.

| Room | Kind | Who is in it | What goes in it |
|---|---|---|---|
| **General** | Standard channel | Every person with a committee role who has signed Template 14: members of both committees, Department Chairs, the alternate, counsel, panelists and outside reviewers while serving | The governance record (PRC § 13.1(a)): adopted charters, the Authorization, adopted procedures, blank templates, meeting calendar, quarterly reports. **No case material, ever.** |
| **PRC Cases** | Private channel | Chair, Coordinator, alternate, counsel, PRC voting members | One folder per PRC matter, PRC minutes, screening records |
| **CQC Protected** | Private channel | Chair, Coordinator, alternate, counsel, CQC members | CQC concern reviews (Template 05), audit observations and individual review reports, CQC minutes |
| **Restricted** | Private channel | Chair, Coordinator, alternate, counsel | The case log, the case key, signed confidentiality acknowledgments and their register, the access register, audit-log exports, correspondence with counsel about the program |
| **Exchange** | Private channel | Chair, Coordinator, alternate | One folder per matter in which a clinician sends documents, shared with that clinician alone (routing procedure § 8.2) |
| **Hearing PRC-YYYY-NNN** | Private channel, one per hearing | Presiding officer, hearing panel, Coordinator, counsel | That hearing's record, kept apart from the case record (PRC § 13.1(c)) |

**The CQC's open record does not go on this site.** Adopted standards, review guides, education material and enterprise or territory audit results are meant to circulate and carry no legend (CQC § 8.1(a)). They belong on an ordinary Clinical Excellence site where anyone can read them. Keeping them off the committee site also keeps the committee site's locks from getting in the way of material that is supposed to travel.

**HR files, credentialing files and the EHR stay where they are.** Nothing on this site links into them and nothing is copied out to them (PRC § 3.5).

### 3.1 Inside a PRC case folder

**Each matter gets one folder named with its case number, with the same six subfolders every time,** so anyone who opens it knows where to look.

```
PRC-2027-004/
  01 Intake and routing        intake form, referral, routing confirmation
  02 Screening                 conflict attestations, screening record
  03 Review                    notice, clinician's response, worksheets, panel proposal
  04 Correspondence            every letter sent and received, as sent
  05 Decision                  extract of minutes, outcome letter
  06 Monitoring and exit       intervention plan, monitor notes, exit record
```

Files are named `<case number> — <document type> — <YYYY-MM-DD>` (Template 00). A CQC concern uses the same pattern in CQC Protected with fewer subfolders (01 Intake, 02 Review, 03 Correspondence).

### 3.2 Who can open a case folder, stage by stage

**A PRC member who is a channel member does not automatically see every case.** Each case folder gets its own access list, which Lindsey widens as the matter moves and narrows when it closes. That follows the charter's own sequence and handles recusal without anyone having to promise not to look.

| Stage | Who can open the folder |
|---|---|
| Intake and screening | Chair, Coordinator, alternate, counsel, and the Department Chair screening it (added to the folder alone) |
| Review opened | The above, plus the Review Panel |
| Committee decision | The above, plus the PRC voting members, **minus anyone recused** under PRC § 12.1 |
| Monitoring | Chair, Coordinator, alternate, counsel, and the clinical monitor |
| Closed | Chair, Coordinator, alternate, counsel |

A recused member is removed from that folder's access list on the day the recusal is recorded, and the minutes say so. Where the Coordinator is replaced by the alternate for a matter (PRC § 2.9(c)), Lindsey is removed from that folder the same way.

---

## 4. The locks, mapped to Jeff's email

| Jeff's point | How the site meets it |
|---|---|
| 1. Never mix with personnel, credentialing or medical records | Separate site with its own member list; nothing goes from the site into HR, credentialing or Athena; chart excerpts a review needs are saved in the case folder, and correspondence refers to charts by resident and date (procedure § 8.3) |
| 2. One dedicated repository: private Teams site, no guests, sensitivity labels, audit logging, encrypted, separate from HR and the EHR | One Team, hidden, guest access off, sharing limited to people inside Eventus. A site label locks those settings so they can't be loosened by accident. Files are encrypted at rest by Microsoft, and the file label adds encryption tied to the committee's member list. Audit logging on |
| 2. File names may include the patient's name | We use case numbers only, and names live in the case key (Template 00, procedure § 7.2). This is stricter than Jeff allows; it needs his agreement, not his permission |
| 3. Need-to-know access; disable printing, downloading, forwarding | Room and folder access lists (section 3); file label that blocks print, save-as, copy and forward; a site setting that allows viewing in the browser only (section 6 on licensing) |
| 4. Legend on every page and file | Already in every template's header and footer. The file label stamps it as well on Word, Excel and PowerPoint files saved to the committee rooms |
| 5. Legend only on genuine committee work | The open record lives on a different site with no label (section 3); General holds blank templates and governance documents, which IT can set to carry no label |
| 6. No findings in charts or performance reviews; no committee references in operational email | Procedure § 7.5; calendar invites say "PRC meeting" only (Lindsey's duties § 4); the shared mailbox is the only route for case email |
| 7–8. Nothing to outside parties or for credentialing and reporting without Jeff | Procedure § 7.6; the "Sharing outside Eventus" setting is off, so a file can't be sent outside even by mistake |
| 9. Confidentiality acknowledgments; minutes record deliberations and conclusions | Template 14 is signed before anyone is added to the Team; Template 07 for minutes |

### 4.1 The labels

**Four labels, set up once by IT.** Three of them apply automatically or are built into the templates, so no one has to remember.

| Label | Applied to | What it does |
|---|---|---|
| **Committee Site** | The Team as a whole | Keeps it private, blocks guests and outside sharing, and limits access from personal phones and home computers to the browser only |
| **Committee Record** | Every file in PRC Cases, CQC Protected, Restricted, Exchange and Hearing rooms | Stamps the legend; encrypts the file so only members of the Clinical Review Team can open it; allows viewing and editing, blocks printing, save-as, copy-out and forwarding. Coordinator, Chair and alternate keep full rights so letters can be turned into PDFs to send |
| **Committee Mail – Encrypt** | Letters to clinicians and referrers | Encrypts the email. The clinician can save it and forward it to an adviser, which the charter lets them do (PRC § 5.3, § 10.5(b)) |
| **Committee Mail – Do Not Forward** | Email among members, panelists and monitors | Encrypts, and blocks forwarding, printing and copying |

**The legend is in the templates, not only in the label.** A label can stamp a header, but Microsoft applies the stamp reliably only when a file is opened and saved in Office. A legend typed into the template is there from the first keystroke, so the label is the second layer.

---

## 5. Day-to-day workflows

### 5.1 A concern arrives

1. **It reaches Lindsey** by the committee mailbox, phone, or in person. If it arrives in her own mailbox, she forwards it to the committee mailbox and deletes her copy.
2. **She logs it the same day** as a new row in the case log (a Microsoft List in Restricted). The row has a case number and no names. The names go in the case key, a separate list in the same room.
3. **She saves the concern itself** (the email saved as a PDF, or her note of a call on Template 01) into a new case folder in PRC Cases or CQC Protected, or in Restricted under an X number for a front-door handoff.
4. **She marks the row "Awaiting Chair"** with her proposed route. Patrick gets a List notification that shows the case number only, opens the row, and sets "Route confirmed." Imminent-risk concerns go by phone first (procedure § 3.1).
5. **Front-door handoffs** (billing to Compliance, administrative matters to Management) are forwarded from the committee mailbox, as received, with no legend and no number (procedure § 7.6(1)).

### 5.2 CQC concern review

The Chair or designated member reads the concern and the charts in Athena and writes the Concern Review (Template 05) directly in the case folder in CQC Protected. Lindsey sends any letter (Template 13) from the mailbox and saves the sent copy to 03 Correspondence.

### 5.3 PRC screening and review

1. **Conflict check first.** Each screener signs Template 03 in the folder before Lindsey adds them to it.
2. **Screening** is written on Template 04 in 02 Screening. Screeners discuss by Teams meeting or phone, never by chat.
3. **If the matter opens,** Lindsey sends the notice (Template 09) from the mailbox, with Template 18 enclosed. She creates the clinician's folder in Exchange and shares it with that clinician only.
4. **Panelists** sign Template 03, are added to the case folder, and write their worksheets (Template 06) in 03 Review. They don't download, email or print.
5. **Anything the clinician uploads** to Exchange is moved by Lindsey into 03 Review the same day and acknowledged with Template 17A.

### 5.4 Meetings

- **Invites come from the committee mailbox's calendar** and say only "CQC meeting" or "PRC meeting." No agenda in the invite.
- **The meeting is held in the committee's own room** (a channel meeting in PRC Cases or CQC Protected), so only room members can join.
- **Meeting options:** chat off, recording off, lobby on for anyone not invited. Everyone in the meeting can speak, use their camera and share their screen. If Eventus has Teams Premium, a "Committee Meeting" label also adds a watermark and blocks copying.
- **Documents are shown from the site,** not attached to the invite or sent beforehand. Members open the agenda (Template 07) from the room.
- **A recused member** is admitted only for the items they are not recused from. Lindsey notes the times they leave and return.
- **Minutes** are drafted by Lindsey in the room on Template 07 within [five] business days, certified by Patrick, and filed. A decision on a matter is also saved as an extract into that case's 05 Decision folder.

### 5.5 Deadlines

**The case log does the remembering.** Each clock in Template 02 is a date column. List rules send Lindsey an email reminder [three] business days before each date, and a "Due in 14 days" view shows everything coming up. Reminder emails carry the case number and the step, nothing else.

### 5.6 Closing a matter

1. Lindsey records the close date in the case log.
2. She narrows the folder's access to the closed-stage list (section 3.2) and closes the clinician's Exchange folder.
3. She applies the retention label "Committee Record – Closed" to the folder, which starts the [seven]-year clock and blocks deletion (PRC § 13.8).
4. Monitoring after an agreed resolution (the two later looks) runs from the closed folder's 06 subfolder, with the monitor given access for that period only.

### 5.7 Every quarter

1. **Access review.** Lindsey and Patrick go through each room's member list and each open folder's access list, remove anyone who no longer needs it, and record the review in the access register in Restricted.
2. **Audit check.** IT runs an audit search on the site for that quarter (who opened, downloaded or shared files) and saves the result in Restricted. Anything unexpected goes to Patrick and Jeff.
3. **Quarterly report** (section 7).

---

## 6. What needs an add-on license

**Most of this comes with the Microsoft 365 licenses a company Eventus's size usually holds (E3 or Business Premium). Four pieces need more.** IT can tell us which Eventus has. Each has a fallback that still meets Jeff's rules, with more of the work done by hand.

| Feature | Needs | If we don't have it |
|---|---|---|
| Private channels, shared mailbox, guest access off, encrypted email, manual file labels with encryption, Microsoft Lists, basic audit log (kept 180 days) | Standard licenses | — |
| **A label applied automatically to every file saved in a room** | A premium Purview license (E5 or E5 Compliance) | Save the templates with the Committee Record label already on them, so every document made from a template carries it. Lindsey checks the label on anything uploaded |
| **"Browser only" for the whole site** (no download, print or sync for anyone) | SharePoint Advanced Management, sold separately or included with some Copilot licenses | The Committee Record label already blocks print and save-as on Office files; the site label limits personal devices to the browser. PDFs need care: keep letters as Word files on the site and make the PDF only to send |
| **Audit log kept for a year or more** | Audit (Premium), part of E5 | IT exports the quarterly audit search (section 5.7) and it is kept in Restricted for the retention period |
| **Watermarks and copy-blocking in meetings** | Teams Premium | Chat off, recording off and lobby on are free meeting options and cover what matters |

**Retention starting at closure** works either way. Applying the "Closed" label by hand at closure starts the clock on that day, which needs no add-on.

---

## 7. Reporting

### 7.1 The case log is the source

**Every number in every report is counted from the case log, never assembled from memory or from the case files.** The log has the columns in Template 02 Part A and no names. Saved views:

| View | Shows |
|---|---|
| Open matters | Everything not closed, by stage |
| Due in 14 days | Every clock falling due |
| Overdue | Every clock missed, for Patrick the same day |
| Health diary | PRC § 4.2(c) entries and their next 30-day date |
| Open over [90] days | For the quarterly report (PRC § 15.10) |
| This quarter | Everything received, dispositioned or closed in the quarter, grouped by source and disposition |

### 7.2 Quarterly report to the CMO and COO (Template 19)

**One report covers both committees, on a fixed template, counted from the log.** It is the governance record and goes in General, so every committee member can see what leadership sees. The CEO receives the same report.

**What it reports** is set by PRC § 15.10 and CQC § 7.3: volume and dispositions, health referrals as a number, matters open past [90] days, reports to outside bodies, systems conditions transmitted and whether they were acted on, CQC standards adopted, education delivered, audit cycles and follow-up looks.

**What keeps it from identifying anyone.** PRC figures are reported for Eventus as a whole, never by state, territory, discipline or service line, because the PRC's volume is small enough that any breakdown could point to a person. Any CQC figure below [five] is shown as "fewer than five." No case numbers appear.

**It goes out under the standing route in procedure § 7.6(2)** once Jeff has approved the template. Lindsey prepares it in General, Patrick reviews it, and it is shown at the meeting from the site. Jeff's rule against forwarding applies: if the CMO or COO want a copy, it is the Word file from the site.

### 7.3 CQC measure reporting

**Measure results have two layers, kept in two places.**

- **What each clinician's charts showed** (individual review reports, observations, findings) is protected, and lives in CQC Protected.
- **What the enterprise and each territory scored on a measure** (CQC § 7.3.1) is open record, and lives on the ordinary Clinical Excellence site, with the small-number suppression the charter sets ([thirty] charts, [ten] clinicians, [forty] percent).

The analytics function produces the figures from chart data; the per-clinician files it sends come to CQC Protected, and only the rolled-up result is posted to the open site. The vault keeps the measure's spec and data-review notes (`Measures/`), which hold no clinician-level data.

### 7.4 Exception notices to the CEO

**PRC § 15.11 notices** (litigation, an outside report, a precautionary restriction past thirty days, an allegation that process was not followed) go from Patrick to the CEO by encrypted email, stating the fact only. The sent copy is saved in Restricted.

---

## 8. Before the first case

1. **IT builds the site** from the request page, and confirms each item in writing.
2. **Jeff approves** the legend, the labels' wording, the case-number naming rule, Template 19 and the standing routes.
3. **Everyone signs Template 14** before being added to the Team. Lindsey keeps the register.
4. **A dry run.** Lindsey and Patrick run an invented matter, TEST-2026-001, from intake to closure: log it, open a folder, share an Exchange folder with a test account, send a labeled letter, try to print and download, hold a channel meeting, close it. IT checks that the audit log recorded each step. The test folder is then deleted.
5. **Lindsey gets an hour with IT** on folder access lists and the List.
6. **The CGSC dissolves into the CQC at the CQC's first meeting, and informal peer review ends when the PRC takes its first case.** Their records stay where they are (PRC § 13.9).

---

## 9. Is there anything excessive in Jeff's email?

**No. Each point is standard practice for protecting peer review records, and the cost is friction, not risk.** Three places need care so that following the email literally doesn't break a promise the charters make.

- **"Disable forwarding" can't apply to letters to the clinician.** The clinician is entitled to keep their own copy and take advice (PRC § 5.3, § 10.5(b)), and in Indiana to inspect records about their own practice (PRC § 13.4.1). Letters to clinicians therefore use the Encrypt label, which protects the message in transit but lets the clinician save and forward it. Jeff should confirm.
- **No printing or downloading will slow members down.** Field physicians reading on a personal phone or laptop will work in the browser only. That is the intended effect; it is worth telling members before their first case so it isn't a surprise.
- **Counsel is on the "check first" list** (point 7). Jeff presumably means outside counsel, since he is counsel to the committees (PRC § 2.12). Worth confirming in one line.

---

## Open items

- 2026-12-05: Drafted for Patrick from Jeff Wells's 12/4 email, the routing procedure (§§ 7–8), Lindsey's duties and Templates 00, 02, 07 and 14. Microsoft features checked against Microsoft's documentation as of December 2026.
- 2026-12-07: The IT request now asks for outcomes only, and licensing and workarounds are left to IT (Patrick). Section 6 stays as background on where IT may need a workaround.
- Whether Jeff agrees that case numbers replace patient names in file names (section 4).
- Bracketed periods: minutes within [five] business days; reminders [three] business days before a date; quarterly small-number threshold [five]; others from the charters.
- Where the CQC's open record lives: an existing Clinical Excellence site, or a new one.
