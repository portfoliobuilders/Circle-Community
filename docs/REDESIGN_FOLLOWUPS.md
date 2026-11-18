# CIRCLE — Redesign Follow-Ups & Production Readiness Guide (`docs/REDESIGN_FOLLOWUPS.md`)

> **Date:** 18 November 2026  
> **Prepared by:** Redesign Architecture & QA Team  
> **Status:** Post-Phase R5 Handoff  

This document outlines the operational assets, legal details, and post-launch technical backlog items required before pushing the redesigned CIRCLE platform to production.

---

## 1. High-Priority Community Photography Assets

Throughout the redesign, placeholder photo slots (`<PhotoSlot />`) have been incorporated into key high-intent surfaces to ground CIRCLE in real, human community connection rather than generic stock photography. The community team should procure and upload genuine, high-resolution photography for the following slots:

| Target Page / Component | Photo Subject / Slot Descriptor | Recommended Aspect Ratio & Specs | Recommended Format & Path |
| :--- | :--- | :--- | :--- |
| **`/about` (Origin Section)** | Bangalore Community Meetup (founders and early creators in discussion). | 16:9 landscape, min 1600×900px, warm/candid editorial grade. | `public/images/community/bangalore-meetup.webp` |
| **`/events` (Card 1)** | Delhi Creator Studio Session (creators collaborating with cameras and lighting). | 16:9 landscape, min 1280×720px. | `public/images/events/delhi-creator-session.webp` |
| **`/events` (Card 2)** | Mumbai Creator Mixer (networking, casual evening creator gathering). | 16:9 landscape, min 1280×720px. | `public/images/events/mumbai-creator-mixer.webp` |
| **`/learn` (Workshop 1)** | Vertical Video Production Lab (screen capture or over-the-shoulder edit session). | 16:9 landscape, min 1280×720px. | `public/images/learn/vertical-video-lab.webp` |
| **`/learn` (Workshop 2)** | Collab Negotiation & Pricing Masterclass (interactive whiteboard / presentation). | 16:9 landscape, min 1280×720px. | `public/images/learn/pricing-masterclass.webp` |
| **`/resources` (Toolkit)** | Physical Creator Gear & Brief Production Setup. | 16:9 landscape, min 1280×720px. | `public/images/resources/brief-setup.webp` |

### Photography Guidelines:
1. **Authenticity:** No generic stock photography (unnatural smiles, staged handshakes). Use authentic captures from actual CIRCLE meetups and workshops.
2. **Lighting & Contrast:** Prefer moody, high-contrast, atmospheric natural lighting that complements CIRCLE's Obsidian (`#080808`) and Charcoal (`#171717`) dark theme.
3. **Optimized Compression:** Save as `.webp` or `.avif` compressed below 180 KB per image.

---

## 2. Operational & Statutory Legal Decisions for Ownership

The following administrative items must be formalized by CIRCLE leadership:

### 2.1 Statutory Grievance Redressal Officer (`/legal/grievance`)
In accordance with Rule 3(2) of the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, and the Digital Personal Data Protection Act, 2023 (DPDP Act):
- **Current State:** Configured with formal fallback routing to `grievance@circlecommunity.in` with a statutory 24-hour acknowledgement SLA and 15-day resolution SLA.
- **Action Required:** Confirm the designated individual's full legal name, designation, and physical registered office address in Karnataka/India for public display upon incorporation.

### 2.2 Payment Infrastructure & 10% Fee Disbursement
The redesigned platform establishes a unified, transparent **10% platform fee** on completed Collabs and Video Clipping earnings:
- **Collabs:** 10% platform fee deducted upon brand sign-off on deliverables.
- **Video Clipping:** 10% platform fee on locked clipper earnings + 10% campaign service fee on campaign owner budget.
- **Action Required:**
  1. Integrate **Razorpay Route** or **Cashfree Split Payouts** to automate the 90/10 split disbursement to creator bank accounts/UPI upon milestone approval.
  2. Implement GST invoice generation for the 10% platform service fee (SAC Code 998314 - Information Technology software hosting and marketplace facilitation services).

### 2.3 Brand Directory Verification Workflow
- **Action Required:** Define the manual review SLA for new creator profile submissions to maintain directory caliber (currently defaults to self-reported profiles with manual editorial review).

---

## 3. Post-Launch Technical Backlog

1. **Supabase Real-Time Subscriptions:**
   - Add real-time Supabase channels for instant notifications when a creator applies to a Collab brief or submits a clip for review.
2. **Automated ASCI Influencer Disclosure Validation:**
   - Implement an automated serverless worker (e.g. using Cheerio / Puppeteer or social platform APIs) to verify that submitted clipping URLs include `#ad` or `#collab` in captions before releasing payouts.
3. **Creator Portfolio Rich Media Uploads:**
   - Extend the creator dashboard to allow uploading PDF rate cards, verified analytics screenshots, and high-resolution work samples via Supabase Storage buckets.
4. **Automated View Verification Engine for Video Clipping:**
   - Connect YouTube Data API and Instagram Graph API webhooks to automatically verify view counts and trigger payout unlocking without manual CSV verification.

---

## 4. Verification Checkoff Prior to Production Deployment

- [x] All 14 banned buzzwords eradicated across all `app/`, `components/`, and `lib/` files.
- [x] All 155 internal routes crawled with **0 broken links** and **0 404s**.
- [x] Zero unescaped exclamation marks in UI copy and buttons.
- [x] Electric Lime (`#C6FF00`) strictly restricted to primary action button and visual highlights on dark backgrounds.
- [x] Full mobile-first responsiveness verified at 375px and 1440px desktop viewports.
- [x] TypeScript strict typechecking passes with 0 errors (`npm run typecheck`).
- [x] ESLint passes with 0 errors and 0 warnings (`npm run lint`).
- [x] Next.js production build (`npm run build`) succeeds for all 105 static/dynamic routes.
