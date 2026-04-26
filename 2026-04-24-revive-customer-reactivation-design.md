# Revive — AI Customer Reactivation Engine
**Date:** 2026-04-24
**Owner:** Ron Lenser Digital

---

## Problem

Local businesses (contractors, trades, retail, services) have existing customer lists they never contact again. These past customers are the warmest possible leads — they already paid and trusted the business once. No affordable tool exists to reactivate them with personalized, human-sounding outreach at scale.

---

## Solution

A managed service where Claude ingests a business's customer list, writes hyper-personalized SMS win-back messages in the owner's voice, sends them via Twilio, handles replies conversationally, and routes warm leads back to the owner. Ron runs it as an agency service — clients hand over their list and receive booked appointments.

---

## Core Flow

1. **Onboarding** — Client provides customer list (CSV, Excel, QuickBooks export, even scanned cards). Ron normalizes it into a standard format.
2. **Segmentation** — Claude reads the list and prioritizes contacts: dormant 90+ days, sorted by spend value and service type.
3. **Voice capture** — Ron does a 15-min interview with the owner; Claude uses this to write in their natural voice.
4. **Message generation** — Claude writes one personalized SMS per contact referencing their actual history (service purchased, date, anything they mentioned).
5. **Delivery** — Twilio sends SMS in batches (not all at once — staggered to feel organic).
6. **Reply handling** — Twilio webhook routes inbound replies to Claude, which continues the conversation, answers questions, and aims to book an appointment or collect availability.
7. **Handoff** — Warm leads (ready to book) get routed to the owner via SMS notification. Claude drops a Calendly link or collects preferred times.
8. **Monthly report** — Google Sheet auto-populated with contacts reached, reply rate, appointments booked, estimated revenue recovered. Ron emails a summary PDF.

---

## Architecture

```
[Client CSV] → [normalize.py] → [contacts.json]
                                      ↓
                              [segment.py + Claude API]
                                      ↓
                              [messages.json] (personalized per contact)
                                      ↓
                              [send.py + Twilio]
                                      ↓
                         [Twilio webhook → reply_handler.py]
                                      ↓
                              [Claude API conversation loop]
                                      ↓
                         [warm lead? → notify owner via SMS]
                                      ↓
                              [log to Google Sheet]
```

### Components

| File | Purpose |
|------|---------|
| `normalize.py` | Reads any CSV/Excel, outputs standard contacts.json |
| `segment.py` | Calls Claude to prioritize and tag contacts |
| `generate_messages.py` | Calls Claude to write personalized SMS per contact |
| `send.py` | Sends via Twilio, logs sent status |
| `reply_handler.py` | Twilio webhook receiver — feeds reply thread to Claude, sends response |
| `report.py` | Writes campaign stats to Google Sheet |
| `config.json` | Per-client config: owner name, business name, voice notes, Calendly link |

---

## Pricing

| Item | Price |
|------|-------|
| One-time setup | $497 |
| Monthly retainer | $247/mo |
| Referral add-on | +$97/mo |

**Hard costs per client/mo:** ~$20-30 (Twilio SMS + Claude API)
**Net per client:** ~$220/mo
**10 clients:** $2,470/mo recurring

---

## Tech Stack

- **Claude API** — Sonnet 4.6 for message generation and reply handling
- **Twilio** — SMS delivery and inbound webhook
- **Python** — All scripts (normalize, segment, generate, send, reply handler, report)
- **Google Sheets API** — Campaign reporting
- **Calendly** — Appointment booking link (no integration needed, just dropped in conversation)

---

## Go-To-Market

**Target clients:** Contractors, trades, service businesses with 50-500 past customers and no CRM system.

**Sales pitch:** "You already paid to get these customers once. Let's get them back. I'll text your dormant customers in your voice, handle their replies, and hand you warm leads ready to book — for less than the profit from one job."

**First client:** Start with an existing client (mom's contracting company or the contractor). Get one real-world case study with a dollar amount recovered. Use that to sell the next five.

**Positioning:** Not a blast tool. Not a chatbot. A personal AI outreach agent that works while the owner is on the job.

---

## Constraints

- Messages must sound human — no "Hi [NAME]" templates, no corporate language, no em-dashes
- Client must have at least 50 past customers with phone numbers to make the economics work
- Twilio requires A2P 10DLC registration for business SMS — factor in 1-2 week setup time per client
- Claude reply handling is async (webhook-based), not real-time — set expectation that replies are answered within minutes, not seconds

---

## Success Criteria

- First client reactivates at least 3 customers from a dormant list in month 1
- Ron can run a full monthly campaign for one client in under 30 minutes of his time
- Cost per booked appointment is lower than any paid ad channel
