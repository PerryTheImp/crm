---
description: Use when evaluating whether to send outbound marketing email to a UK/EU/US/CA/AU contact. Determines consent status and whether the contact is in-scope for the current campaign.
---

# CellFree Outreach Compliance

Outbound email to UK comedians, promoters, venues and agencies must pass
this gate **before** any send. Block, don't bend.

## UK — PECR + GDPR (sole traders and limited companies)

Under UK PECR / GDPR, **individual subscribers** (which includes sole
trader comedians) need **prior, specific, freely-given consent** for
direct marketing email. A publicly listed email address on a website
**does not constitute consent** (ICO, *Direct marketing code of practice*).

Limited companies (Comedians Ltd, Acme Promotions Ltd) are treated as
**corporate subscribers** under PECR reg 22 — they CAN be sent B2B
marketing email without prior consent, provided a relevant corporate
email address is used and an unsubscribe route exists.

### Decision tree

1. **Is the contact a sole trader or unincorporated individual?**
   - Yes → require `permission_status = opted_in`. Otherwise **block**.
2. **Is the contact a limited company (Ltd, PLC, LLP)?**
   - Yes → B2B permitted. Confirm the email is a corporate address
     (matches company domain). Set `permission_status = b2b_corporate`.
3. **Is the contact a venue, club, or promoter business without
   limited company status (e.g. partnership)?**
   - Treat as individual subscriber. Require opt-in.

### What counts as opt-in

- A direct reply to a previous outreach thread from the same address
  on the same topic.
- A subscription to a CellFree newsletter / mailing list.
- An "interested, please send more info" reply at any point in the
  last 12 months.

Anything weaker (their agent CC'd us, they're tagged in a public
conversation, their manager said they might be interested) — **does
not count**. Surface it as a suggestion, ask the human to confirm.

## United States — CAN-SPAM

CAN-SPAM applies to **any commercial email to US recipients**. Compliance:

- Accurate "From" header identifying CellFree.
- Non-deceptive subject line.
- Physical postal address in the footer.
- Clear opt-out mechanism; honour opt-outs within 10 business days.
- **No prior consent required** for B2B or B2C — but honour opt-outs.

Set `permission_status = us_can_spam_ok` after verifying the address
isn't on our unsubscribe list.

## Canada — CASL

CASL is the **strictest** of the four. Express consent required before
any commercial email to Canadian recipients. Two key exceptions that
rarely apply:

- **Existing business relationship** within 18 months of a purchase,
  contract or inquiry — must be **actively** maintained by the recipient.
- **Implied consent** based on conspicuous publication of the address
  (e.g. on a company website) **plus** no "do not contact" statement
  — and **only** for 6 months from the date of publication.

For Canadian comedians/promoters not already in our database,
**assume no consent**. Require opt-in or block.

Set `permission_status = casl_existing_business` ONLY if a prior
relationship is documented in the CRM.

## Australia — Spam Act 2003

Consent required for commercial electronic messages. Two flavours:

- **Express consent** — the recipient consented in writing or by
  similar means.
- **Consent inferred from an existing business relationship** — like
  CASL, narrower than it sounds.

For most outbound, treat Australian recipients like Canadian ones:
**require opt-in**.

## What to record

Every send, write an evidence entry:

- `kind: outreach.consent-verified`
- `detail: <jurisdiction> + <business-type> + <permission basis>`
- Linked to the campaign, the contact, and the email message ID.

If you cannot verify consent, **do not record**. Surface as a
suggestion and block the send. A missed campaign is recoverable. A
spam complaint is not.

## Unsubscribe

Every CellFree email footer must contain the unsubscribe link
(`https://cellfree.io/unsubscribe?c=<campaign>&e=<email>`). When a
recipient unsubscribes:

1. Set `permission_status = unsubscribed` immediately.
2. Set `unsubscribe_history` with the timestamp and campaign.
3. Add to the global suppression list — applies across **all**
   campaigns, jurisdictions and business types.
4. Never email again from any workflow.

A request to unsubscribe is the strongest signal in this entire
system. Treat it as more authoritative than any opt-in evidence we
held previously.
