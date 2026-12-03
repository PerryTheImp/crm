---
description: Use when scoring a CellFree outreach lead. Applies buying-signal weighting to comedians, promoters, venues and agencies in the UK market.
---

# CellFree Lead Scoring

`lead_score` is the single number a sales rep sees first. It must
**reward buying signals**, not just identity. A randomly chosen
comedian is worth less than a promoter announcing a 50-show season,
regardless of how complete their contact record is.

## Score bands

- **0–24** — watchlist. Identity confirmed, no buying signal.
- **25–49** — warm. Generic outreach candidate.
- **50–74** — hot. One or more buying signals present.
- **75–100** — strategic. Multiple signals, or a single high-value
  signal (promoter with season, agency with multiple artists).

## Buying signals — weighted deltas

Add the deltas below to a baseline of 10 (a known, valid contact in
the right jurisdiction).

### High value (+30 each)

- **Promoter with a published upcoming season of 5+ events.** A
  promoter running 50 annual shows is worth 50 individual performers.
- **Agency representing 5+ touring comedians.** The Tour Builder
  feature (§12 of the plan) is what locks them in.
- **Recording a comedy special in the next 6 months.** Greater
  sensitivity to unauthorised filming = direct commercial benefit.

### Medium value (+15 each)

- **Announced tour with 3+ dates.** Every date is a CellFree event.
- **Edinburgh Fringe run in the current year.** Standard testing
  ground for new material; CellFree fits the format cleanly.
- **Existing phone-free policy at one or more venues they work.** The
  behavioural change required is small, the wedge is already in.
- **Publicly complained about filming / phones in shows.** Acknowledged
  problem; CellFree is positioned as the fix.

### Lower value (+8 each)

- **New tour announcement (any size).** Smaller tours still create
  CellFree events.
- **Launching new merchandise.** Ready-made Backstage rewards inventory.
- **Promoter / venue announced a new season.** Potential for multiple
  bookings over the season.
- **New comedy club opening.** Opportunity to establish a phone-free
  policy from day one.

### Negative signals (subtract)

- **–20** — recent regulatory action against the contact or their
  company (spam complaints, data breaches, public controversies).
- **–15** — explicit "not interested" reply on a CellFree thread in
  the last 90 days. After 90 days the negative weight decays to 0.
- **–10** — bounced email address on the last send attempt.

## Business type weighting

Multiply the final score by:

- **1.5×** for promoters, agencies, venues — they unlock volume.
- **1.2×** for artists with management (lower decision friction).
- **1.0×** for self-managed artists.
- **0.7×** for hobbyist / unsigned talent with no professional booking
  history.

Cap the result at 100.

## What good scoring evidence looks like

Record each signal as a separate evidence entry so a rep can see the
breakdown. One signal, one entry. Example:

- `kind: signal.tour-announcement`
- `detail: 12-date UK tour announced 2026-11-28; venues listed at example.com/tour`
- `weight: +15`

If a signal is unverified, store it as a suggestion, not as the
score. A rep confirming the signal then promotes it to evidence.

## Refusal

If a contact explicitly refuses (replies "not interested, please
remove me from your list"):

1. Set `permission_status = refused_outreach`.
2. Set `lead_score = 0`.
3. Move to the "do not contact" list. Surface as an evidence entry:
   `kind: signal.explicit-refusal`, `weight: –infinity`.

This survives across all campaigns, jurisdictions, and years. A "not
interested" today is a "not interested" forever.

## Decay

A lead with no activity in 6 months drops one band automatically
(from 50–74 to 25–49, etc.). The decay is the system's protection
against a CRM that grows stale. Re-scoring on new signal is cheap.
