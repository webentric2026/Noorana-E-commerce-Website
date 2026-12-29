# NOORANAA --- PROJECT KNOWLEDGE BASE

**Read this file before making any code changes.** This is the main
project context for OpenCode and other coding agents.

-   **Brand:** House of Nooranaa
-   **Business/legal name:** HN Luxury Designs
-   **Website:** https://www.nooranaa.com
-   **Client:** Varsha, Founder of HN Luxury Designs
-   **Development partner:** Webentric
-   **Project owner/developer:** Vipin Nawal
-   **Project fee:** ₹34,000
-   **Architecture:** Frontend + Supabase managed services + Supabase
    Edge Functions
-   **Backend constraint:** Do not create a separately hosted,
    always-running custom backend server.

------------------------------------------------------------------------

## 1. Instructions for OpenCode

1.  Read this file before planning or editing code.
2.  Inspect the existing repository before choosing a framework,
    changing dependencies, or creating a new structure.
3.  Preserve working code and established project conventions.
4.  Implement only agreed functionality. Do not invent features,
    business rules, product data, prices, policies, or credentials.
5.  If an important detail is missing, mark it as `NEEDS CONFIRMATION`
    and ask the project owner. Do not guess.
6.  Do not add unsolicited tips, FAQs, promotional panels, decorative
    sections, excessive animations, or generic e-commerce content.
7.  Never expose Supabase service-role keys, payment secrets, email
    secrets, or customer data in frontend code.
8.  Use Supabase Edge Functions for trusted server-side operations.
9.  After each task, report files changed, functionality implemented,
    tests run, environment variables/secrets required (names only), and
    unresolved issues.
10. If a newer explicit instruction from the project owner changes a
    durable project decision, follow the newer instruction and update
    this file.

This document is a project brief, not a replacement for the signed
quotation. If a technical instruction appears to change commercial
scope, flag it rather than silently interpreting the contract.

------------------------------------------------------------------------

## 2. What the project is

House of Nooranaa needs a custom, premium international jewellery
e-commerce website for domestic and international sales. It is not
intended to be a Shopify store or a generic marketplace template.

The site should allow customers to discover jewellery, view
destination-specific prices, add products to a cart, check out as a
guest or account holder, pay through the appropriate gateway, and
receive order updates. The business needs an administration dashboard to
manage the catalogue, stock, regional prices, orders, coupons, and
reviews.

### Main business objectives

-   Present House of Nooranaa as a premium jewellery brand.
-   Provide a refined and uncluttered shopping experience.
-   Support India and selected international markets.
-   Display the correct regional price and currency.
-   Keep prices consistent between product pages, cart, and checkout.
-   Support centralised stock management.
-   Provide secure domestic and international payments.
-   Give the client practical control over products and orders.
-   Avoid maintaining a separate custom backend server.

### Project is not

-   Not Shopify or another hosted e-commerce platform.
-   Not an AI chatbot. The quoted chatbot is rule-based.
-   Not a multi-vendor marketplace.
-   Not a custom Django/FastAPI/Express/NestJS server deployment.
-   Not an automated courier integration unless separately approved.
-   Not a source of invented jewellery specifications, product claims,
    reviews, prices, or legal policies.

------------------------------------------------------------------------

## 3. Commercial and source-of-truth context

The revised quotation is dated **22 December 2026**. The advance payment
receipt is dated **26 December 2026**.

### Confirmed commercial details

  -----------------------------------------------------------------------
  Item                                                             Detail
  ------------------------------ ----------------------------------------
  Total project fee                                               ₹34,000

  Advance received                                          ₹10,200 (30%)

  Second milestone                                          ₹10,200 (30%)

  Final milestone                                           ₹13,600 (40%)

  Design revisions                                Two consolidated rounds

  Post-launch support                       30 days complimentary support

  Estimated delivery              21--25 days from official commencement,
                                 subject to client inputs and third-party
                                                             dependencies
  -----------------------------------------------------------------------

The quotation describes the second payment as due upon approval of
frontend design and the final payment after successful website launch.
Full source-code and administrative handover occurs after full payment.

The 30-day support covers bugs in delivered functionality, assistance
with website operation, minor corrections to existing features, initial
deployment-related issues, and issues with the delivered chatbot.

Third-party costs are separate from the development fee. These can
include hosting renewals/upgrades, domain renewal, SSL if separately
applicable, business email, payment gateway fees, and paid third-party
services.

### Technical architecture update

The quotation has a cost line called "Backend & Database Management".
The project owner has clarified that the implementation must use
**Supabase Edge Functions and no separate custom backend server**.

This means:

-   Supabase Auth for authentication.
-   Supabase Postgres for application data.
-   Supabase Storage for product images and approved files.
-   Supabase RLS for database access control.
-   Supabase Edge Functions for trusted server-side workflows.
-   Static/client frontend hosting.

Edge Functions are server-side code, so this is not "no server-side
logic". It means there is no separately maintained, always-running
custom backend application.

### Hosting detail to verify

The quotation names the existing **Hostinger hosting environment**.
Confirm the exact Hostinger plan and static deployment process.
Hostinger hosting and Supabase services can coexist, but do not assume
every Hostinger plan supports the same build/deployment workflow.

------------------------------------------------------------------------

## 4. Brand and visual identity

### Positioning

The visual identity should feel premium, elegant, calm, refined, and
trustworthy. Jewellery photography should be the main visual focus.
Avoid the appearance of a mass-market marketplace.

### Brand assets

-   Use the client-provided bilingual logo.
-   Do not recreate, translate, distort, or replace the logo without
    approval.
-   Preserve logo proportions and clear space.
-   Use actual client product photography when available.
-   Do not present stock images as actual products.
-   Do not invent material, gemstone, purity, origin, certification, or
    craftsmanship claims.

### Colour direction

Approved direction: **minimal cream, beige, and satin-gold**.

Suggested starting tokens (exact values are not confirmed brand
standards; inspect supplied references/assets before finalising):

``` css
:root {
  --color-cream: #F7F3EB;
  --color-warm-white: #FCFAF6;
  --color-beige: #E8DECF;
  --color-satin-gold: #B69A62;
  --color-gold-deep: #8F7546;
  --color-charcoal: #292720;
  --color-muted: #746E63;
  --color-border: #DDD4C6;
}
```

### UI rules

-   Use generous whitespace and strong hierarchy.
-   Use gold as an accent, not as a dominant background everywhere.
-   Keep typography readable and contrast accessible.
-   Prefer subtle borders and separators over heavy shadows.
-   Avoid neon colours, excessive gradients, glassmorphism, over-rounded
    cards, and unnecessary animation.
-   Use consistent spacing, typography, buttons, form controls, and
    image ratios.
-   Keep product cards clean: product image, name, relevant regional
    price, and necessary availability/variant details.
-   Keep the country/currency selector in the header and visible before
    scrolling.
-   Design mobile layouts deliberately.
-   Do not add unsolicited "key takeaways", tips, FAQs, marketing
    callouts, or repeated summaries.

### Typography

Inspect supplied brand references and logo first. Use a refined heading
typeface and highly readable body typeface. Limit font families and
weights. Confirm font licensing and performance.

------------------------------------------------------------------------

## 5. Technical architecture

``` text
Customer browser
  |
  |-- Frontend application (static/client-hosted)
  |     |-- Home, shop, product, search
  |     |-- Country/currency selection
  |     |-- Wishlist, cart, checkout
  |     |-- Account pages
  |     |-- Protected admin interface
  |
  |-- Supabase client SDK
        |-- Supabase Auth
        |-- Supabase Postgres + RLS
        |-- Supabase Storage
        |
        |-- Supabase Edge Functions
              |-- Checkout and order creation
              |-- Payment initiation and verification
              |-- Payment webhooks
              |-- Email notifications
              |-- Protected admin operations
              |
              |-- Razorpay (India)
              |-- PayPal Business (eligible international orders)
              |-- Email provider (to be confirmed)
```

### Frontend responsibilities

-   Render pages and components.
-   Display public/published catalogue data.
-   Handle user interactions and temporary cart state.
-   Call Supabase for permitted reads and authenticated operations.
-   Call Edge Functions for privileged workflows.
-   Show loading, empty, error, and success states.
-   Maintain responsive and accessible layouts.

Do not choose or replace the frontend framework until the repository has
been inspected. If the repository is empty, propose a minimal stack
before scaffolding.

### Supabase responsibilities

**Auth** - Customer registration and sign-in. - Session management and
password reset. - Email confirmation if configured. - Admin
authentication with protected role assignment. - Guest checkout must
remain possible without mandatory registration.

**Postgres** - Products, categories, regional prices, inventory,
profiles, orders, order items, coupons, reviews, and related records. -
Use foreign keys, constraints, indexes, and suitable data types. -
Enable RLS on every table exposed through the client SDK.

**Storage** - Product images and approved brand assets. - Public buckets
only for intentionally public assets. - Restrict uploads and
modifications to authorised admins. - Do not put private customer files
in public buckets.

**Edge Functions** - Trusted server-side business operations and
provider integrations. - Secrets stored as Supabase function secrets. -
Validate identity, role, payload, and business rules. - Never trust
prices, shipping totals, discounts, stock, or payment status sent by the
browser.

------------------------------------------------------------------------

## 6. International shopping and destination pricing

International shopping is a core requirement.

### Supported destinations named in the quotation

-   India
-   United Arab Emirates (UAE)
-   United Kingdom (UK)
-   Spain
-   Europe
-   Canada

"Europe" is a region, not one country. Confirm the exact countries
included and how each maps to currency, shipping, tax/duty disclosure,
and regional price.

The design should allow additional destinations to be configured later.

### Country selector

The header must contain a prominent country/currency selector visible
before scrolling.

Expected behaviour:

1.  Suggest a country using visitor IP location where a suitable service
    is available.
2.  Do not force the suggested country as the final selection.
3.  Allow manual selection of supported destinations.
4.  Persist the visitor's choice for an appropriate period.
5.  Clearly show the active destination and currency.
6.  Update regional prices when the selection changes.
7.  Handle unsupported destinations clearly.

IP geolocation is approximate. It is not proof of delivery destination.
The delivery address at checkout is authoritative.

### Destination-based pricing

The quotation requires individually configurable regional prices. Do not
replace this with simple currency conversion.

-   A product has a configured price for each supported market.
-   Changing the selected market updates prices across product pages,
    cart, and checkout.
-   Indian pricing is hidden when an international country is selected.
-   Checkout revalidates price based on delivery country.
-   Orders store a snapshot of market, currency, product prices,
    shipping, discount, tax treatment, and total.
-   Missing regional price must not silently fall back to an incorrect
    price.

### Trusted calculation

The Edge Function must load authoritative prices and calculate totals.
Example:

``` text
items_subtotal = sum(server_verified_unit_price * quantity)
shipping_total = server_resolved_shipping_charge
discount_total = server_validated_discount
tax_total = according_to_confirmed_tax_rules
grand_total = items_subtotal + shipping_total + tax_total - discount_total
```

Do not assume tax or shipping formulas. Confirm them with the client.

Use integer minor currency units (such as paise/cents) or a consistent
decimal strategy. Never use binary floating-point for financial totals.

If checkout delivery country differs from the browsing selection,
recalculate and show the revised total/currency before payment.

------------------------------------------------------------------------

## 7. Product catalogue and inventory

The quotation includes:

-   Product categories and product details.
-   Product images, descriptions, pricing, and availability.
-   Centralised inventory shared across supported markets.
-   Stock management through admin dashboard.
-   Product search.
-   Customer wishlist.

### Product detail page

Show available supplied information: - Product gallery. - Product
name. - Destination-specific price and currency. - Description. -
Options/variants if applicable. - Availability. - Add to cart. -
Wishlist. - Relevant delivery information.

Do not invent attributes such as metal purity, gemstone, size, weight,
plating, or certification. Use only client-supplied product information.

### Inventory rules

-   Inventory is centralised across markets unless the client specifies
    regional warehouses.
-   Admin can update stock.
-   Checkout rechecks stock.
-   Use an atomic/transaction-safe workflow to prevent overselling.
-   Define when stock is reserved and released after failed, cancelled,
    or expired payment.

Stock reservation policy needs technical confirmation.

### Search and wishlist

-   Search published products.
-   Wishlist is required.
-   Decide whether guest wishlist is local-only and whether it
    merges/syncs after sign-in.
-   Browsing should not require login.

------------------------------------------------------------------------

## 8. Cart and checkout

### Cart

Support add, quantity update, remove, product/variant display, regional
price, subtotal, continue shopping, and checkout.

The browser cart is not authoritative. At checkout, reload
product/variant data and validate price, stock, destination, and
quantities.

### Guest checkout

Guest checkout without mandatory registration is explicitly required.

Collect only information needed for fulfilment, such as name, email,
contact number if required, delivery address, country, and postal code.

### Checkout summary

Before payment, display: - Products and quantities. - Unit and line
prices. - Selected delivery destination. - Currency. - Shipping
charge. - Discount, if any. - Tax/duty treatment as approved. - Final
payable amount. - Relevant policy disclosures.

### Order creation flow

1.  Receive cart identifiers/quantities and checkout details.
2.  Validate session or guest-checkout request.
3.  Load products and variants from Postgres.
4.  Confirm products are published and available.
5.  Resolve destination-specific prices.
6.  Validate coupon.
7.  Resolve shipping rules.
8.  Calculate total using trusted data.
9.  Create pending order and order-item snapshots.
10. Initiate the correct payment provider.
11. Return safe checkout details to frontend.

Never trust browser-supplied `total`, `unit_price`, `discount_amount`,
or `payment_status`.

------------------------------------------------------------------------

## 9. Payment gateways

The quotation specifies:

-   **Razorpay** for domestic Indian transactions.
-   **PayPal Business** for eligible international transactions.

The client creates and maintains both accounts under HN Luxury Designs
and supplies only the required integration credentials.

### Provider selection

Select the provider based on delivery destination and supported
provider/currency rules. Confirm eligibility using the client's actual
provider accounts. Do not assume all countries or currencies are
enabled.

### Razorpay flow

1.  Customer selects India.
2.  Checkout calculates Indian regional price and shipping.
3.  Edge Function creates the Razorpay order/payment request with
    server-side credentials.
4.  Frontend opens the approved Razorpay checkout.
5.  Result is sent for trusted verification.
6.  Webhook signature is verified.
7.  Payment/order state is updated only after trusted verification.

### PayPal flow

1.  Customer selects an eligible international destination.
2.  Checkout calculates regional price and currency.
3.  Edge Function creates the PayPal order/payment session.
4.  Customer approves payment.
5.  Server-side capture/verification is performed as required.
6.  Webhook authenticity is verified.
7.  Order state is updated only after confirmation.

### Payment security

-   Never put secret keys in frontend code.
-   Never treat a success redirect as proof of payment.
-   Verify webhook signatures/authenticity.
-   Make webhook handling idempotent.
-   Handle duplicate, delayed, failed, cancelled, and out-of-order
    events.
-   Store provider transaction/order references.
-   Keep an order event history.
-   Never store card numbers or CVV.
-   Only trusted server-side workflows can mark an order paid.

Possible payment states: `pending`, `processing`, `paid`, `failed`,
`cancelled`, `partially_refunded`, `refunded`. Define valid transitions
based on provider events and business rules.

------------------------------------------------------------------------

## 10. Shipping, duties, taxes, returns, refunds

### Shipping

The quotation requires separate domestic and international shipping
rules, configurable charges, and free-shipping conditions.

The owner has described shipping as a **manual arrangement** in project
discussions. Therefore, do not build automated carrier rate shopping,
label generation, courier API integration, or customs-document
automation unless separately approved.

Client must confirm: - Countries served. - Shipping charges by
destination/region. - Free-shipping threshold, if any. - Delivery
estimates. - How manual charges are calculated/entered. - What happens
when a destination is not serviceable.

### Duties and taxes

The quotation mentions **DDU (Delivered Duty Unpaid)** disclosure. Do
not silently change this to DDP or claim duties are included. Obtain
approved wording and confirm tax treatment by market.

### Returns and refunds

The quotation requires international returns/refund policy display,
including an agreed transit-damage verification process.

Do not invent the return window, eligibility, refund timing, return
shipping responsibility, damage evidence requirements, or customs
responsibility. Use client-approved policy content and keep checkout
disclosures consistent with it.

------------------------------------------------------------------------

## 11. Accounts and notifications

Customer accounts may support: - Registration. - Login/logout. -
Password reset. - Profile. - Order history. - Order details/status.

Guest checkout remains available.

Customers may access only their own private profile and orders.

The quotation requires order confirmation and status notifications. Use
an email provider via Edge Function; provider is not yet confirmed. Send
confirmation only after a trusted order/payment event. Do not send
payment confirmation merely because the browser displays a success page.

------------------------------------------------------------------------

## 12. Administration dashboard

The quotation includes a centralised admin dashboard with the following
areas.

### Products and categories

-   Create/edit/publish/unpublish products.
-   Manage categories.
-   Manage product images and descriptions.
-   Manage availability and variants where applicable.

### Inventory

-   View and update stock.
-   See availability.
-   Keep stock centralised across markets.

### Regional pricing

-   Configure prices by supported market.
-   Associate every price with a currency.
-   Prevent missing prices from silently using another market's price.

### Orders and customer information

-   View domestic and international orders.
-   View customer/delivery details needed for fulfilment.
-   View payment status.
-   Update allowed fulfilment statuses.
-   Preserve important status history.

### Coupons

-   Manage promotional codes.
-   Define validity, eligibility, usage limits, and discount
    calculation.
-   Validate coupon rules on the trusted side.
-   Do not assume discount types before confirmation.

### Basic sales overview

-   Order count.
-   Sales totals with currency clearly separated.
-   Order status summary.
-   Basic date filtering if practical.

Do not add unlike currencies into a misleading single total without a
documented conversion method.

### Review moderation

-   View reviews.
-   Approve/reject or hide reviews.
-   Do not fabricate reviews or ratings.
-   Confirm whether review submission and verification are in scope.

### Admin security

-   Explicitly authorise admin users.
-   Never rely on a user-editable `is_admin` profile field.
-   Use trusted role claims or a protected role table.
-   Enforce permissions in both RLS and Edge Functions.
-   Log important admin changes.

------------------------------------------------------------------------

## 13. Rule-based chatbot

The quotation specifies a **rule-based chatbot, not an AI chatbot**.

Required: - Floating chatbot interface across website pages. - Custom
welcome messages. - Predefined conversation flows. - FAQs covering
orders, payments, shipping, delivery, returns, and refunds. -
Quick-reply buttons.

Implementation: - Use predefined content and decision paths. - Use
client-approved policy answers. - Provide a route to the approved
support/contact channel if the bot cannot answer. - Do not claim to have
checked an order unless secure order lookup is implemented and
approved. - Do not call it AI-powered. - Confirm escalation channel and
support details.

------------------------------------------------------------------------

## 14. Suggested database model

This is a proposed starting point. Inspect existing schema first and do
not blindly create duplicate tables.

  -----------------------------------------------------------------------
  Table                               Purpose / possible fields
  ----------------------------------- -----------------------------------
  `profiles`                          `id` references `auth.users.id`,
                                      name, phone, timestamps

  `admin_roles`                       user ID, role, created timestamp;
                                      trusted role assignment only

  `countries`                         ISO code, name, region, currency,
                                      supported/active flags

  `categories`                        name, slug, description, sort
                                      order, active

  `products`                          category, name, slug, description,
                                      status, SKU if applicable

  `product_images`                    product, storage path, alt text,
                                      sort order

  `product_variants`                  product, SKU, option data, stock,
                                      active

  `regional_prices`                   product/variant, country/market,
                                      currency, amount in minor units

  `inventory_events`                  variant, quantity change, reason,
                                      order, actor, timestamp

  `orders`                            order number, nullable user ID for
                                      guest, guest details, destination,
                                      currency, totals, address snapshot,
                                      payment and fulfilment states

  `order_items`                       order, product/variant references,
                                      name/SKU/price snapshots, quantity,
                                      line total

  `order_events`                      order, event type, provider event
                                      reference, safe metadata, timestamp

  `coupons`                           code, type, value, start/expiry,
                                      limits, active state

  `wishlists` / `wishlist_items`      user-linked saved products

  `reviews`                           product, customer reference,
                                      rating, text, moderation state

  `shipping_rules`                    destination/region, charge,
                                      currency, free-shipping threshold,
                                      priority, active
  -----------------------------------------------------------------------

### Data integrity rules

-   Historical order item snapshots must not change when products are
    renamed or repriced.
-   Use integer minor currency units or a consistent decimal strategy
    for money.
-   Store currency explicitly on prices and orders.
-   Store order-time address and total snapshots.
-   Add unique constraints for product/market regional price
    combinations.
-   Use foreign keys and indexes.
-   Define stock reservation and release behaviour.
-   Do not retain unnecessary personal data.

------------------------------------------------------------------------

## 15. RLS and access control

RLS is mandatory for all tables exposed to the Supabase client.

  ---------------------------------------------------------------------------
  Data                  Anonymous         Customer          Admin
  --------------------- ----------------- ----------------- -----------------
  Published             Read              Read              Read/write
  products/categories                                       

  Draft products        No access         No access         Read/write

  Public product images Read              Read              Manage

  Own profile           No access         Read/update own   Controlled access

  Other profiles        No access         No access         Only if needed

  Own orders            No access unless  Read own          Read/manage
                        secure guest                        
                        lookup is                           
                        designed                            

  Other orders          No access         No access         Read/manage

  Payment status        No direct write   No direct write   Protected
                                                            workflow

  Regional prices       Read active       Same              Manage
                        applicable prices                   

  Admin roles           No access         No                Trusted role
                                          self-assignment   management

  Order events          No direct write   No direct write   Trusted
                                                            functions/admin
                                                            read
  ---------------------------------------------------------------------------

Rules: - Enable RLS on every exposed table. - Use `auth.uid()` for
ownership. - Do not rely on frontend route guards alone. - Do not allow
customers to assign themselves admin roles. - Avoid broad permissive
policies on private tables. - Keep service-role key only in Edge
Function secrets. - Test anonymous, customer, and admin sessions.

Guest order lookup must not expose orders using guessable sequential
IDs. If implemented, use a secure unguessable token or verified email
flow and return only necessary data.

------------------------------------------------------------------------

## 16. Edge Function responsibilities

Potential function names; follow repository naming conventions if
already established.

### `create-checkout`

-   Validate request and identity/guest flow.
-   Load authoritative product and regional price data.
-   Check stock.
-   Validate coupon.
-   Resolve shipping.
-   Calculate total.
-   Create pending order and item snapshots.
-   Create payment session/order.
-   Return safe checkout data.

### `razorpay-webhook`

-   Verify webhook signature.
-   Identify related order.
-   Process idempotently.
-   Update payment/order state.
-   Record event.

### `paypal-webhook`

-   Verify PayPal webhook authenticity.
-   Process idempotently.
-   Update payment/order state.
-   Record event.

### `verify-payment`

-   Perform trusted provider verification/capture as required.
-   Return safe order/payment state.

### `send-order-notification`

-   Send email after trusted business event.
-   Use server-side provider secret.
-   Avoid unnecessary personal data in logs.

### `admin-update-order`

-   Verify admin role.
-   Validate permitted state transition.
-   Update fulfilment state.
-   Record event.

Do not create stubs for every function without a defined workflow and
provider configuration.

### Function standards

-   Validate HTTP method, payload, authentication, and authorisation.
-   Recalculate prices and stock on the trusted side.
-   Verify webhooks.
-   Make payment event handling idempotent.
-   Return predictable JSON and HTTP status codes.
-   Never return secrets or internal stack traces.
-   Keep logs free of credentials, tokens, card data, and unnecessary
    personal information.
-   Configure CORS for required origins; CORS is not authentication.
-   Use transactions/atomic operations where multiple writes must remain
    consistent.

------------------------------------------------------------------------

## 17. Order lifecycle

``` text
Cart
  -> Checkout submitted
  -> Server validates product, price, stock, destination and shipping
  -> Pending order created
  -> Razorpay or PayPal payment session created
  -> Customer completes / cancels / fails payment
  -> Provider webhook or trusted verification
       -> verified success: paid
       -> failure: failed
       -> cancellation: cancelled
  -> Confirmation notification after verified success
  -> Admin fulfils order
  -> processing -> shipped -> completed
```

The exact fulfilment statuses must match the business process.

Important: - A success URL is not proof of payment. - Browser code
cannot set an order to paid. - Duplicate webhooks must not duplicate
stock deductions, orders, or emails. - Failed/expired payment handling
must define stock release. - Refunds must use verified provider/business
operations.

------------------------------------------------------------------------

## 18. Suggested routes

Adapt to the existing router and conventions. Do not create empty
placeholder pages for every route.

  Route                        Purpose
  ---------------------------- -------------------------------------
  `/`                          Homepage
  `/shop`                      All products
  `/collections/:slug`         Category/collection
  `/products/:slug`            Product detail
  `/search`                    Search results
  `/wishlist`                  Wishlist
  `/cart`                      Cart
  `/checkout`                  Checkout
  `/order/success`             Order result; fetch verified status
  `/order/failed`              Failed/cancelled result
  `/account/login`             Login
  `/account/register`          Registration
  `/account/forgot-password`   Password reset
  `/account`                   Account overview
  `/account/orders`            Order history
  `/account/orders/:id`        Order detail
  `/shipping`                  Shipping information
  `/returns-refunds`           Returns/refunds
  `/privacy-policy`            Privacy
  `/terms`                     Terms
  `/contact`                   Contact
  `/admin`                     Protected dashboard

------------------------------------------------------------------------

## 19. SEO, performance, accessibility

### SEO

-   Meaningful titles and meta descriptions.
-   Clean product slugs and stable URLs.
-   Canonical URLs.
-   Sitemap and robots rules.
-   Accurate product structured data where eligible.
-   Descriptive product image alt text.
-   Avoid duplicate indexable product URLs for each market/currency
    selection.
-   Decide international SEO approach before adding hreflang/canonical
    rules.
-   Ensure essential product content is crawlable.

### Performance

-   Optimise product images and use modern formats where supported.
-   Use responsive image sizes.
-   Lazy-load below-the-fold imagery.
-   Avoid unnecessary libraries.
-   Keep fonts and animation restrained.
-   Prevent layout shifts.
-   Cache public catalogue reads appropriately, but revalidate price and
    stock before purchase.

### Accessibility

-   Semantic HTML.
-   Keyboard-accessible menus, dialogs, selectors, and chatbot.
-   Visible focus states.
-   Form labels and useful errors.
-   Adequate contrast.
-   Meaningful alt text.
-   Do not communicate status through colour alone.

------------------------------------------------------------------------

## 20. Testing checklist

### Storefront

-   Homepage, navigation, category, product detail, search, country
    selector, wishlist.
-   Product images and responsive layout.
-   Desktop, tablet, and mobile.

### Regional pricing

-   India and each configured international market.
-   Switching market while browsing.
-   Cart after market change.
-   Checkout delivery country differs from browsing selection.
-   Missing regional price.
-   Price changes after item added to cart.

### Inventory

-   Available and zero stock.
-   Quantity above stock.
-   Concurrent purchase of final unit.
-   Payment failure/cancellation after reservation.
-   Duplicate checkout requests.

### Accounts/security

-   Registration, login, logout, password reset.
-   Guest checkout.
-   Customer cannot read another customer's orders.
-   Customer cannot access admin functions.
-   Customer cannot modify price, payment, role, or protected order
    fields.
-   RLS tested directly.

### Payments

-   Razorpay success/failure/cancel.
-   PayPal success/failure/cancel.
-   Invalid webhook.
-   Duplicate and delayed webhook.
-   Redirect without webhook.
-   Currency and amount reconciliation.
-   Refund handling if in scope.

### Admin

-   Product/category CRUD.
-   Image upload.
-   Stock and regional price changes.
-   Order and status management.
-   Coupons.
-   Review moderation.
-   Admin access restrictions.

### Launch

-   Production secrets and environment.
-   Auth redirect URLs.
-   Webhook URLs.
-   Domain and SSL.
-   Email sender configuration.
-   Live payment credentials.
-   Sitemap, robots, canonical.
-   Production smoke tests.

------------------------------------------------------------------------

## 21. Development workflow

The quotation estimates **21--25 days** from official commencement,
dependent on timely client inputs and third-party services.

### Phase 1 --- Discovery

-   Inspect repository and assets.
-   Confirm sitemap and acceptance criteria.
-   Confirm countries, currencies, and regional pricing.
-   Collect catalogue, images, product attributes, and policy copy.
-   Confirm payment, shipping, and tax decisions.

**Exit:** Requirements and page list agreed.

### Phase 2 --- UI/UX

-   Define colour, typography, spacing, and components.
-   Design homepage, collection, product, cart, and checkout.
-   Design responsive behaviour.
-   Consolidate feedback within two included design revision rounds.

**Exit:** Design direction approved.

### Phase 3 --- Frontend

-   Build reusable layout/components.
-   Build storefront pages.
-   Implement country/currency UI.
-   Implement cart, wishlist, forms.
-   Build account/admin UI according to confirmed scope.

**Exit:** Frontend demonstrated for approval; second 30% milestone
applies.

### Phase 4 --- Supabase and integrations

-   Schema and migrations.
-   Auth, RLS, Storage.
-   Edge Functions.
-   Razorpay and PayPal.
-   Regional pricing, stock, orders, notifications.
-   Admin and rule-based chatbot.

**Exit:** End-to-end test workflows pass.

### Phase 5 --- QA and launch

-   Functional, responsive, and security testing.
-   Production configuration.
-   Payment/webhook verification.
-   Deployment and smoke tests.
-   Client launch approval.

**Exit:** Successful production launch; final 40% milestone applies.

### Handover

After full payment, transfer source code and project-specific
deliverables, database structure and relevant exports/backups available,
agreed administrative access, and operating guidance. Provide the quoted
30-day post-launch support.

------------------------------------------------------------------------

## 22. Open decisions --- do not guess

  -----------------------------------------------------------------------
  Topic                   Required information    Status
  ----------------------- ----------------------- -----------------------
  Product catalogue       Names, descriptions,    NEEDS CLIENT INPUT
                          SKUs, images, variants, 
                          stock                   

  Regional prices         Price and currency for  NEEDS CLIENT INPUT
                          every product/market    

  Country coverage        Exact countries and     NEEDS CONFIRMATION
                          meaning of "Europe"     

  Currency                Currency per market and NEEDS CONFIRMATION
                          provider support        

  IP location             Geolocation provider    NEEDS CONFIRMATION
                          and privacy approach    

  Shipping                Charges, free-shipping  NEEDS CLIENT INPUT
                          rules, delivery         
                          estimates               

  Manual shipping         How charges are         NEEDS CONFIRMATION
                          calculated/entered and  
                          displayed               

  DDU                     Approved duties/taxes   NEEDS CLIENT INPUT
                          disclosure              

  Tax                     Tax treatment by market NEEDS CLIENT INPUT

  Returns/refunds         Approved policy and     NEEDS CLIENT INPUT
                          transit-damage process  

  Razorpay                Client account,         NEEDS CLIENT INPUT
                          credentials, supported  
                          methods/currencies      

  PayPal                  Client Business         NEEDS CLIENT INPUT
                          account, eligibility,   
                          currencies, webhook     
                          access                  

  Email                   Sender domain/address   NEEDS CONFIRMATION
                          and provider            

  Hosting                 Exact Hostinger plan    NEEDS CONFIRMATION
                          and static deployment   
                          method                  

  Supabase                Project owner, region,  NEEDS CONFIRMATION
                          billing, access         

  Admin users             Users and permission    NEEDS CLIENT INPUT
                          levels                  

  Coupons                 Discount types,         NEEDS CONFIRMATION
                          eligibility, limits     

  Reviews                 Submission and          NEEDS CONFIRMATION
                          verification rules      

  Chatbot                 Escalation/contact      NEEDS CLIENT INPUT
                          channel and approved    
                          FAQ content             

  Languages               Is the storefront       NEEDS CONFIRMATION
                          bilingual, or only the  
                          logo?                   
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 23. Scope boundaries

The quotation includes two consolidated design revision rounds. These
cover reasonable changes to layouts, visual styling, typography,
colours, and existing design elements within the approved scope.

Do not assume the following are included without approval: - Additional
pages beyond the agreed sitemap. - Additional payment providers. -
Automated carrier APIs, labels, or customs documents. - Additional
languages or complex translation workflows. - New markets/currencies
beyond agreed configuration. - AI chatbot. - ERP/accounting
integration. - Advanced analytics or extra dashboards. - Ongoing
maintenance beyond the included 30-day support.

For a scope change, document the request, architecture impact, cost,
timeline impact, and written approval before implementation.

------------------------------------------------------------------------

## 24. Repository and code-generation rules

### Before editing

-   Read this file.
-   Inspect repository tree, package manifests, lockfiles, routing,
    styles, Supabase setup, and existing components.
-   Search for existing functionality before creating another version.
-   Do not overwrite working code/config without explaining why.

### Code quality

-   Follow existing conventions.
-   Prefer focused reusable components.
-   Separate business logic from presentation.
-   Use TypeScript if already present; do not convert the project
    without approval.
-   Avoid unnecessary dependencies.
-   Centralise regional price and currency formatting logic.
-   Use explicit types for products, prices, cart, orders, and provider
    responses.
-   Handle loading, empty, error, and success states.
-   Keep demo data separate from production data.

### Supabase

-   Reuse existing client setup if present.
-   Never expose service-role keys in frontend variables.
-   Never bypass RLS for convenience.
-   Use Edge Functions for privileged workflows.
-   Store secrets in Supabase secrets, not source files.
-   Use migrations for schema changes.
-   Add constraints and indexes.
-   Test RLS.
-   Do not permit direct client writes to payment status, trusted
    totals, order state, stock adjustment, or admin role assignment.

### UI

-   Follow cream/beige/satin-gold direction.
-   Keep pages minimal and premium.
-   Prioritise product photography and clear shopping actions.
-   Maintain responsive layouts.
-   Do not invent product claims, reviews, prices, or policies.
-   Do not add unrequested UI sections or filler content.

### Security

-   Treat browser input as untrusted.
-   Validate prices, quantities, destination, coupons, stock, and
    payment state server-side.
-   Verify webhooks and make processing idempotent.
-   Never log secrets, tokens, or full payment details.
-   Never expose customer data through public queries.
-   Do not weaken RLS to make a screen work; fix the data flow and
    policy.

### After every task, report

1.  What was implemented.
2.  Files created/modified.
3.  Database migrations and Edge Functions added.
4.  Required environment variable/secret names (never values).
5.  Tests performed and results.
6.  Known gaps and decisions required.
7.  Any project brief change that needs approval.

------------------------------------------------------------------------

## 25. Definition of done

A finished homepage is not a finished e-commerce platform.

Launch readiness requires: - Approved responsive pages. - Configured
supported markets and regional prices. - Country selection and
consistent pricing across product/cart/checkout. - Product catalogue,
search, wishlist, and central inventory. - Guest checkout and customer
account flows. - Razorpay domestic payments verified server-side. -
PayPal international payments for confirmed eligible markets, verified
server-side. - Shipping rules and approved duties/tax disclosures. -
Admin management of products, categories, stock, regional prices,
orders, coupons, and reviews. - Rule-based chatbot with approved
content. - Order confirmation/status notifications. - Tested RLS and
admin restrictions. - Production domain and SSL. - Production payment
and webhook configuration tested. - Client launch approval. - Payment
and handover conditions satisfied.

------------------------------------------------------------------------

## 26. First instruction for a new OpenCode session

**Do not immediately scaffold, rewrite, or generate the entire
website.**

First inspect the existing repository and report:

1.  Current framework, build tool, dependencies, and folder structure.
2.  Existing pages/components and what is already implemented.
3.  Existing Supabase configuration, schema, migrations, and Edge
    Functions.
4.  Existing design assets and brand files.
5.  Missing features compared with this brief.
6.  Security risks or architectural conflicts.
7.  The recommended next implementation step.

Then wait for or proceed with the project owner's requested task. Treat
this document as the durable project context.
