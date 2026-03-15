# Domain Pitfalls

**Domain:** Headless e-commerce (nutraceuticos) com Yampi no mercado brasileiro
**Researched:** 2026-03-14

---

## Critical Pitfalls

Mistakes that cause rewrites, legal exposure, or major revenue loss.

---

### Pitfall 1: Yampi API 30-Minute Cache Serving Stale Stock/Prices

**What goes wrong:** All GET requests to the Yampi API have a default 30-minute cache. A headless storefront displays outdated stock quantities and prices. Customer sees "12 units available," but the product sold out 20 minutes ago. They reach checkout and get an error -- or worse, oversell occurs.

**Why it happens:** Developers build the product listing page, see data coming through, and assume it is real-time. The Yampi docs mention the cache but it is easy to miss. During low-traffic testing, the cache never causes visible issues.

**Consequences:**
- Overselling products that are out of stock
- Price mismatches between storefront and checkout (customer sees R$89, checkout shows R$99)
- CRO urgency elements ("Apenas 3 unidades!") become provably false, destroying trust
- Customer complaints and chargebacks

**Prevention:**
- Use `skipCache=true` query parameter on product detail pages and cart validation calls
- Implement a hybrid caching strategy: cache category/listing pages (acceptable staleness), but always fetch fresh data for PDP, cart, and stock-dependent CRO elements
- Use Yampi webhooks (`order.paid`, `order.cancelled`) to maintain a local stock shadow that decrements/increments in real time
- Never display exact stock numbers from cached API responses for urgency messaging

**Detection:** Compare API response with `skipCache=true` vs without. If they differ frequently, your cache strategy is wrong. Monitor checkout error rates for "out of stock" failures.

**Phase:** Must be addressed in Phase 1 (Yampi integration architecture). Retrofitting caching strategy later means rewriting data fetching throughout the app.

**Confidence:** HIGH -- Yampi FAQ explicitly documents 30-minute cache default ([Yampi FAQ](https://docs.yampi.com.br/faq/introduction))

---

### Pitfall 2: Yampi API Rate Limits Breaking the Storefront Under Traffic

**What goes wrong:** Yampi enforces strict rate limits: GET /catalog/products allows only 30 requests/minute. A paid traffic spike (Meta ad goes viral, flash sale) sends hundreds of users to the storefront simultaneously. The API returns 429 Too Many Requests. The storefront shows empty product grids or loading spinners indefinitely.

**Why it happens:** 30 req/min for products is extremely low for a headless storefront. Each page load that calls the API directly counts against this limit. During development with 1-2 users, the limit is never hit. The first real ad campaign exposes the problem.

**Consequences:**
- Storefront breaks during peak traffic (exactly when you are paying for ads)
- Wasted ad spend on users who see broken pages
- Revenue loss at the highest-intent moment

**Prevention:**
- Never call the Yampi API directly from the client browser. Build a thin backend/edge function (Cloudflare Workers, Vercel Edge) that caches responses and serves them
- Implement a local cache layer with intelligent invalidation (webhook-driven for stock changes, time-based for catalog data)
- Pre-fetch and statically generate product pages at build time (SSG) with ISR for updates
- Use `skipCache=true` only for critical real-time checks (stock validation before checkout), not for listing pages
- Token refresh: access tokens expire in 10 minutes. Implement proactive refresh before expiry, not reactive refresh after 401 errors

**Detection:** Monitor 429 responses in your backend logs. Set alerts for rate limit utilization above 60%.

**Phase:** Phase 1 (architecture). The entire data fetching layer must be designed around this constraint from day one.

**Confidence:** HIGH -- Yampi docs explicitly state rate limits: GET /catalog/products = 30/min, GET /orders = 120/min, PUT /orders = 30/min ([Yampi Developer Portal](https://docs.yampi.com.br))

---

### Pitfall 3: Losing Purchase Attribution in the Yampi Checkout Redirect

**What goes wrong:** User clicks "Comprar" on your headless storefront and gets redirected to Yampi Checkout (external domain). The Meta Pixel on YOUR domain fires ViewContent and InitiateCheckout, but the Purchase event fires on YAMPI's domain. Meta cannot stitch these events together. Your ad campaigns show high "Initiate Checkout" but zero "Purchase" events. ROAS reporting is completely wrong. Meta's algorithm cannot optimize for conversions because it never sees them attributed to your ads.

**Why it happens:** Yampi Checkout is a separate domain (checkout.yampi.com.br). Browser-side pixels are domain-scoped. Cross-domain attribution requires explicit configuration. Developers configure the Meta Pixel on the storefront and assume Yampi handles the purchase pixel -- Yampi does fire Purchase events via its own pixel integration, but the event may not be correctly attributed to the original ad click because the fbclid/fbc cookie is lost in the redirect.

**Consequences:**
- 30-70% of purchase conversions invisible to Meta
- Meta ad algorithm cannot optimize for actual buyers
- ROAS appears terrible when it may actually be profitable
- Ad budget gets misallocated based on wrong data
- Google Ads and TikTok tracking face the same domain-boundary problem

**Prevention:**
- Configure Meta Pixel directly in Yampi's checkout settings (Checkout > Scripts e Meta Tags). Yampi fires PageView, InitiateCheckout, AddPaymentInfo, and Purchase events natively
- Pass `fbclid` and `fbc` cookie values as URL parameters when redirecting to Yampi checkout. Use metadata parameters: `?metadata[fbclid]=xxx&metadata[fbc]=xxx`
- Pass ALL UTM parameters through to Yampi checkout URL so attribution data survives the redirect: `?utm_source=facebook&utm_medium=cpc&utm_campaign=xxx`
- Implement server-side CAPI as a parallel tracking path (see Pitfall 4)
- Validate the full funnel in Meta Events Manager: check that Purchase events on the Yampi domain are correctly attributed to ad clicks originating from your storefront
- Use Yampi webhooks (`order.paid`) to send server-side Purchase events back to Meta CAPI as a safety net

**Detection:** In Meta Events Manager, compare InitiateCheckout count (your domain) vs Purchase count (Yampi domain). If ratio is abnormally low (below 1-3%), attribution is broken. Use Meta Pixel Helper on both domains to verify event_id consistency.

**Phase:** Phase 2 (tracking setup). Must be validated before spending ANY money on ads. A single week of broken tracking can waste thousands in ad spend.

**Confidence:** HIGH -- This is a well-documented pattern with external checkout systems. Yampi supports UTM passthrough and metadata ([Yampi Help Center](https://help.yampi.com.br/pt-BR/articles/12166025-como-usar-metadata-e-utms-na-yampi))

---

### Pitfall 4: No Server-Side Tracking (CAPI) = 30-70% Data Loss

**What goes wrong:** Relying solely on browser-side Meta Pixel. iOS 14+ App Tracking Transparency, ad blockers, and browser privacy features block pixel fires. 30-70% of conversions are never reported to Meta. Yampi's native pixel integration is browser-side only (no evidence of CAPI support in Yampi docs).

**Why it happens:** Browser-side pixel is the "easy" setup. CAPI requires a server component. Yampi's built-in pixel integration handles the browser side, giving a false sense of completeness. Developers see events firing in Meta Pixel Helper and assume tracking is complete -- unaware that a huge portion of mobile users (especially from Meta/Instagram in-app browser) never fire the pixel.

**Consequences:**
- Meta reports 30-70% fewer conversions than actually occur
- CPA appears 2-3x higher than reality
- Ad campaigns get paused because they "aren't converting" when they actually are
- Meta's optimization algorithm is starved of conversion signals, leading to worse targeting over time

**Prevention:**
- Build a server-side CAPI integration using Yampi webhooks as the event source:
  1. Yampi fires `order.paid` webhook to your server
  2. Your server sends Purchase event to Meta CAPI with matching `event_id`
  3. Meta deduplicates against browser pixel
- Generate a unique `event_id` on the storefront, pass it via Yampi metadata, and use the SAME ID in both browser pixel and CAPI event
- For deduplication: event name must match exactly (case-sensitive: "Purchase" not "purchase"), event_id must be identical character-for-character, timestamp within 48 hours
- Same pattern for Google Ads Enhanced Conversions and TikTok Events API
- CRITICAL: Webhook handler must respond within 5 seconds (Yampi timeout). Do not process synchronously -- acknowledge immediately, process async

**Detection:** In Meta Events Manager, check "Event Match Quality" score. Below 6.0 indicates poor server-side coverage. Compare browser vs server event counts -- server should be equal or higher than browser.

**Phase:** Phase 2 (tracking). Build the CAPI pipeline before launching ads. This is not an optimization -- it is a requirement for functional ad campaigns in 2026.

**Confidence:** HIGH -- Yampi docs confirm browser-side-only pixel. CAPI data loss statistics from multiple sources ([Rockads](https://blog.rockads.com/capi-vs-pixel/), [Littledata](https://blog.littledata.io/2025/03/04/why-your-meta-ads-are-failing-and-how-server-side-tracking-fixes-it/))

---

### Pitfall 5: ANVISA Regulatory Violations in Product Claims

**What goes wrong:** Product pages, landing pages, and ads use health claims that violate ANVISA regulations for dietary supplements (suplementos alimentares). Claims like "cura diabetes," "emagrece 10kg em 30 dias," "clinicamente comprovado para tratar ansiedade" are illegal. ANVISA has been actively suspending and banning products for exactly this in 2025-2026.

**Why it happens:** The natural/nutraceutical industry is rife with aggressive marketing claims. Competitors make illegal claims and seem to get away with it (survivorship bias). Copywriters write for conversion without understanding regulatory boundaries. The line between allowed "functional claims" and prohibited "therapeutic claims" is genuinely fuzzy.

**Consequences:**
- ANVISA can suspend commercialization of all products (not just the offending one)
- Fines and potential facility closure
- Ad accounts banned (Meta and Google also enforce health claim policies and will reject ads)
- Reputation damage if publicized
- Since September 2025, ALL supplements must be notified with ANVISA -- selling without notification is a sanitary infraction subject to fines and product seizure

**Prevention:**
- Only use claims from ANVISA's positive list (IN 28/2018 and updates). These are the ONLY health-related claims allowed for supplements
- Forbidden phrases: "cura," "trata," "previne doencas," "clinicamente comprovado para [doenca]," "elimina [condicao medica]"
- Allowed patterns: "auxilia no funcionamento do [sistema]," "contribui para a manutencao de [funcao]" -- but ONLY if the ingredient is on the approved list for that specific claim
- Separate store copy (scientific, conservative) from ad copy (emotional but compliant). Both must comply, but ads get more scrutiny
- Never compare supplements to medicines
- Never show before/after results implying disease treatment
- Verify all products have active ANVISA notification (check on ANVISA portal)
- Have a compliance checklist reviewed before publishing ANY product page or ad creative

**Detection:** Audit all product descriptions, landing page headlines, ad copy, testimonial text, and image overlays against the IN 28/2018 positive list. If ANY claim is not on the list, it must be removed or reformulated.

**Phase:** Phase 1 (content creation). Must be embedded in the copywriting process from day one, not audited after launch.

**Confidence:** HIGH -- ANVISA enforcement actions in Nov 2025 (CentralSul suspension) and March 2026 confirm active prosecution. IN 28/2018 is the authoritative positive list. ([ANVISA](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2025/suspensos-suplementos-alimentares-da-centralsul))

---

### Pitfall 6: LGPD Non-Compliance with Tracking Pixels

**What goes wrong:** Meta Pixel, Google Ads tag, TikTok Pixel, and all tracking scripts fire on page load BEFORE the user consents to cookies. This is a direct LGPD violation. Brazil's enforcement has intensified in 2025-2026 with targeted audits specifically looking for: pre-ticked consent boxes, grouped consent without purpose-specific options, and failure to honor withdrawal.

**Why it happens:** Cookie consent is implemented as a cosmetic banner that does not actually block scripts. Tracking pixels are loaded in the HTML head unconditionally. The consent banner saves a preference to localStorage but the pixels already fired milliseconds before the user even saw the banner. Developers treat consent as a UX checkbox rather than a technical gate.

**Consequences:**
- LGPD fines (up to 2% of revenue, capped at R$50M per infraction)
- Mandatory public disclosure of the violation
- Tracking data collected without consent may need to be deleted, retroactively invalidating ad campaign data
- Loss of consumer trust

**Prevention:**
- Implement a REAL consent gate: NO tracking scripts load until explicit consent is given
- Use a consent management approach where scripts are injected dynamically only after opt-in
- Cookie categories must be granular: analytics, marketing/advertising, and functional -- each with separate opt-in
- Consent must be in Portuguese with clear descriptions of what each category does
- "Reject all" must be as easy as "Accept all" (same number of clicks)
- Essential cookies (session, cart) do not require consent, but tracking pixels are NOT essential
- On consent withdrawal: actively remove tracking cookies and stop script execution
- First-party data strategy: collect email/phone at newsletter signup (with consent) as a hedge against tracking restrictions

**Detection:** Use browser DevTools Network tab. Load the page fresh (no cookies). Check if any requests to facebook.com, google-analytics.com, or tiktok.com fire before the consent banner is interacted with. If they do, you are non-compliant.

**Phase:** Phase 2 (tracking setup). The consent gate must be built BEFORE any tracking pixels are implemented, not bolted on after.

**Confidence:** HIGH -- LGPD Article 7 requires explicit consent for marketing data processing. Brazil enforcement intensifying per multiple sources ([Securiti](https://securiti.ai/blog/lgpd-cookies/))

---

## Moderate Pitfalls

---

### Pitfall 7: Fake Social Proof Destroying Trust (and Legal Risk)

**What goes wrong:** The "Maria de SP comprou ha 3 minutos" pop-up is fabricated data. Customers discover this (inspect element, same names repeating, timing doesn't match). Trust evaporates. In a nutraceutical store where health trust is paramount, this is devastating.

**Why it happens:** Social proof pop-ups are standard CRO practice. But for a new store with zero orders, there is no real data to display. Teams implement fake notifications as a "placeholder" that never gets replaced with real data.

**Prevention:**
- Phase 1: Do NOT implement social proof pop-ups. You have zero orders -- there is no proof to show
- Phase 2+: Only implement when you have real Yampi order data flowing through webhooks. Display actual recent purchases (anonymized: "Cliente em SP comprou ha X minutos")
- Use verifiable social proof instead: real testimonial count from Yampi reviews, actual units sold counter, genuine star ratings
- If you must show urgency early, use inventory-based ("Ultimas X unidades") driven by real Yampi stock data, not fabricated purchase notifications
- FTC (US, relevant if you ever run international ads) fined companies $53,088 per violation for fake reviews. Brazil's CDC (Codigo de Defesa do Consumidor) has analogous provisions against misleading advertising

**Detection:** Ask yourself: "Is this data real?" If the answer is "no" or "sort of," do not display it.

**Phase:** Defer to Phase 3+ when real order data exists. Do NOT implement in MVP.

**Confidence:** HIGH -- 54% of customers say they would never buy from a store with fake reviews ([TrustPulse](https://trustpulse.com/reasons-to-avoid-fake-social-proof/))

---

### Pitfall 8: Sticky Bottom CTA Unusable on iOS Safari

**What goes wrong:** The sticky "COMPRAR AGORA" button fixed to the bottom of the mobile viewport is covered by Safari's bottom toolbar on iOS. Users cannot tap the button without first scrolling to hide the toolbar. On some devices, the button is completely hidden behind the navigation bar.

**Why it happens:** iOS Safari's bottom bar overlays web content rather than reducing the viewport. Using `position: fixed; bottom: 0` places the button exactly where Safari's toolbar sits. The `100vh` CSS unit includes the area behind the toolbar on iOS. This is intentional Apple behavior, not a bug.

**Consequences:**
- Primary CTA unreachable on the dominant mobile platform (iOS = ~55% of Brazilian premium mobile market)
- Users must scroll to reveal the button, adding friction at the most critical conversion moment
- Double-tap required: first tap triggers Safari's toolbar to appear, second tap hits the button
- 80%+ of traffic is mobile from social ads -- this directly impacts conversion rate

**Prevention:**
- Use `env(safe-area-inset-bottom)` CSS function: `bottom: calc(16px + env(safe-area-inset-bottom))`
- Add `<meta name="viewport" content="viewport-fit=cover">` to enable safe area insets
- Use `100dvh` (dynamic viewport height) instead of `100vh` for any full-height calculations
- Test on actual iOS devices (not just Chrome DevTools responsive mode, which does not replicate Safari toolbar behavior)
- Give the sticky button sufficient bottom padding: at least `env(safe-area-inset-bottom) + 16px` clearance
- Consider placing the CTA slightly higher than absolute bottom to avoid ALL bottom-bar conflicts across browsers

**Detection:** Test on a real iPhone with Safari. Scroll down. Try to tap the bottom button. If it requires two taps or is partially hidden, the fix is needed.

**Phase:** Phase 1 (mobile-first UI implementation). This is a launch-blocking issue for a mobile-first store.

**Confidence:** HIGH -- Well-documented iOS Safari behavior affecting all fixed-bottom elements ([Opus.ing](https://opus.ing/posts/fixing-ios-safaris-menu-bar-overlap-css-viewport-units), [Apple Community](https://discussions.apple.com/thread/256138682))

---

### Pitfall 9: Checkout Friction from Missing PIX and Installments

**What goes wrong:** Yampi Checkout handles payments, but if the checkout experience does not prominently surface PIX and parcelamento (installment) options, conversion drops dramatically. Brazilian consumers expect to see: PIX with instant discount (5-10% off), credit card installments (parcelado em ate 12x), and boleto as fallback. If any of these are buried or missing, abandonment spikes.

**Why it happens:** Since Yampi handles the checkout, developers assume payment UX is "handled." But the STOREFRONT must communicate payment options before the user reaches checkout. A product page showing only "R$199" without "ou 12x de R$19,90" or "R$169 no PIX" fails to match Brazilian shopping expectations.

**Consequences:**
- 48% of shoppers abandon checkout due to unexpected costs -- if they didn't know installment was available, the full price is a "surprise cost"
- Not showing PIX option = forcing many shoppers into second-choice payment method (or losing them entirely). PIX commands 40% of Brazil's e-commerce share
- 85.65% mobile cart abandonment rate already -- every friction point matters

**Prevention:**
- Display PIX price prominently on product cards and PDP: "R$169,15 no PIX (15% OFF)"
- Show installment breakdown: "ou 12x de R$19,90 sem juros"
- Surface all payment methods in the product page, not just at checkout
- Use Yampi's price data to calculate and display installment values on the storefront
- The free shipping bar ("Falta R$XX para FRETE GRATIS") should display before cart, not just at checkout
- Pre-populate the Yampi checkout URL with product/cart data so the transition feels seamless

**Detection:** Track the click-through rate from product page to checkout and from checkout initiation to purchase completion. Large drops indicate friction.

**Phase:** Phase 1 (product page UI). Payment information display is core product page content, not a nice-to-have.

**Confidence:** HIGH -- PIX holds 40% of e-commerce payments, installments are standard. 18% higher checkout completion with PIX integration ([WooshPay](https://www.wooshpay.com/resources/knowledge/2025/11/24/brazil-payment-methods-ecosystem-pix-on-top-local-cards-still-critical-boleto-not-dead/))

---

### Pitfall 10: Client-Side Rendering Killing SEO

**What goes wrong:** A headless storefront built as a client-side SPA (React/Next without SSR, or vanilla JS rendering via innerHTML) serves empty HTML to search engine crawlers. Googlebot must execute JavaScript to see content, which adds hours-to-weeks of indexing delay. Product pages may be partially indexed or not indexed at all.

**Why it happens:** The current eNatural codebase renders ALL content via JavaScript (`innerHTML` from data arrays). This pattern, if carried to the headless store, means Google sees `<div id="products"></div>` with no content until JS executes. Developers see the rendered page in their browser and assume Google sees the same thing.

**Consequences:**
- Product pages invisible to Google for weeks after launch
- Organic traffic potential eliminated
- JSON-LD structured data injected via JS may not be parsed reliably
- Competitors with server-rendered pages outrank you by default
- Google allocates limited rendering budget -- complex pages may timeout and get partial indexation

**Prevention:**
- Use SSR or SSG for ALL product pages. The HTML sent to the browser must contain full product content, structured data, meta tags, and pricing
- If using a framework: Next.js with SSG/ISR, or Astro with static generation
- If staying vanilla: pre-render HTML at build time from Yampi API data using a simple Node.js build script
- Critical rendering path: title, h1, product description, price, and JSON-LD must be in the initial HTML response
- Test with `curl` or `fetch()` (no JS execution) -- if the response is empty divs, SEO is broken
- Use Google Search Console's URL Inspection tool to verify what Googlebot actually sees

**Detection:** View page source (not Inspect Element). If product content is absent in the raw HTML, SEO is fundamentally broken.

**Phase:** Phase 1 (architecture decision). The rendering strategy must be decided before any code is written.

**Confidence:** HIGH -- Google's own documentation confirms JS rendering delays. Headless SEO is extensively documented ([Agility CMS](https://agilitycms.com/blog/are-headless-cms-good-for-seo), [ClickRank](https://www.clickrank.ai/javascript-rendering-affect-seo/))

---

### Pitfall 11: CRO Over-Aggression Backfiring in Health/Nutraceutical Context

**What goes wrong:** Stacking too many urgency/scarcity elements simultaneously -- countdown timer + low stock warning + purchase notification pop-up + exit-intent popup + flashing CTA -- makes the store feel like a scam. In the nutraceutical space where consumers are already skeptical about health claims, this destroys credibility. The "organic editorial minimalism" brand positioning clashes violently with aggressive dark patterns.

**Why it happens:** Each CRO element tested in isolation shows a conversion lift. But the combined effect creates "urgency fatigue." Marketing pushes for maximum conversion pressure. No one evaluates the cumulative perception.

**Consequences:**
- Trust loss in a category that depends on trust (health products)
- Higher bounce rates from ad traffic (wasted ad spend)
- Brand perception shifts from "premium organic" to "dropshipping scam"
- Countdown timers that reset on refresh are immediately detectable and kill credibility
- Long-term brand damage that is hard to reverse

**Prevention:**
- Maximum 2 urgency elements visible at any time on a single page
- Hierarchy: trust signals FIRST (seals, reviews, guarantee), urgency signals SECOND (and smaller)
- Countdown timers: only for REAL time-limited offers. Store the deadline server-side. If the timer resets on page refresh, do not use it
- Stock indicators: only from real Yampi inventory data. "Apenas 3 unidades" must be true
- Purchase notifications: only from real orders (see Pitfall 7)
- Social proof (review count, customer count) is MORE effective than urgency in health/nutraceutical
- The "cientifico acessivel" tone in the store must DOMINATE. Urgency is a subtle accent, not the main instrument
- A/B test CRO elements: measure not just conversion rate but also return rate and customer satisfaction

**Detection:** Load the product page on mobile. Count visible urgency/scarcity elements above the fold. If more than 2, it is too aggressive. Ask someone unfamiliar with the store: "Would you trust buying health supplements from this site?"

**Phase:** Phase 1 (design system). Establish the CRO intensity guidelines before building components.

**Confidence:** MEDIUM -- CRO backfire research is directional, not specific to Brazilian nutraceuticals. But the pattern is well-established ([MarTech](https://martech.org/3-popular-cro-tactics-can-backfire-terribly/), [UX Psychology](https://uxpsychology.substack.com/p/the-use-of-scarcity-cues-in-e-commerce))

---

## Minor Pitfalls

---

### Pitfall 12: Yampi OAuth Token Expiry Breaking the Storefront

**What goes wrong:** Yampi access tokens expire after 10 minutes. If the backend/edge function does not proactively refresh tokens, it will serve 401 errors to users until the token is manually refreshed. Refresh tokens last 30 days but if THOSE expire, full re-authentication is required.

**Prevention:**
- Implement proactive token refresh (refresh at 8 minutes, not after 401 failure)
- Store refresh tokens securely (not in client-side code)
- Set up alerts for authentication failures
- Implement a circuit breaker: if auth fails, serve cached data rather than errors

**Phase:** Phase 1 (backend infrastructure).

**Confidence:** HIGH -- Yampi docs explicitly document 10-minute access token / 30-day refresh token lifecycle.

---

### Pitfall 13: Event Deduplication Failure Inflating Conversion Counts

**What goes wrong:** Both Meta Pixel (browser) and CAPI (server) send Purchase events, but without matching `event_id` values. Meta counts each purchase twice. Reported conversions are 2x actual. CPA appears artificially low. Budget decisions based on wrong data.

**Prevention:**
- Generate a UUID `event_id` on the storefront before redirect to checkout
- Pass it via Yampi metadata: `?metadata[event_id]=uuid`
- Use the SAME `event_id` in both browser pixel fire AND server-side CAPI event
- Event names must match exactly (case-sensitive): "Purchase" on both sides
- Timestamp must be within 48 hours
- Validate in Meta Events Manager: check for "Duplicate events" warning

**Phase:** Phase 2 (tracking implementation).

**Confidence:** HIGH -- Meta's own documentation details deduplication requirements ([Meta for Developers](https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/))

---

### Pitfall 14: In-App Browser Tracking Failures (Instagram/Facebook/TikTok)

**What goes wrong:** 80%+ of traffic comes from social media ads. Users click ads and land on the storefront inside the platform's in-app browser (Instagram WebView, Facebook WebView, TikTok WebView). These browsers have restricted cookie access, different JavaScript execution environments, and inconsistent pixel behavior. Tracking events fire inconsistently or not at all.

**Prevention:**
- Test all tracking events specifically in each in-app browser (not just Chrome/Safari)
- Server-side CAPI is the safety net for in-app browser failures
- Use the `fbp` and `fbc` parameters proactively -- in-app browsers may not persist these cookies
- Consider a data layer that fires events via `navigator.sendBeacon()` on page unload to survive aggressive in-app browser cleanup
- UTM parameters survive in-app browsers (they are in the URL) -- always pass them to Yampi checkout

**Phase:** Phase 2 (tracking QA).

**Confidence:** MEDIUM -- In-app browser behavior is poorly documented and changes frequently. Known issue but specifics vary by platform version ([Maxim Mazurok's Blog](https://maxim.mazurok.com/blog/meta-pixel-traps-in-app-browsers))

---

### Pitfall 15: Yampi Webhook 5-Second Timeout Causing Missed Events

**What goes wrong:** Yampi webhooks require acknowledgment within 5 seconds (HTTP 200/201). If the webhook handler does anything synchronous (database write, API call to Meta CAPI, email trigger), it may exceed the timeout. Yampi retries, potentially causing duplicate processing. Or worse, stops sending webhooks after repeated timeouts.

**Prevention:**
- Acknowledge webhook IMMEDIATELY (respond 200 within milliseconds)
- Push the webhook payload to a queue (Redis, SQS, or even a simple in-memory queue for edge functions)
- Process asynchronously: send CAPI events, update local cache, trigger notifications
- Implement idempotency: use order ID to prevent duplicate processing on retries
- Log all webhook receipts and processing outcomes for debugging

**Phase:** Phase 1 (backend architecture).

**Confidence:** HIGH -- Yampi docs specify 5-second timeout requirement.

---

### Pitfall 16: WhatsApp Button Overlapping Sticky CTA on Mobile

**What goes wrong:** The floating WhatsApp button (bottom-right) and the sticky "COMPRAR" CTA (bottom-center/full-width) compete for the same screen real estate on mobile. They overlap, cover each other, or collectively consume 25%+ of the visible viewport. On small screens (375px), the user sees more floating UI than content.

**Prevention:**
- Position WhatsApp button above the sticky CTA: `bottom: calc(env(safe-area-inset-bottom) + 80px)`
- On PDP (product detail page), consider hiding WhatsApp button or making it a small icon -- the CTA is more important
- On listing/home pages without sticky CTA, WhatsApp button uses standard bottom-right position
- Test on 375px viewport (iPhone SE). If floating elements cover more than 15% of viewport, reduce

**Phase:** Phase 1 (mobile UI implementation).

**Confidence:** MEDIUM -- Based on standard mobile UI patterns and the project's own requirements (both elements specified in PROJECT.md).

---

## Phase-Specific Warnings

| Phase Topic | Likely Pitfall | Mitigation | Severity |
|-------------|---------------|------------|----------|
| Yampi API integration | 30-min cache serving stale data (#1) | Hybrid caching with skipCache on critical paths | CRITICAL |
| Yampi API integration | Rate limits under ad traffic (#2) | Backend caching layer, never call API from browser | CRITICAL |
| Yampi API integration | OAuth token expiry (#12) | Proactive token refresh, circuit breaker | MODERATE |
| Tracking setup | Purchase attribution lost in redirect (#3) | UTM/metadata passthrough, pixel on both domains | CRITICAL |
| Tracking setup | No CAPI = 30-70% data loss (#4) | Webhook-driven CAPI pipeline | CRITICAL |
| Tracking setup | LGPD consent gate missing (#6) | Block all tracking scripts until opt-in | CRITICAL |
| Tracking setup | Event deduplication failure (#13) | Shared event_id via metadata | MODERATE |
| Tracking setup | In-app browser failures (#14) | CAPI safety net, sendBeacon fallback | MODERATE |
| Product content | ANVISA violations (#5) | IN 28/2018 positive list audit | CRITICAL |
| Mobile UI | iOS Safari sticky CTA blocked (#8) | env(safe-area-inset-bottom), real device testing | HIGH |
| Mobile UI | WhatsApp vs CTA overlap (#16) | Conditional positioning per page type | MODERATE |
| CRO implementation | Fake social proof (#7) | Only real data, defer to post-launch | HIGH |
| CRO implementation | Over-aggression backfire (#11) | Max 2 urgency elements, trust-first hierarchy | HIGH |
| Product page UI | Missing PIX/installments (#9) | Surface payment options on PDP | HIGH |
| Architecture | Client-side rendering killing SEO (#10) | SSR/SSG, validate with curl | HIGH |
| Backend | Webhook timeout (#15) | Async processing, immediate acknowledgment | MODERATE |

---

## Sources

### Yampi-Specific
- [Yampi Developer Portal - API Introduction](https://docs.yampi.com.br) -- Rate limits, caching, authentication
- [Yampi FAQ](https://docs.yampi.com.br/faq/introduction) -- API limitations, rate limits, webhook timeouts
- [Yampi Help - Meta Pixel Events](https://help.yampi.com.br/pt-BR/articles/6067048-quais-sao-os-eventos-disparados-pelo-pixel-do-facebook) -- Browser-side pixel events fired by Yampi
- [Yampi Help - Metadata and UTMs](https://help.yampi.com.br/pt-BR/articles/12166025-como-usar-metadata-e-utms-na-yampi) -- Attribution passthrough to checkout
- [Yampi Help - Google Ads](https://help.yampi.com.br/pt-BR/articles/6067055-como-configurar-o-google-ads-na-yampi) -- Google conversion tracking setup

### ANVISA Regulatory
- [ANVISA - CentralSul Supplement Suspension (Nov 2025)](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2025/suspensos-suplementos-alimentares-da-centralsul) -- Active enforcement of claim violations
- [ANVISA - Four Supplement Brands Banned (2025)](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2025/anvisa-proibe-quatro-marcas-de-suplementos-alimentares)
- [CMA Law - New Supplement Regulations](https://cmalaw.com/conteudos/nova-regulacao-para-suplementos-alimentares-veja-como-ficam-regras-de-comercializacao-rotulagem-e-fiscalizacao-do-setor-que-tem-ate-setembro-para-se-adequar/) -- September 2025 notification deadline
- [Terra Brasil - ANVISA Suspensions March 2026](https://terrabrasilnoticias.com/2026/03/anvisa-suspende-suplementos-alimentares-apos-identificar-propaganda-enganosa-e-ingredientes-proibidos/) -- Ongoing enforcement

### Tracking and Attribution
- [Rockads - CAPI vs Pixel Data Loss](https://blog.rockads.com/capi-vs-pixel/) -- 61-72% mobile conversion data loss without CAPI
- [Littledata - Why Meta Ads Are Failing](https://blog.littledata.io/2025/03/04/why-your-meta-ads-are-failing-and-how-server-side-tracking-fixes-it/) -- Server-side tracking necessity
- [Meta - Event Deduplication](https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/) -- Official deduplication requirements
- [Maxim Mazurok - In-App Browser Pixel Traps](https://maxim.mazurok.com/blog/meta-pixel-traps-in-app-browsers) -- In-app browser tracking issues

### LGPD Compliance
- [Securiti - LGPD and Cookies](https://securiti.ai/blog/lgpd-cookies/) -- LGPD cookie consent requirements
- [SecurePrivacy - Cookie Consent Implementation](https://secureprivacy.ai/blog/cookie-consent-implementation) -- Technical consent gate patterns

### CRO and Trust
- [MarTech - CRO Tactics That Backfire](https://martech.org/3-popular-cro-tactics-can-backfire-terribly/) -- Urgency/scarcity backfire patterns
- [UX Psychology - Scarcity Cues Impact on Trust](https://uxpsychology.substack.com/p/the-use-of-scarcity-cues-in-e-commerce) -- Negative emotions from countdown timers
- [TrustPulse - Fake Social Proof Reasons to Avoid](https://trustpulse.com/reasons-to-avoid-fake-social-proof/) -- 54% customer loss from fake reviews
- [Nudgify - How Fake Social Proof Destroys Business](https://www.nudgify.com/fake-social-proof/) -- Trust damage analysis

### Mobile UX
- [Opus.ing - iOS Safari Menu Bar Overlap Fix](https://opus.ing/posts/fixing-ios-safaris-menu-bar-overlap-css-viewport-units) -- safe-area-inset-bottom solution
- [Baymard - Cart Abandonment Reasons](https://baymard.com/blog/ecommerce-checkout-usability-report-and-benchmark) -- 85.65% mobile abandonment rate

### Brazilian Payments
- [WooshPay - Brazil Payment Ecosystem 2025](https://www.wooshpay.com/resources/knowledge/2025/11/24/brazil-payment-methods-ecosystem-pix-on-top-local-cards-still-critical-boleto-not-dead/) -- PIX at 40% share, installments essential
- [Substack - Brazil $346B PIX Opportunity](https://dwaynegefferie.substack.com/p/brazil-the-346-billion-opportunity) -- PIX market data

### SEO and Rendering
- [Agility CMS - Headless CMS and SEO 2025](https://agilitycms.com/blog/are-headless-cms-good-for-seo) -- CSR indexing challenges
- [ClickRank - JavaScript Rendering SEO Guide 2026](https://www.clickrank.ai/javascript-rendering-affect-seo/) -- Google rendering queue delays
