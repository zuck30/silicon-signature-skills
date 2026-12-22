---
name: china-app-localization
description: design or adapt a mobile app for chinese users with eight principles from superapp research: qr-first payments, a homepage as mini-app gateway, social gifting and guanxi, a bazaar-like shopping atmosphere, non-text search, rich media, merchant legitimacy cues, and social commerce. use when localising an app for china, reviewing a china launch, or designing payment and e-commerce flows for chinese users.
---

# china app localization

localising for china is not a translation pass. users there expect mobile-first payments, dense multi-service homepages, festive commerce, visible trust signals, and social sharing. this skill applies eight design principles from superapp, payment, and e-commerce research to a euro-centric app. apply the ones that fit the product; do not bolt every pattern onto every screen.

## core rule

- adapt the experience, not just the words: entry points, layout density, imagery, social actions, and trust cues carry as much meaning as copy.
- density is a feature. a sparse minimal homepage often reads as empty rather than elegant; organise more into the screen instead of removing it.
- design for eventual learnability, not only first-run intuition. superapp users trade immediate clarity for high-powered function.
- keep hierarchy inside the density: group icons in clear rows, limit competing accent colors, and protect text legibility and tap targets.
- saturated color, banners, and motion are common. use them deliberately and keep contrast, focus states, and a reduced-motion path.
- localise the substance too: simplified chinese copy, local currency, local services, the shopping festival calendar, and locally expected payment and login options.
- do not trade away accessibility, privacy, or legal requirements for cultural fit.

## the eight principles

| # | principle | job |
| --- | --- | --- |
| 1 | qr-first, online-to-offline | make scan-to-pay and nearby or recent payees the fastest path |
| 2 | homepage as gateway | treat home as an entry point to mini-apps and third-party services |
| 3 | gifting and guanxi | support red packets, messages, and a personal, celebratory tone |
| 4 | bazaar qifen | build a lively market atmosphere with seasonal deals and banners |
| 5 | non-text search | offer voice, image, qr, tags, and predictive paths alongside typing |
| 6 | rich media and urgency | show products in video, livestream, and images; use flash deals and timers |
| 7 | merchant legitimacy | surface authentication, guarantees, ratings, sales, and returns |
| 8 | social commerce | make sharing, group buys, and honest media reviews easy |

## payment flows (principles 1 to 3)

### 1. qr-first and online-to-offline

- put the scanner, wallet, and token balance in the top segment of the payment screen, where users look first.
- use camera and location to prioritise nearby merchants and recent payees.
- keep scan, pay code, and receive code one tap apart.
- support the payment methods people actually use and show clear merchant states (scan the merchant code vs present your own).
- design for the offline-to-online handoff: a scan at a stall, a code at a register, a transfer on the street.

### 2. homepage as a gateway

- design home as an ecosystem entry point: a grid of mini-apps (donations, games, bills, budgeting, bookings) plus third-party services (e-commerce, ride hailing).
- use a feature carousel to move between services.
- let users finish third-party transactions in-app where possible, without downloading a merchant app.
- keep groups labelled and searchable so the grid stays navigable.

### 3. gifting and guanxi

- add a gifting mode beside plain transfers. red packets (hongbao) carry luck and goodwill, not just money.
- let the sender attach a short message, tags, or a voice note, and make the receiver's view feel festive rather than transactional.
- use auspicious color and imagery on the red packet surface while keeping the rest of the app's theme intact.
- handle the whole moment: send, receive, open, thank, and history.

## commerce flows (principles 4 to 8)

### 4. bazaar qifen

- plan around the shopping calendar: 1.1, 10.10, 11.11 (singles' day), and other monthly events.
- use banners and digital real estate as a mall window: seasonal themes, flash deals, and limited offers.
- create a sense of occasion without letting promotions hide the product or the price.
- rotate the atmosphere by season; keep the base layout stable.

### 5. non-text search

- add voice input, image search, qr scan, and tag or category chips next to the text field.
- prefill or suggest trending deals and recent queries so people can search with minimal typing.
- handle chinese input well: characters, pinyin, and handwriting where the platform allows.
- keep results relevant to intent; offer filters instead of endless query refinement.

### 6. rich media and urgency

- show products through video, livestream, and lifestyle images, not only studio shots.
- support livestream selling: influencer pitch, q&a, and add-to-cart in one flow.
- use countdown timers, stock counters, and flash-deal badges to create immediacy, honestly.
- optimise for mobile data and load time; lazy-load media and cap autoplay.

### 7. merchant legitimacy

- put authentication marks, rating stars, refund guarantees, and seller labels near the product title, not buried.
- surface sales volume, return counts, and shop history as credibility.
- design a clear counterfeit and dispute path.
- distinguish verified sellers from sponsored placements.

### 8. social commerce

- make one-click sharing real: copy link, save image, share to wechat, share as video.
- support group buys and round-ups for discounts.
- give reviews a rich form (photos, video, ratings, follow-ups) and treat them as a trusted surface, not an afterthought.
- let users follow, save, and recommend without leaving the shopping context.

## what not to do

- copying a superapp's clutter without its grouping, labels, and hierarchy.
- stuffing in banners and timers that mislead or pressure without a real deal.
- translating the copy but keeping a single-purpose home, text-only search, and a static review page.
- assuming minimalism is neutral; test density with real users instead of trusting a western default.
- spreading red and gold everywhere until nothing stands out.
- requiring camera, location, or contacts access without a clear benefit and a fallback.
- letting rich media and banners wreck load time on mid-range phones.

## verification checklist

1. the primary task (pay, search, buy, share) takes fewer taps than in the original design.
2. the home screen exposes the product's services and partners with clear grouping, not a random icon wall.
3. payment, login, and sharing include locally expected options.
4. search accepts at least two non-text inputs.
5. product pages show trust signals near the title and a clear dispute path.
6. promotions use real deadlines and stock, never fake urgency.
7. reviews support media and are easy to submit.
8. copy is simplified chinese or ready for it, with local currency, dates, and festival names.
9. media is lazy-loaded and the app stays usable on a mid-range phone and a slow connection.
10. contrast, tap targets, focus states, and reduced motion still pass.
11. camera, location, and contact access is explained and optional.

## references

- `references/principles.md`: each principle with its cultural context, ui patterns, and anti-patterns.
