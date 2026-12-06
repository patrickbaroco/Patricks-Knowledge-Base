---
title: IT Request — Clinical Review Committee Site
type: request
status: draft, for Patrick to send
created: 2026-12-05
related:
  - "[[committee-site-and-operations-plan]]"
---

# IT Request: Clinical Review Committee Site

*From Dr. Patrick Baroco, Chair of Clinical Excellence, for the Clinical Quality Committee and the Peer Review Committee. General counsel (Jeff Wells) has set the records requirements this site has to meet. Contains no case material.*

**What we need:** a locked-down Microsoft Team and shared mailbox for two clinical committees whose records must stay confidential and separate from HR, credentialing and the EHR. Please confirm each item in writing when it is done, and tell us which items your licensing does not cover so we can use the fallback.

## 1. Licensing question first

Please tell us whether Eventus has each of these, since some settings depend on them:

- Microsoft Purview premium information protection (E5 or E5 Compliance), for default sensitivity labels on document libraries
- SharePoint Advanced Management, for the site-level block-download policy
- Audit (Premium), for audit retention beyond 180 days
- Teams Premium, for meeting sensitivity labels and watermarks

## 2. The Team

1. Create a private Team, **Clinical Review**, hidden from the directory and from Team discovery. Owners: Patrick Baroco and Lindsey Marks.
2. **Guest access off** for this Team. **External sharing off** (people in the organization only). No "Anyone" links.
3. Create **private channels**: *PRC Cases*, *CQC Protected*, *Restricted*, *Exchange*. Owners of each: Patrick Baroco and Lindsey Marks. We will add members ourselves after each signs a confidentiality acknowledgment.
4. Allow Team owners to create further private channels (one per hearing, when needed).
5. Turn off Teams apps and connectors in this Team except Lists.
6. Confirm channel owners can give an individual folder its own permissions (break inheritance) and share a single folder in *Exchange* with a named employee who is not a Team member.

## 3. Sensitivity labels

1. **Committee Site** (container label) on the Team: private, no guests, no external sharing, unmanaged devices limited to web-only access.
2. **Committee Record** (file label): header "CONFIDENTIAL PEER REVIEW / QUALITY ASSURANCE DOCUMENT" and footer with the text we will supply; encryption granting the Clinical Review Team group View and Edit without Print, Export (Save As), Copy or Forward; Co-Owner rights for Patrick Baroco, Lindsey Marks and the named alternate. Content expiry: never.
3. If licensed: set **Committee Record** as the default label on the document libraries of the four private channels and any hearing channel. If not, publish the label to the Team's owners so the templates can be saved with it.
4. **Committee Mail – Encrypt** (email label: Encrypt-Only) and **Committee Mail – Do Not Forward** (email label: Do Not Forward), published to the shared mailbox's members.
5. Turn on co-authoring for encrypted files, and sensitivity labels for PDFs in SharePoint.
6. If licensed: **block download policy** on each private channel site, with no exclusions except the Team owners.

## 4. Shared mailbox

1. Create **clinicalreview@[domain]**. Full Access and Send As for Patrick Baroco, Lindsey Marks and the alternate only. Not shown in the address book under any name that implies peer review beyond "Clinical Review."
2. Mailbox auditing on.
3. Outlook calendar on the mailbox, so meeting invites come from it.

## 5. Records

1. **Retention labels:** *Committee Record – Open* (retain, no deletion) and *Committee Record – Closed* (retain [seven] years from the date labeled, then review before deletion with approval by Patrick and Jeff Wells). Published to the Team's sites.
2. A retention policy on the Team's group mailbox and sites so that nothing is deleted outside the labels.
3. Confirm eDiscovery hold can be placed on the Team, its private channel sites and the shared mailbox if counsel asks.

## 6. Audit

1. Confirm unified audit logging is on and covers the Team's sites and the shared mailbox.
2. Once a quarter, run an audit search on the Team's sites (file accessed, downloaded, shared, permissions changed, label changed or removed) and give the export to Lindsey Marks.
3. Alert Patrick Baroco when anyone removes or downgrades a sensitivity label on this site, or shares outside the Team, if your tools allow.

## 7. Notifications

1. Where configurable, keep file names out of email notifications from these sites. (Our file names carry case numbers only, so this is a second safeguard.)

## 8. Meetings

1. Meeting policy for the Team's channel meetings: chat off by default, recording off by default, lobby on, only organizers and co-organizers present.
2. If Teams Premium: a **Committee Meeting** label with watermarking and copy-blocking.

## 9. Test

Before any real use, we will run a test matter end to end. Please be available to confirm that printing and downloading are blocked, that a non-member can't open a file, and that the audit log captured each step.
