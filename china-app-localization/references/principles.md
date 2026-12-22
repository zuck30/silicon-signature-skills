# china app localization: principles in depth

source: foolproof, "8 app design principles for localising in china" (joel loo and rachel tan). this file expands each principle with the context behind it, the patterns to build, and the traps to avoid.

## market context

- mobile-first. many users leapfrogged desktop and credit cards straight to phones and qr payments. mobile payment adoption runs far ahead of credit card use, so a finance app is expected to be a one-stop shop, not a single-purpose tool.
- superapp habits. wechat and friends bundle mini-apps, payments, social, and third-party services. users are used to doing everything in one place and expect the same from new apps.
- dense by default. interfaces that look cluttered to a western eye are often the norm and the preference. users choose eventual learnability over immediate minimalism because the payoff is more function.
- cultural anchors. qifen is the atmosphere or feel of a place, guanxi is the relationship and trust network, and hongbao are red packets given for luck and goodwill.
- this is guidance, not a costume. adapt the experience to real behaviour and test with real users; do not paste motifs onto a western layout.

## payments

### 1. qr-first and online-to-offline

context: qr codes are cheap for merchants to adopt, so scanning is everywhere. the camera, gps, and other hardware make the phone a bridge between the physical and digital world.

patterns:
- scanner, digital wallet, and token wallet in the top segment with visual prominence.
- nearby merchants and recent payees ranked first using location and history.
- one-tap switch between scanning a merchant code and showing your own pay or receive code.
- offline scenarios handled: a market stall, a taxi, a split bill, a transfer to a friend.

anti-patterns:
- burying the scanner in a menu behind a card-first home screen.
- making a location or camera request mandatory with no manual fallback.
- a payment screen that looks identical for paying a merchant and paying a peer.

### 2. homepage as a gateway

context: a superapp holds a large amount of functionality, so home is an entry point to services rather than a single feature.

patterns:
- an icon grid of mini-apps: donations, games, bills, budgeting, bookings, and more.
- third-party service tiles (e-commerce, ride hailing) so users can complete transactions without leaving the app.
- a feature carousel that moves across the ecosystem.
- grouping and labels so the grid scales without becoming noise.

anti-patterns:
- an icon wall with no grouping, no labels, and no search.
- forcing users out to a merchant app when the transaction could finish in place.
- copying density without the hierarchy that makes it usable.

### 3. gifting and guanxi

context: money is social. guanxi is about building relationships and trust, and gifting expresses it. red packets are a tradition of luck and well wishes, less transactional than a plain transfer.

patterns:
- a gifting mode beside standard transfer, with a red packet surface.
- an attached message, tags, or a voice note on send.
- a festive, celebratory receive and open experience, not a receipt.
- history of gifting, so relationships have memory.

anti-patterns:
- a bare amount field with no message or occasion.
- treating a red packet as a normal payment with red paint on top.
- missing the receive and thank-you sides of the loop.

## e-commerce

### 4. bazaar qifen

context: malls and markets are part of consumer culture, and apps are digital extensions of them. shopping festivals such as 1.1, 10.10, and 11.11 (singles' day, pioneered by alibaba) drive traffic with flash deals.

patterns:
- seasonal and festival banners that make the app feel like a lively market.
- flash deals, limited offers, and curated sale pages.
- a stable base layout that the festival skin sits on top of.

anti-patterns:
- permanent carnival noise with no quiet state.
- promotions that obscure price, product, or the add-to-cart action.
- fake scarcity or countdowns that reset.

### 5. non-text search

context: chinese characters are harder to type than a roman alphabet, so people lean on other inputs.

patterns:
- voice-to-text, image search, qr scan, and tag chips beside the text field.
- predictive and prefilled queries based on ongoing deals and recent intent.
- pinyin and handwriting support where the platform allows.

anti-patterns:
- a text-only box as the only way in.
- suggestions that push ads instead of the user's likely intent.
- filters buried so deep that users retype instead of narrowing.

### 6. rich media and urgency

context: content is consumed on the go and mobile-first, so bite-sized rich media wins. users prefer video and images that show products in context, and livestreaming turns content into commerce.

patterns:
- product video, livestream, and lifestyle images alongside the listing.
- livestream commerce with q&a and add-to-cart in one flow.
- honest urgency: countdown timers, stock left, and deal badges tied to real terms.

anti-patterns:
- autoplaying heavy video that drains data and battery.
- urgency that is decorative or dishonest.
- rich media that pushes the buy action below the fold on a slow connection.

### 7. merchant legitimacy

context: counterfeiting risk makes trust the first question. shoppers want to know the seller and product are real before they care about style.

patterns:
- authentication marks, rating stars, refund guarantees, and seller labels near the title.
- sales volume, return counts, and shop history as credibility signals.
- a visible counterfeit report and dispute path.
- clear separation of verified sellers from sponsored spots.

anti-patterns:
- trust badges as decoration with no meaning or link.
- hiding seller identity behind a single storefront image.
- mixing ads into organic rankings without a label.

### 8. social commerce

context: users share purchases for recommendations and group discounts, and they trust honest user-generated reviews more than marketing.

patterns:
- one-click share to wechat, as a link, image, or video; copy link and save page.
- group buys and referral round-ups for a lower price.
- reviews with photos, video, ratings, and follow-ups; invite them, don't bury them.
- follow, save, and recommend actions inside the shopping flow.

anti-patterns:
- a share button that only copies a bare url.
- review sections that are thin, curated, or hard to contribute to.
- group-buy mechanics that hide the final price or the discount condition.

## cross-cutting notes

- color and imagery: use auspicious red and gold where the moment calls for it; do not flood every screen.
- copy: simplified chinese, local currency, local date and festival names, and a helpful, casual tone. short labels with specifics work well.
- performance: dense screens and rich media both cost bytes. lazy-load, compress, and test on mid-range android devices and slow networks.
- trust and privacy: explain why camera, location, and contacts are needed, make them optional, and keep a manual path.
- accessibility: density does not excuse low contrast, tiny targets, or motion without an off switch.
