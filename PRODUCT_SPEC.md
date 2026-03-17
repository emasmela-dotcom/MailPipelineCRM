# MailPipelineCRM – Product Spec (v1)

## 1. Who it’s for

Solo operators who live in email and hate traditional CRMs:

- Freelancers and consultants
- Tiny agencies (1–3 people)
- Indie SaaS founders doing their own sales

They already “do sales” in Gmail/Outlook/etc. but lose track of leads because everything is buried in threads.

---

## 2. Problem

For solo operators, the real CRM is the inbox.

- Leads arrive by email.
- Proposals and negotiations happen in threads.
- Follow-ups are in their head.

Traditional CRMs ask them to:

- Manually copy contacts and notes out of email.
- Keep stages updated in a separate tool.
- Remember to check the CRM every day.

Result: they forget to follow up on good leads, and the CRM becomes a graveyard.

---

## 3. Core promise

**“Never lose a lead in your inbox again.”**

MailPipelineCRM turns important email threads into a simple, living pipeline with follow‑up reminders—without forcing the user out of their mail client.

---

## 4. Core loop (normal day)

1. **See an email from a lead** in your inbox.
2. Click **“Track this”**:
   - MailPipelineCRM creates a deal from that thread.
   - It auto‑captures: contact email, subject line (as title), last reply date.
3. **Set light structure (10–15 seconds)**:
   - Stage: `New / Talking / Proposal Sent / Verbal Yes / Won / Lost`
   - Optional amount
   - Next follow‑up date (“remind me in 3 days if no reply”).
4. MailPipelineCRM **watches the thread**:
   - If anyone replies → last contact date updates automatically.
   - If no reply by follow‑up date → the deal shows up in **Today’s follow‑ups** and can trigger a reminder.
5. At any time, open the **pipeline view**:
   - See all tracked deals, their stage, last contact, and next follow‑up.
   - Click a deal to jump back into the original email thread.

---

## 5. v1 feature set (what we WILL build)

- **Email‑anchored deals**
  - Each deal is linked to one primary email thread.
  - Fields: title, contact email, stage, amount (optional), last contact date, next follow‑up date, notes.

- **Tracking from email**
  - A way to mark a thread as “tracked” from the email client (exact technical approach TBD).
  - At minimum, a small UI in the web app to paste or select a thread ID / subject for early versions.

- **Pipeline view**
  - Simple list or kanban of all tracked deals.
  - Columns or filters by stage.
  - Each row shows: title, contact, stage, last contact, next follow‑up.

- **Follow‑up reminders**
  - Daily **“Today’s follow‑ups”** list in the app.
  - Logic: deals where `next_follow_up <= today` and status not in `Won/Lost`.
  - Later we can add email notifications, but app list is required in v1.

- **Basic auth + multiple email domains**
  - User account tied to an email address (any domain).
  - Data model does **not** assume Gmail only.
  - v1 may only integrate with one provider technically, but spec stays provider‑agnostic.

---

## 6. Out of scope for v1 (what we WILL NOT build yet)

- Team features (multi‑user accounts, permissions, roles).
- Advanced reporting or dashboards (no charts; just simple counts in the UI).
- Complex automation (no sequences, no multi‑step workflows).
- Full bidirectional email client inside the app (we jump back to the native client).
- Deep integrations beyond the first email provider we choose.

---

## 7. Design principles

- **Inbox‑first:** The inbox is the primary place the user lives; the web app supports it.
- **Low friction:** Creating/updating a deal must feel lighter than updating a normal CRM.
- **Today‑focused:** The most important screen answers “Who do I need to follow up with today?”
- **Spec before build:** Changes to this spec after implementation start are allowed **only** if they clearly improve the user’s experience, not just to make coding easier.