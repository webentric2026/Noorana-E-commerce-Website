# House of Nooranaa --- Website Design Specification

**File:** `design.md`\
**Project:** House of Nooranaa e-commerce website\
**Purpose:** A working design and implementation specification covering
brand identity, visual system, page structure, components, interactions,
responsive behaviour, commerce, SEO, accessibility, and outstanding
business inputs.

> **Source note:** This specification is based on the supplied jewellery
> homepage reference, the official bilingual gold logo supplied in the
> conversation, and the agreed cream--beige--satin-gold direction. The
> reference is a static one-page screenshot. It does not establish the
> original site's code, exact fonts, measurements, backend, or
> interactive behaviour. Recommendations below are implementation
> decisions where the source does not provide those details.

---

# 1. Brand foundation

## 1.1 Identity

- Use the supplied official bilingual gold logo as the authoritative
  brand mark.
- Preserve its lettering, Hindi tagline, jewellery/ring motif,
  proportions, and gold finish.
- Do not stretch, crop, redraw, recolour, or replace the logo with
  typed text.
- Obtain a transparent SVG or high-resolution PNG for the website
  header. Do not use the black-background logo image as-is on an ivory
  header if a clean export can be obtained.
- Brand impression: elegant, timeless, premium, feminine, modern, and
  minimal.
- Brand voice: concise, confident, warm, and refined. Avoid
  exaggerated luxury claims and generic sales language.

## 1.2 Brand keywords

`Elegant` · `Timeless` · `Premium` · `Feminine` · `Minimal` ·
`Distinctive`

## 1.3 Design principles

1.  Photography leads; jewellery and lifestyle imagery carry the visual
    story.
2.  Whitespace is intentional; do not fill every area with text or
    decoration.
3.  Gold is an accent, not the dominant background colour.
4.  Editorial serif headlines are balanced by a readable sans-serif
    interface.
5.  Shopping actions remain obvious and familiar.
6.  Reuse consistent spacing, buttons, cards, and type rules.
7.  Design mobile layouts deliberately rather than shrinking desktop
    layouts.
8.  In image-and-content components, both columns share the same height.
    Equalise by reducing the content (spacing/leading), never by
    stretching the image or video beyond its intended height.
9.  Every primary CTA is a fully rounded pill: espresso background, ivory
    text, bronze hover. Shape and colour stay consistent site-wide.
10. The header wears a constant frosted-glass ground (translucent
    ivory + backdrop blur) that blends with the page at the top and
    lets content blur softly beneath it while scrolling.
11. Motion is restrained and purposeful: crossfades, one slow curtain
    lift after the opening splash, no parallax or bouncing.

---

# 2. Visual identity

## 2.1 Approved working colour palette

Token Hex Primary use

---

Ivory `#F8F5EF` Main background, header, light surfaces
Beige `#E9DFD0` Secondary sections, soft panels
Champagne `#D4C1A5` Card surfaces, subtle highlights
Satin Gold `#B99A65` Fine borders, icons, small accents
Bronze `#79664E` Secondary text and muted labels
Espresso `#302A25` Main text, dark buttons, footer

Suggested visual balance: ivory 45%, beige 20%, espresso 15%, champagne
10%, satin gold 10%. This is a guide, not a rigid rule.

### Colour usage

- Main page background: `#F8F5EF`.
- Alternate section background: `#E9DFD0`.
- Product/category surfaces: `#E9DFD0` or `#D4C1A5`.
- Main headings and body text: `#302A25`.
- Secondary text: `#79664E`.
- Borders and decorative lines: `#D4C1A5` or `#B99A65`.
- Header/navigation: frosted transparent ivory (`#F8F5EF` at 80%
  opacity + `backdrop-blur`) at all scroll positions — no solid colour
  change on scroll; a champagne bottom border and whisper shadow
  appear in the compact state.
- Primary button: espresso background with ivory text, pill-shaped.
- Secondary button: ivory/transparent background, satin-gold border,
  espresso text.
- Footer: espresso background with ivory text and restrained gold
  details.

**Contrast rule:** Do not use satin gold or champagne for small body
text on ivory. Use espresso for important text. Bronze is for secondary
text only where contrast and font size remain readable.

## 2.2 Typography

Use two primary font families only.

### Display --- Cormorant Garamond

Use for hero headlines, section headings, editorial statements,
brand-story headings, campaign titles, and selected collection headings.

- Weights: 400 and 500.
- Use regular for most headings.
- Use italic selectively for short expressive phrases.
- Do not use it for long paragraphs, dense product details, or form
  controls.

### Interface --- DM Sans

Use for navigation, body copy, product names and prices, buttons, forms,
filters, breadcrumbs, labels, and footer links.

- Weights: 400, 500, and 600.
- Prioritise legibility and consistent line-height.

### Type scale

Element Desktop Mobile Font

---

Hero headline 64--76px 40--48px Cormorant Garamond
Section heading 38--48px 30--36px Cormorant Garamond
Editorial subheading 26--32px 23--28px Cormorant Garamond
Page title 42--54px 32--40px Cormorant Garamond
Product name 15--18px 14--16px DM Sans
Body 14--16px 14--15px DM Sans
Navigation 11--13px 13--15px DM Sans
Button 12--14px 12--14px DM Sans
Small label 10--12px 10--12px DM Sans

Use responsive `clamp()` values where practical. Use uppercase sparingly
for eyebrow labels and navigation; apply restrained letter spacing.

---

# 3. Layout, spacing, and shape

## 3.1 Global layout

- Maximum content width: 1200--1280px.
- Centre the main content container.
- Desktop side gutters: 48--64px.
- Tablet side gutters: 28--36px.
- Mobile side gutters: 18--22px.
- Use full-bleed photography selectively; keep text and product
  content aligned to the main container.

## 3.2 Spacing scale

Use 4px increments: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, and 96px.
Typical desktop section spacing is 80--120px; reduce it on tablet and
mobile.

## 3.3 Shape language

- Category cards: 10--14px radius.
- Editorial images: 10--16px radius where suitable.
- Product cards: 8--12px radius.
- Buttons: pill-shaped.
- Inputs: 8--12px radius; search may be pill-shaped.
- Prefer thin borders to heavy shadows.
- Avoid excessive rounded cards; the overall feel should remain
  editorial.

---

# 4. Global website shell

## 4.1 Announcement bar

Use a slim strip for one current message: a collection launch, shipping
update, or confirmed promotion.

- Keep copy short.
- Bronze `#79664E` background with ivory text, 10–11px medium DM Sans,
  ~0.8px letter spacing, centred, ~32px tall. Current copy is a MOCK
  offer placeholder — "Festive Offer · Flat 15% Off Sitewide · Code
  NOORANA15", linking to `/shop` — to be replaced with the confirmed
  business promotion before launch.
- Do not rotate messages rapidly.
- Publish only verified offers and terms.
- Make it dismissible only if that behaviour is required.

## 4.2 Header and navigation

### Desktop arrangement

Three-part layout in a `1fr / auto / 1fr` grid so the logo stays
geometrically centred in the viewport at every width:

- Left: contact number item (phone icon, `tel:` link to the official
  supplied number). Shown from 768px up.
- Centre: official bilingual logo (actual asset, natural aspect
  ratio, clickable to home; ~172px wide on desktop).
- Right: search field, then account, wishlist and shopping-bag icons.

The primary navigation is a separate centred row below the main header.

### Primary navigation order

1.  Categories (mega-menu)
2.  Collections (dropdown)
3.  Best Sellers
4.  Our Story
5.  Contact

Uppercase DM Sans, 11px medium, ~0.06em tracking, espresso text;
hover/active in bronze with a thin satin-gold underline. Dropdown
panels hang centred under their trigger button (clamped 12px inside
the viewport when a wide panel cannot centre without overflowing);
the Categories mega-menu's three columns share identical heading and
row baselines with single-line (nowrap) links.

### Navigation destinations

All links and copy are configured centrally in
`src/lib/navigation.ts` — components never hardcode URLs.

**Categories:** Grouped mega-menu of the launch categories
(Necklaces, Earrings, Nose Jewelry), each with subcategory links
deep-linking the listing filter (`?subcategory=…`), plus All Products
→ `/collections/all`. Only categories that exist in the catalogue.

**Collections:** Dropdown of the four occasion tiers, each with its
own dedicated page — Festive (`/collections/festive`), Wedding
(`/collections/wedding`), Semi Bridal & Bridesmaid
(`/collections/semi-bridal-bridesmaid`), Bridal (`/collections/bridal`)
— plus All Collections, the combined tier presentation at
`/collections/festive-wedding-wear`. There is no separate primary-nav
item for the occasion collection.

**Best Sellers:** `/best-sellers`, populated from actual sales or an
approved merchandising list.

**Our Story:** `/our-story`.

**Contact:** `/contact`. (Wishlist remains a header utility icon and a
mobile-drawer shortcut, but is no longer a primary-nav text link; the
Zodiac collection page still exists under Collections but has no
primary-nav item.)

### Utility icons

- Search field: minimal pill (96px, widening to 132px at desktop and
  further on focus), champagne border turning satin gold on focus,
  placeholder "Search jewellery...", icon button at the right end.
  Submits natively to `/search?q=…`. Below desktop it collapses to a
  search icon that opens a full-width search panel under the header.
  In the compact scrolled state the field is removed entirely at
  every width and the standalone search icon (same toggle/panel)
  replaces it.
- Account (`user-round`)
- Wishlist (`heart`) — filled with a count badge when items are saved
- Shopping bag/cart (`shopping-bag`) — opens the cart drawer; count
  badge when the bag contains items

Icons are 17px outline Lucide at 1.5 stroke, espresso, no filled
circular backgrounds.

Every icon-only control needs an accessible name, keyboard focus state,
and working action. Show a cart quantity indicator when the cart
contains items.

### Header behaviour

- The announcement bar is **not** sticky: it scrolls away. The main
  header + navigation row form the sticky unit (~178px total at tablet
  incl. announcement, 186px at desktop in the expanded state, measured
  for viewport-height calculations).
- The header background is frosted transparent ivory at all scroll
  positions (`bg-ivory/80` + `backdrop-blur-md`) — it blends with the
  ivory page at the top, and content scrolling beneath the stuck
  header blurs softly under it. There is no solid colour change on
  scroll.
- Past ~100px of scroll the header smoothly **compacts** over 500ms
  (`cubic-bezier(0.22,1,0.36,1)`): main row 80/94/102px → 64/70/72px,
  logo ~25% smaller (aspect preserved, still centred), search field
  shorter/narrower, store-info type slightly smaller, nav row
  52px → 38px with tighter gaps, plus a whisper shadow. Scrolling back
  above the threshold restores the expanded state identically. State
  updates are rAF-throttled and only fire on threshold crossings
  (Lenis-compatible); reduced-motion visitors keep the expanded
  header permanently.
- Active navigation state is bronze text with a full satin-gold
  underline.
- Dropdowns must support pointer, keyboard (focus opens, Escape
  closes, blur-out closes), and touch (tap toggles), and stay open
  while the pointer travels from trigger into the panel.

### Mobile header

- Menu button left, centred logo, search toggle and shopping bag
  right (account and wishlist live in the drawer on mobile).
- Search opens a full-width panel under the header.
- Expandable navigation drawer (Radix Dialog): Categories and
  Collections expand as accordions; 16px main links, 14px children.
- Close by close button, Escape key, backdrop, or navigation
  selection. Focus is trapped and returned on close.

---

# 5. Homepage structure

Follow the editorial, photography-led sequence of the supplied
reference. The screenshot shows the visual order below; interaction
details are recommendations because the source is static. As built,
the implemented homepage order is: hero (§5.1) → Shop by Category
(§5.3) → Trust & Assurance strip (full-width espresso band, four
trust indicators) → Brand Introduction (§5.2 film + copy) →
Editorial collections ("Go on. Indulge." — three full-bleed banners:
Statement → `/shop/earrings`, Traditional → `/collections/festive`,
Everyday → `/collections/everyday`; frosted text panel that fades out
on hover; stacked on mobile, scroll row on tablet, three-across on
desktop. On mobile/tablet only the collection heading shows by
default — an arrow toggle at the panel's right pulls the description
and CTA up, and the same button (arrow flipped) tucks them back down;
desktop always shows the full copy) → Instagram showcase
(`@nooranaa.official` post cards — profile header, actual
`src/assets/instagram/` creatives, action row — each linking to the
official profile) → Customer Reviews (layered 3D carousel on soft
beige; all nine supplied reviews rotate through centre/left/right
positions, autoplay 4.8s with hover/focus/touch pause, arrows + dots +
swipe + keyboard, no invented identities or ratings) → SiteFooter
(espresso: brand + newsletter, Shop, Customer Care, Information,
contact/GSTIN, Instagram social row, legal bar; help/policy routes are
honest placeholders pending business content, no payment methods shown
until a gateway is integrated). A full-width champagne hairline
divider
(`border-b border-champagne/50`) follows each section.

## 5.1 Hero banner

**Purpose:** Establish the brand mood immediately, within the first
viewport. Frameless and photographic — no enclosing card, border or
background image.

**Layout:** Warm-ivory section sized to `calc(100svh − navbar height)`
on desktop/tablet (min-height safeguards; tablet capped at 680px), so
the hero fits the initial viewport without scrolling. Two independent
columns (~48% content / ~46% image, remainder as margins/gap) with no
shared container. On mobile the columns stack: content first, then the
image at 4:5.

**Left column:** centred brand stack at the top ("HOUSE OF NOORANAA"
in Cormorant Garamond with "KHUD KI PEHCHAAN" beneath it in small
bronze uppercase); the H1 **"TIMELESS / FINE JEWELLERY"** in Cormorant
Garamond — fluid `clamp(36px, 5.4vw, 80px)`, regular weight,
tight leading, centred text; supporting
label "DESIGNED TO REFLECT YOU"; the approved description paragraph
(sentence case, ~13px, centred, max-width 420px); and one pill CTA
"EXPLORE THE COLLECTION" (espresso/ivory) to `/collections`.

**Right column — image slideshow:** the only boxed element on the
hero. A standalone rectangle (76% of hero height, vertically centred,
6px radius, soft-beige ground) containing a crossfading slideshow of
the brand's own photographs from `src/assets/hero_images/` (current
rotation: 2 ivory-fabric bangles → 4 pearl necklace → 1 oxidised
jhumka; `3.jpg` watermarked flat-lay and `5.jpg` red-background shots
are excluded from the rotation but kept in the assets folder).

- Crossfade 1s every 4.5s with a slow scale-settle on entry; no
  sliding, parallax or bouncing.
- Subtle pill/dot pagination (champagne inactive, elongated ivory
  active) over a faint bottom scrim; dots are real buttons.
- Autoplay pauses on hover/focus and during touch; horizontal **swipe
  left/right** changes slides on touch devices (`touch-pan-y` keeps
  vertical scrolling intact); reduced-motion disables autoplay and
  shortens the fade.
- Each slide has its own `object-position` and alt text; images served
  through `next/image` at quality 88, first slide prioritised.

**Equal-height rule (applies here and to §5.2):** the content column
and image box share the same height and aligned top/bottom edges. The
image height is never increased to achieve this — the content column
is sized/transferred to the image height instead (hero content column
at the same 76% as the image box).

## 5.2 Brand introduction

A compact two-column section below Shop by Category: brand film left,
written introduction right on desktop; stacked (copy first, film below)
under `xl`. Warm-ivory background matching the page.

**Copy (fixed):** eyebrow "GET TO KNOW US"; heading "A Little About
Nooranaa" (Cormorant Garamond, ~40px); label "JEWELLERY THAT CELEBRATES
YOU"; the two approved description paragraphs; italic serif closing
"Khud Ki Pehchaan."; pill CTA "DISCOVER OUR STORY" to `/our-story`.

**Alignment:** text is centred within its column below `xl`, and
left-aligned on `xl`+ screens (including the eyebrow rule row and the
description block flush to the column edge).

**Video:** the supplied brand film at
`src/assets/brand-introduction-video.mp4` (1920×1080), imported as a
static asset (Turbopack `*.mp4` asset rule in `next.config.ts`) and
shown in a standalone 16:9 container with 6px radius — the video is
never stretched taller to fill space. Playback is view-triggered
(IntersectionObserver at 35% visibility: plays muted/loop/playsInline
in view, pauses out of view), with `preload="metadata"`, no default
controls, a visible accessible pause/play button, and no autoplay at
all under `prefers-reduced-motion` (manual play only).

**Equal-height rule:** the copy column is sized to the film's height
by tightening its own spacing/leading (heading 40px, description
12.5px/1.65) rather than enlarging the video — verified equal heights
(347px = 347px at 1440px wide).

## 5.3 Shop by category

- Eyebrow "THE COLLECTION"; centred Cormorant heading "Shop by
  _Category_" (italic emphasis), 42–48px, no supporting paragraph.
- Five near-square cards (12px radius) in one row on desktop
  (~240px each), horizontally scrollable below `lg` (~1.5–2 visible on
  mobile, snap scrolling, keyboard-focusable scroller, no page-level
  horizontal overflow).
- Categories as built: Earrings (`/collections/earrings`), Jhumkas
  (under the Earrings taxonomy, `/collections/earrings`), Necklaces
  (`/collections/necklaces`), Bangles & Bracelets
  (`/collections/bracelets`), Rings (`/collections/rings`) — only
  categories that exist, linking to existing routes.
- Photography from the latest `src/assets/` set (`earrings.png`,
  `jhumkas.png`, `necklace.png`, `bangles and bracelets.png`,
  `rings.png`) — a cohesive warm-beige product set; per-card
  `object-position` and alt text.
- Espresso pill label (fully rounded, ivory uppercase text) at the
  bottom-left of each image; never hidden behind hover overlays.
- Entire card is the link; hover is a subtle 1.03 image scale within
  the card bounds, labels always visible.
- Closing block centred below the cards: "Can't decide? Browse the
  entire collection." above the pill CTA "SHOP ALL JEWELLERY"
  (espresso/ivory, arrow icon), linking to `/collections/all`.

## 5.3a Category & collection listings (as built)

One reusable listing system (`src/components/products/`) serves every
category page — `/collections/rings`, `/collections/necklaces`,
`/collections/pendants`, `/collections/earrings`, `/collections/bracelets`
— and the aggregate `/collections/all` view (All Jewellery), which adds
multi-select Category filtering. Structure: breadcrumb → compact
Cormorant heading + description + live product count → filter sidebar
(desktop, sticky) / slide-over drawer (mobile) → toolbar (active-filter
chips, sort select: Recommended/Newest/Price/Name) → responsive grid
(4 cols `xl`, 3 at `lg`, exactly 2 on mobile) → Load More (12 at a time).
Filters (style/colour from photo-derived tags; price range derived
dynamically from catalogue prices) update count/grid immediately with
removable chips and a designed empty state. Cards in a row share one
exact height (name block reserved two lines, Add to Bag pinned to the
card foot). On mobile/tablet the Filter/Sort toolbar sticks to the top
under the compact header (frosted ivory). Prices in
`src/data/products.ts` are MOCK placeholders in INR — replace with
verified business pricing before launch; no card ever shows ₹0.
Product cards link to `/products/[slug]` (gallery, qty, Add to Bag via
the zustand bag, wishlist heart persisted in the same store, related
products). Card photography uses per-product focal zoom
(`imageScale`/`imageOrigin` in `src/data/products.ts`, 1.0–2.4× around
the piece) so jewellery fills ~65–75% of every frame consistently
without distortion; hover adds a further gentle 1.03. No product has a
second image, so no alternate-view swap is fabricated. Catalogue data lives in `src/data/products.ts` (25 products
from `src/assets/products/`, names/descriptions provisional from photo
inspection pending business confirmation).

## 5.4 Brand storytelling

Use a two-column editorial composition: lifestyle image on one side;
eyebrow label, large heading, short paragraph, and link on the other.

Content themes may include design inspiration, personal expression,
craftsmanship, meaning, and the relationship between tradition and
contemporary style. Do not make unverified craftsmanship or material
claims.

## 5.5 Attribute/style discovery

Use a centred heading, short supporting line, and horizontal row of
minimal icons or text links.

Possible attributes: Everyday, Minimal, Statement, Traditional,
Contemporary, Wedding, Gifting. Include only attributes that map to real
products or useful landing pages.

## 5.6 Featured collections

- Three editorial collection banners on desktop.
- Each has campaign imagery, collection title, short copy, and CTA.
- Keep image ratios and text placement consistent.
- Desktop: three columns.
- Tablet: two columns or swipe carousel.
- Mobile: stacked cards or swipe carousel with clear controls.

Possible collections: The Everyday Edit, The Statement Edit, The Bridal
Edit. Confirm names and availability before publishing.

## 5.7 Promotional announcement strip

Use for one current promotion or important store message. Publish only
confirmed terms, dates, and eligibility.

## 5.8 Shopping benefits

Recommended cards: - Secure Payments - Shipping Information - Returns &
Exchanges - Customer Support

Each contains a simple line icon, short heading, and one-line
description. Do not claim free shipping, easy returns, delivery times,
or warranties unless confirmed.

## 5.9 Social media gallery

- Heading such as "Follow Our World" or "Beyond Social".
- Two to six approved brand images.
- Link to the brand's social account and, where possible, the original
  post.
- Lazy-load gallery images.
- Use a supported integration or manually managed gallery; do not rely
  on screenshots of Instagram's interface as permanent content.

## 5.10 Final promotional CTA

Use an asymmetrical two-column layout: editorial copy and one CTA on one
side; large campaign image on the other.

Possible copy directions: "Find Your Signature", "Discover the
Collection", or "A Detail That Defines You". Select one message, not all
three.

## 5.11 Footer

Recommended columns:

**Shop:** All Jewellery, Rings, Earrings, Necklaces, Bracelets, New
Arrivals, Collections.

**About:** Our Story, Brand Philosophy, Contact, Journal/Blog if
maintained.

**Customer Care:** FAQs, Shipping Policy, Returns & Exchanges, Privacy
Policy, Terms & Conditions, Refund Policy, Contact Support.

Lower footer area: - Official logo or approved simplified logo lockup. -
Social links. - Copyright notice. - Payment marks if applicable. -
Legal/business details where required. - Optional custom line-art
jewellery illustration.

Visual direction: espresso background, ivory text, restrained satin-gold
details, generous spacing, and small but readable typography.

---

# 6. Required website pages

## 6.1 Shop / All Products

Required: page title, optional introduction, breadcrumbs, product count,
sort control, filters, product grid, and pagination or load-more
behaviour.

Possible filters, only when supported by product data: category, price,
collection, material, colour, availability, and occasion.

Sorting: Featured, Newest, Price low-to-high, Price high-to-low.

## 6.2 Category listing

Examples: Rings, Earrings, Necklaces, Bracelets.

Include category title, optional description, breadcrumbs, optional
banner, filters, sorting, product grid, and pagination/load more. Use
stable, SEO-friendly URLs.

## 6.3 Collection page

Include collection name, campaign image/banner, short editorial
introduction, product listing, relevant filters/sorting, and related
collections where available.

## 6.4 Product detail page

This is a critical conversion page.

Required elements: - Product image gallery. - Product name and price. -
Sale price/discount only when applicable. - Availability. -
Description. - Variant selection where applicable. - Quantity
selector. - Add to Cart. - Wishlist action. - Shipping and returns
information links. - Product specifications. - Related products.

Potential product data fields: - Name and SKU/product ID - Category and
collection - Price and compare-at price, if applicable - Images -
Description - Materials - Dimensions/size - Colour/finish - Weight, if
relevant - Availability/stock - Variants - Care instructions -
Shipping/return references

Do not invent material, purity, plating, gemstone, warranty, or care
claims. These must come from verified product data.

Gallery requirements: main image, thumbnails or swipe navigation,
zoom/enlarged view where useful, consistent image ratios, mobile swipe
support, and meaningful alt text.

## 6.5 Search

Search products by name and supported attributes. Provide useful
suggestions if supported, a no-results state, a clear-search action, and
preserve the query on the results page.

## 6.6 Wishlist

Allow add/remove, show saved products, link to product pages, and
provide an empty state with a Shop CTA. Decide how saved items behave
for logged-out visitors based on the commerce platform.

## 6.7 Cart

Include product thumbnail, name, selected variant, unit price, quantity
controls, remove action, subtotal, accurate shipping/tax messaging,
checkout CTA, and continue-shopping link.

Cart updates should be immediate and clear. Prevent invalid quantities,
show an empty state, and preserve cart state according to platform
capability.

## 6.8 Checkout

Use the selected commerce/payment provider's supported flow.

Consider customer contact details, shipping address, available delivery
options, order summary, payment method, order confirmation, and clear
error/retry states. Never collect or store raw card details in a custom
application; use a compliant payment gateway or hosted checkout.

## 6.9 Account

Depending on the platform: sign up, login, logout, password reset,
profile, saved addresses, order history, order details, and wishlist. Do
not force account creation before purchase if guest checkout is
supported.

## 6.10 Our Story

Suggested structure: brand introduction, meaning behind name/identity,
brand philosophy, design inspiration, verified craftsmanship/process,
brand imagery, and CTA to collections.

## 6.11 Contact

Include contact form, approved email/phone/WhatsApp details, business
address if applicable, confirmed support hours, and social links.

Form fields: Name, Email, Phone (optional unless needed), Subject,
Message. Include validation, submission feedback, and spam protection.

## 6.12 Policy pages

Create and link the applicable pages: Privacy Policy, Terms &
Conditions, Shipping Policy, Return and Refund Policy, Cancellation
Policy if applicable, and FAQs. Policy text must be supplied or approved
by the business; do not fabricate legal terms.

---

# 7. Reusable component inventory

Build reusable components rather than repeating page-specific markup.

## Global components

- `AnnouncementBar`
- `LoadingScreen` (opening splash, §8)
- `SiteHeader`
- `DesktopNavigation`
- `MobileNavigationDrawer`
- `MegaMenu`
- `SearchOverlay`
- `AccountMenu`
- `WishlistButton`
- `CartButton`
- `CartDrawer`
- `SiteFooter`
- `Breadcrumbs`
- `SectionHeading`
- `PrimaryButton`
- `SecondaryButton`
- `IconButton`
- `ToastNotification`
- `Modal`
- `LoadingState`
- `EmptyState`
- `ErrorState`

Optional: `NewsletterForm` if email marketing is required.

## Homepage components

- `HeroSection` (frameless hero with crossfade slideshow, §5.1)
- `BrandIntroduction` (brand film + centred/left-aligned copy, §5.2)
- `CategoryCard`
- `CategorySection`
- `BrandStorySection`
- `AttributeNavigation`
- `CollectionBanner`
- `FeaturedCollections`
- `PromotionStrip`
- `BenefitItem`
- `BenefitsSection`
- `SocialGallery`
- `FinalCampaignCTA`

## Commerce components

- `ProductCard`
- `ProductGrid`
- `ProductGallery`
- `ProductPrice`
- `ProductVariantSelector`
- `QuantitySelector`
- `AddToCartButton`
- `FilterDrawer`
- `SortSelect`
- `Pagination`
- `WishlistGrid`
- `CartLineItem`
- `OrderSummary`

---

# 8. Interaction and motion

The supplied reference is static, so actual animations cannot be
verified. Recommended behaviour:

Element Behaviour

---

Header Subtle background transition on scroll
Navigation Underline/colour change on hover and focus
Mega-menu Smooth open/close
Category image Small scale-up on hover
Collection banner Subtle image zoom
Buttons Background/border transition
Product gallery Thumbnail selection and swipe
Hero slideshow 1s crossfade every 4.5s + slow scale-settle;
dot buttons; horizontal touch swipe (left=next,
right=previous, >48px dominant-horizontal);
pause on hover/focus/touch; still under
reduced-motion
Brand film Plays in view, pauses out of view; visible
pause/play button; never autoplays under
reduced-motion
Opening splash Ivory panel, logo + hairline gold rule draws over
~2s, then the panel slides up (0.95s curtain);
click/tap skips; scroll locked meanwhile;
reduced-motion gets a 450ms fade instead
Cart Drawer/page update with clear feedback
Wishlist Clear saved/unsaved state
Forms Inline validation and submission status
Scroll reveals Restrained fade + slight rise on section
entrances (whileInView, once)
Smooth scrolling Lenis global (1.15s, exponential ease): wheel
smoothed with natural momentum, touch native, anchors smoothed,
route changes reset instantly; nested scrollers opt out via
data-lenis-prevent; disabled under prefers-reduced-motion

Use short transitions, generally 150--300ms. Respect
`prefers-reduced-motion`. Do not delay navigation or purchasing while
animations run.

---

# 9. Responsive design

The reference shows a desktop-style page only. The following are
implementation requirements, not source-observed mobile layouts.

## Desktop --- 1024px and wider

- Full horizontal navigation.
- Hero fits the viewport: height `calc(100svh − 186px)` (below the
  full sticky header stack), no initial scroll.
- Wide hero imagery inside its bounded box (never full-bleed).
- Multi-column category and collection sections.
- Two-column editorial storytelling.
- Three-column collection banners.
- Up to four-column product grid where space allows.
- Multi-column footer.

## Tablet --- 768px to 1023px

- Compact navigation or mobile-style menu.
- Hero height capped (680px) so tall tablets don't stretch the
  columns into excessive whitespace; content column matches the
  image box height (76%).
- Two-column category and product grids.
- Two-column collection banners.
- Editorial sections side-by-side only when readable.
- Reduced section padding.
- No horizontal overflow.

## Mobile --- below 768px

- Mobile navigation drawer.
- Single-column hero content.
- Two-column product grid where card content remains legible.
- Category cards in two columns or horizontal scroll.
- Editorial sections stacked.
- Collection banners stacked or swipeable.
- Benefits in two-column grid or vertical list.
- Compact social gallery.
- Footer columns may collapse into accordions.
- Comfortable tap targets.
- No hover-only functionality.

## Image handling

- Use responsive image sizes and WebP/AVIF where supported.
- Provide mobile-specific crops for campaign imagery.
- Set dimensions/aspect ratios to prevent layout shift.
- Lazy-load below-the-fold images.
- Prioritise the hero image appropriately; do not lazy-load it if that
  harms initial rendering.

---

# 10. Photography and assets

## Photography direction

- Warm, soft, natural lighting.
- Cream, beige, champagne, and neutral backgrounds.
- Jewellery close-ups.
- Editorial portraits with jewellery clearly visible.
- Satin, silk, stone, soft shadows, and restrained organic elements.
- Accurate product photography.

## Required image inventory

1.  Homepage hero.
2.  Image for each active category.
3.  Brand-story lifestyle image.
4.  Collection campaign images.
5.  Product listing images.
6.  Product detail gallery images.
7.  Social gallery images.
8.  Final promotional campaign image.
9.  Optional footer illustration.

## Product photography rules

- Consistent crop ratios in product grids.
- Consistent product scale.
- Accurate metal colour and gemstone appearance.
- Neutral backgrounds unless a collection uses a campaign treatment.
- Do not use AI-generated imagery as a substitute for accurate product
  photos where the customer expects to receive the depicted item.
- Do not add product details that are not present in the real item.

## Brand assets

- Official transparent SVG/high-resolution PNG logo.
- Dark-background logo version if supplied.
- Favicon derived from an approved logo element.
- Approved social profile artwork.
- Optional line-art jewellery illustration.

---

# 11. Accessibility

- Use semantic HTML landmarks and logical heading order.
- Make every interactive control keyboard accessible.
- Provide visible focus indicators.
- Give icon-only buttons accessible labels.
- Add meaningful alt text to informative images; use empty alt text
  for decorative images.
- Maintain readable colour contrast.
- Do not communicate errors, availability, or selection through colour
  alone.
- Ensure dropdowns, drawers, and modals support keyboard operation.
- Manage modal focus and return focus when closed.
- Respect reduced-motion preferences.
- Associate form labels and error messages correctly.

---

# 12. SEO

Every indexable page should have: - Unique title tag and meta
description. - One clear primary H1. - Logical H2/H3 structure. -
Descriptive, stable URL. - Canonical URL. - Relevant internal links. -
Optimised images and descriptive alt text.

E-commerce SEO: - Use stable product and category URLs. - Write
original, useful product descriptions. - Add product structured data
when supported by accurate data. - Keep price and availability
accurate. - Generate an XML sitemap. - Configure robots rules
carefully. - Avoid indexing duplicate filter/sort URLs unnecessarily. -
Use breadcrumbs where appropriate. - Link related products and
collections logically.

Performance and SEO: - Keep page loading fast and layout stable. - Avoid
large autoplay video unless justified. - Optimise font loading. - Do not
load every product image on the initial page. - Ensure product/category
content is accessible to search engines. - Test Core Web Vitals after
implementation.

---

# 13. Performance and engineering

- Use responsive image delivery.
- Compress images without visible quality loss.
- Lazy-load below-the-fold media.
- Preload only critical assets when justified.
- Avoid unnecessary third-party scripts.
- Use code splitting where appropriate.
- Define image dimensions to prevent layout shift.
- Keep animations restrained and GPU-friendly.
- Handle loading, empty, error, and success states.
- Keep cart and checkout state reliable.
- Never expose payment secrets or private API keys in frontend code.
- Use environment variables for secrets.
- Validate and sanitise user-submitted data server-side.
- Use HTTPS in production.

The final framework, hosting, backend, CMS, and commerce platform must
be selected based on operational requirements. This design specification
does not assume a specific technology stack.

---

# 14. Business rules that must be confirmed

Before implementation or publication, confirm:

- Actual product categories and collections.
- Product prices and sale rules.
- Inventory and stock behaviour.
- Product materials, sizes, dimensions, and specifications.
- Shipping coverage and charges.
- Free-shipping threshold, if any.
- Dispatch and delivery estimates.
- Return and exchange eligibility.
- Refund timelines.
- Warranty/guarantee terms, if any.
- Payment methods and COD availability, if any.
- Customer support details and hours.
- Social media URLs.
- Business address and legal entity details.
- Tax and invoice requirements.
- Guest checkout support.
- Account, wishlist, and newsletter requirements.

Do not publish placeholder promises such as free shipping, lifetime
warranty, or easy returns unless confirmed.

---

# 15. Content rules

- Use concise, confident language.
- Prefer specific product information over vague luxury adjectives.
- Keep homepage paragraphs short.
- Use editorial headlines selectively.
- Avoid repeating the same phrase in multiple sections.
- Keep spelling and capitalisation consistent.
- Do not invent product specifications or brand history.
- Do not publish placeholder text, fake testimonials, unverified
  ratings, certifications, or claims.
- CTA labels should clearly describe the destination or action.

---

# 16. Suggested CSS design tokens

```css
:root {
  /* Brand palette */
  --color-ivory: #f8f5ef;
  --color-beige: #e9dfd0;
  --color-champagne: #d4c1a5;
  --color-satin-gold: #b99a65;
  --color-bronze: #79664e;
  --color-espresso: #302a25;

  /* Semantic colours */
  --color-background: var(--color-ivory);
  --color-surface: var(--color-beige);
  --color-text: var(--color-espresso);
  --color-text-muted: var(--color-bronze);
  --color-border: var(--color-champagne);
  --color-accent: var(--color-satin-gold);
  --color-button-primary: var(--color-espresso);
  --color-button-primary-text: var(--color-ivory);

  /* Typography */
  --font-display: "Cormorant Garamond", serif;
  --font-body: "DM Sans", sans-serif;

  /* Layout and shape */
  --container-width: 1280px;
  --page-gutter: 24px;
  --radius-card: 12px;
  --radius-control: 10px;
  --radius-pill: 999px;

  /* Motion */
  --transition-fast: 150ms ease;
  --transition-standard: 250ms ease;
}
```

Use media queries or fluid values such as `clamp()` for responsive
typography and spacing. As built, these tokens live in the Tailwind v4
`@theme` block in `src/app/globals.css` (utilities such as `bg-ivory`,
`text-espresso`, `font-display`), fonts load via `next/font/google`
(`--font-cormorant-garamond`, `--font-dm-sans` in `src/app/fonts.ts`),
and all navigation destinations/copy live in `src/lib/navigation.ts`.

---

# 17. Quality assurance checklist

## Brand and visual

- [ ] Official bilingual logo used without distortion.
- [ ] Logo legible on header background.
- [ ] Approved palette used consistently.
- [ ] Cormorant Garamond used for display typography.
- [ ] DM Sans used for interface and body typography.
- [ ] Gold is restrained.
- [ ] Spacing is consistent.
- [ ] Product imagery is consistent and accurate.

## Homepage

- [ ] Hero image and CTA work.
- [ ] Brand introduction is present.
- [ ] Category cards lead to correct categories.
- [ ] Brand story link works.
- [ ] Attribute links have real destinations.
- [ ] Collection banners lead to correct collections.
- [ ] Promotional strip contains valid information.
- [ ] Benefit statements are accurate.
- [ ] Social links work.
- [ ] Final CTA works.
- [ ] Footer links work.

## Commerce

- [ ] Product listing and sorting work.
- [ ] Filters work.
- [ ] Product variants work where applicable.
- [ ] Product gallery works on touch devices.
- [ ] Add to cart works.
- [ ] Quantity updates work.
- [ ] Wishlist works.
- [ ] Cart totals are correct.
- [ ] Checkout works.
- [ ] Order confirmation works.
- [ ] Stock and price information are accurate.

## Responsive and accessibility

- [ ] Desktop, tablet, and mobile layouts tested.
- [ ] No horizontal overflow.
- [ ] Navigation works with keyboard and touch.
- [ ] Focus states are visible.
- [ ] Text contrast is sufficient.
- [ ] Forms have labels and useful errors.
- [ ] Reduced-motion preferences are respected.

## SEO and performance

- [ ] Unique metadata exists for key pages.
- [ ] Heading hierarchy is logical.
- [ ] Images have appropriate alt text.
- [ ] Product URLs are stable.
- [ ] Sitemap and robots configuration are correct.
- [ ] Images are optimised.
- [ ] Layout shift is controlled.
- [ ] Core Web Vitals are tested.

---

# 18. Decisions and open items

## Confirmed direction

- Minimal luxury jewellery e-commerce aesthetic.
- Cream, beige, champagne, satin-gold, bronze, and espresso palette.
- Cormorant Garamond for display typography.
- DM Sans for body and interface typography.
- Supplied bilingual gold logo as the brand mark.
- Editorial, photography-led homepage inspired by the supplied
  reference.
- Navigation (as built, superseding the earlier list): Categories,
  Collections, Best Sellers, Our Story, Contact — in a
  separate row under a three-part header (store info / centred logo /
  search + icons).
- Utility actions: Search field, Account, Wishlist, Cart.
- Header colour behaviour: constant frosted transparent ivory
  (80% opacity + backdrop blur) at every scroll position.
- Hero: frameless, viewport-height, two-column with a crossfading
  slideshow of the brand's own `src/assets/hero_images` photography
  (slides 2, 4, 1; 3 watermarked and 5 red-background excluded).
- Opening splash screen (~2s hold, slide-up reveal) and a brand-film
  introduction section (`src/assets/brand-introduction-video.mp4`),
  both reduced-motion aware.
- All primary CTAs are fully rounded pills (espresso/ivory, bronze
  hover); image+content columns share one height by reducing the
  content, never by stretching the media.

## Requires confirmation

1.  Final brand spelling and approved logo export formats.
2.  Exact tagline text and language usage.
3.  Actual product categories and collection names.
4.  Product data and photography.
5.  Shipping, returns, refunds, warranty, and payment policies.
6.  Social media links and customer support details.
7.  Commerce platform and technical stack.
8.  Account, wishlist, and guest-checkout requirements.
9.  Newsletter or WhatsApp support requirements.
10. Final hero, brand-story, collection, and promotional copy.

---

# 19. Final design direction

The finished House of Nooranaa website should feel like a premium
jewellery editorial experience supported by a straightforward e-commerce
journey.

Build the visual identity around warm ivory and beige surfaces, refined
Cormorant Garamond headlines, clear DM Sans interface typography, and
carefully restrained satin-gold detailing. High-quality jewellery
photography should establish the mood, while category navigation,
collection campaigns, product pages, and checkout make shopping
intuitive.

Use the supplied reference for its editorial sequence and visual
rhythm---not as a literal template. The final website must express House
of Nooranaa's own bilingual identity, logo, products, and verified brand
story.

---

# 20. As-built implementation record (design principles in code)

Recorded so future sections follow the same system. Where this section
and earlier sections disagree, this record describes what is built.

## Stack and tokens

- Next.js 16 (App Router, Turbopack) + React 19 + TypeScript +
  Tailwind CSS v4. Tokens from §16 are implemented as the Tailwind
  `@theme` in `src/app/globals.css`; fonts via `next/font/google`
  (`src/app/fonts.ts`); icons via `lucide-react` (1.5 stroke).
- Navigation destinations/copy: `src/lib/navigation.ts` (single source;
  contact phone intentionally unset — see §18). Cart/wishlist state:
  `zustand` persisted store (`src/stores/useShopStore.ts`); accessible
  overlays via Radix Dialog/Accordion; motion via `motion` with
  `prefers-reduced-motion` respected throughout.
- Logo: supplied transparent PNG (`src/assets/logo/`, untouched) with a
  trimmed, sharpened 2472px web derivative at
  `public/images/brand/logo.png`, served at quality 90, never redrawn
  or recoloured.

## Principles established by the built components

1. **Frosted header, then compact.** Announcement (bronze) scrolls
   away; the sticky header wears constant frosted transparent ivory
   (80% + backdrop blur, no colour change on scroll) and smoothly
   shrinks (logo, rows, search) past ~100px over 500ms, restoring the
   expanded state above the threshold.
2. **Frameless hero, boxed media only.** The hero is a plain ivory
   viewport-height section (`calc(100svh − navbar)`); the slideshow
   box is the only bordered/rounded element. No enclosing card, frame
   or burgundy field.
3. **Equal heights by reduction.** In every image+content component
   both columns share one height with aligned edges; achieve it by
   tightening/reducing the content, never by enlarging the image or
   video. Hero: content column = image box (76%). Brand film: copy
   spacing/leading sized to the 16:9 film height (two-column from
   `xl`, where it fits).
4. **One CTA shape.** Fully rounded pill, espresso/ivory, bronze hover
   — hero, brand introduction, cart, empty states and forms alike.
5. **Carousel/photo direction.** Warm-neutral brand photography only;
   red-background and watermarked shots are excluded from rotation
   even when supplied. Slideshow: 1s crossfade per 4.5s, slow
   scale-settle, champagne/ivory pill pagination, swipe + dots +
   hover/focus pause, still frame under reduced motion.
6. **Video direction.** Supplied film only, native aspect, plays in
   view and pauses out of view, muted/loop/playsInline, visible
   pause/play control, no autoplay under reduced motion.
7. **Opening splash.** Ivory panel, logo settles in over a hairline
   frame while a satin-gold rule draws (~2s), then the panel slides
   up (0.95s). Click/tap skips; scroll is locked until it lifts;
   reduced-motion is a short fade. First load only — client-side
   navigation does not replay it.
8. **Copy discipline.** No invented phone numbers, offers, origins,
   dates or material claims anywhere in the shell/hero; placeholders
   are centralised in `src/lib/navigation.ts` marked
   NEEDS CONFIRMATION.
9. **Fluid scrolling.** Lenis drives desktop wheel smoothing globally
   (`src/components/SmoothScroll.tsx`); touch stays native, sticky
   headers/carousels/drawers keep working via native window scroll and
   `data-lenis-prevent` on nested scrollers; reduced-motion gets plain
   native scrolling. No scroll snapping anywhere.

## Component and asset map (as built)

- `src/components/navigation/` — `AnnouncementBar`, `Header`,
  `StoreInformation`, `BrandLogo`, `SearchBar`, `HeaderActions`,
  `PrimaryNavigation`, `MegaMenu`, `MobileMenu`, `MobileSearch`,
  `CartDrawer`
- `src/components/home/` — `HeroSection` (slideshow),
  `ShopByCategory`, `TrustAssurance` (espresso strip),
  `FeaturedEditorialCollections` (three campaign banners),
  `BrandIntroduction` (film + copy), `InstagramShowcase` (actual
  `assets/instagram/` posts, profile CTA only), `CustomerReviews`
  (layered carousel);
- `src/components/our-story/` — `StoryHero`, `OurBeginning`,
  `PeopleBehind`, `StoryShoppingSection`, `StoryFinalCTA` for
  `/our-story`
  `src/components/LoadingScreen.tsx`
- Assets: logo in `src/assets/logo/`; hero photography in
  `src/assets/hero_images/` (rotation uses 2, 4, 1; 3 is watermarked
  and 5 has a red background — both excluded pending clean
  replacements); brand film at
  `src/assets/brand-introduction-video.mp4` (Turbopack `*.mp4` asset
  rule in `next.config.ts`)

## Still open (do not guess)

- Help/policy page contents (FAQs, shipping, returns, privacy, terms,
  cancellation, disclaimer, sizing/care, tracking, payment): routes
  exist as honest placeholders pending business-supplied text — no
  policy details are invented.
- Payment gateway integration and supported methods (none displayed in
  the footer until a gateway is live). The guest checkout journey
  (`/cart`, `/checkout/information|shipping|payment`,
  `/order-confirmation/[orderId]`, `/track-order`) is implemented as a
  frontend demo (development-only or `NEXT_PUBLIC_DEMO_CHECKOUT=true`):
  demo shipping charges, simulated Razorpay (India) / PayPal
  (international) outcomes, and browser-only demo orders with
  token-based guest tracking. Production still requires Supabase Edge
  Functions for authoritative pricing, order creation, payment
  initiation/verification/webhooks and protected order lookup, plus
  confirmed shipping rules — the payment page shows an honest
  "not available yet" state until then and never fakes success.
- Contact form delivery: the form posts to the Supabase Edge Function
  `contact-enquiry` (`supabase/functions/contact-enquiry/`), which
  validates server-side but returns 501 until an email provider is
  confirmed and configured — the form shows an honest error (with
  direct email/phone fallback) and never fakes success. Deploy the
  function and set `NEXT_PUBLIC_SUPABASE_URL` /
  `NEXT_PUBLIC_SUPABASE_ANON_KEY` (see `.env.example`) to go live.
- Supabase Auth configuration: `/login`, `/signup`,
  `/forgot-password`, `/auth/reset-password` and `/account` are
  implemented against the single browser client in
  `src/lib/supabase/client.ts` (email/password only; no Google/social
  provider is configured, so none is shown). Until the env vars above
  are set in a real Supabase project — with email confirmation
  templates and this site's `/auth/reset-password` + `/login` redirect
  URLs allowlisted in the dashboard — the forms validate locally and
  then honestly report that accounts are not available yet. Full name
  is stored in Supabase Auth user metadata (`full_name`) at signup; no
  separate profile table is written by the frontend. When Supabase is
  not configured, a clearly-labelled frontend demo auth mode
  (`src/lib/demoAuth.ts`, browser-local hashed demo accounts, enabled
  in development / when unconfigured / via `NEXT_PUBLIC_DEMO_AUTH`)
  powers login, signup, password reset and the account dashboard for
  local testing — demo sessions never sync or imply real accounts.
  The account dashboard (`/account` overview/orders/addresses/wishlist/profile/
  settings, initials-based identity, no profile photos) is implemented
  against that Auth session; saved addresses and order history still
  rely on browser-persisted demo stores until `addresses`/`orders`
  tables with RLS policies exist — profile name/phone and password
  changes go through Supabase Auth (`updateUser`) once configured.
- Catalogue confirmation for Categories/Collections/Zodiac/Best
  Sellers destinations (routes exist with honest empty states).
- Verified prices, materials, inventory, creation dates and confirmed
  product names for the 18 launch entries in `src/data/products.ts`
  (7 festive/bridal necklace sets, 6 standalone earring pairs split
  from the sets — Products 2–4 from their dedicated earrings
  photographs, Product 1/5/6/7 from worn/flat set views, with the
  shared Product 5/6 design listed once — all under Jhumkis & Jhumkas;
  Ear Cuffs & Bugadi and Studs have no supplied designs yet — and
  5 Marathi Naths; `priceINR` values are MOCK
  placeholders for design/testing, to be replaced with verified
  business pricing before launch).
- Clean replacements if `hero_images/3.jpg` is to be used
  (remove watermark at source) and any future red-background shots.
- Video captions/transcript for the brand film if it carries audio
  content beyond ambience.
- Official transparent SVG logo export (current PNG derivative is
  web-optimised from the supplied artwork).
