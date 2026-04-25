# 🎟️ FlashGate: Dynamic MiniPay Ticketing

FlashGate is a hyper-local, instant ticketing protocol built natively for the Celo MiniPay wallet.

## The Problem
Local events, tech meetups, and campus parties rely heavily on manual bank transfers at the door or static QR codes. This causes two massive frictions:
1. **Severe Door Queues:** Verifying bank transfer receipts takes minutes per person.
2. **Screenshot Fraud:** Static QR codes and basic digital tickets are easily screenshotted and shared among friends.

## The Solution: Un-fakeable On-Chain Tickets
FlashGate bypasses hardware scanners and static images entirely.
- Attendees purchase a ticket instantly using **MiniPay**.
- Upon successful transaction confirmation via `viem`/`wagmi`, the UI unlocks a **Dynamic Verification Screen**.
- This screen features a live ticking clock, a pulsing CSS animation, and the live transaction hash.
- **The Result:** Bouncers simply look at the pulsing screen. It cannot be faked with a screenshot.

> Note: for the hackathon MVP, the purchase flow currently sends **native CELO** (not cUSD) for speed.

## Tech Stack
- **Framework:** Next.js
- **Wallet Hook:** MiniPay via Celo Composer (provider setup)
- **Web3 Interactions:** Wagmi / Viem
- **Styling:** Tailwind CSS

## Hardcoded Demo Event (MVP)
- **Title:** Cafe Cursor Lagos: VIP Access
- **Description:** April 26 - Exclusive Proof of Ship Entry.
- **Price:** 0.05 CELO

## Getting Started (Local Dev)
From this directory:

```bash
npm install
npm run dev
```

## Deploy (Vercel)
This app is ready to deploy on Vercel.

```bash
npm run lint
npm run build
```

## Proof of Ship Execution
This project is built for the Celo Proof of Ship program, demonstrating high-frequency micro-transactions (every ticket sold = 1 on-chain transaction) solving a grassroots infrastructural problem.
