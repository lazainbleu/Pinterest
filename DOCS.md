# DOCS.md

## What we are building
A single-page website that sells one digital product: a Lightroom preset pack with a guide. Traffic comes from Pinterest. Payment and delivery run through Polar.

## Goal
Turn Pinterest visitors into buyers with one clear offer, a visible before/after, and a fast checkout.

## Product (launch)
- **Name:** All Presets
- **Contents:** all current Lightroom presets + a PDF guide
- **Price:** $9 at launch
- **Checkout:** one Polar checkout link
- **Delivery:** download link sent by Polar after payment

## Price rule
- Start at $9.
- Raise to $12 only after 10 to 20 sales, at least one review or testimonial, and a stable click-to-purchase rate.
- When raising the price, add content first (new presets or a fuller guide).

## Pages
1. **Landing page (only required page)**
   - Hero: headline, one before/after image, Buy button
   - What's included: preset count, guide, how to install
   - Before/after gallery (vertical 2:3 images)
   - Reviews or testimonials (hidden until they exist)
   - FAQ: compatibility, install steps, refunds, file format
   - Footer: Instagram and Pinterest links
2. **Thank you page (optional)**
   - Confirms purchase and explains where the download link is

## Requirements
- Mobile first. Most Pinterest traffic is on phones.
- Every Buy button goes to the same Polar checkout link.
- Set your checkout URL in `NEXT_PUBLIC_POLAR_CHECKOUT_URL` in `.env` and your deployment environment. `.env.example` is a blank template; CI uses a reserved `example.invalid` URL only for its build check.
- Fast load: static pages, compressed images, no heavy scripts.
- Track visits, Buy button clicks, and purchases, so conversion can be measured.
- Copy is in English.

## Out of scope (for now)
- Multiple products or a cart
- User accounts or login
- Custom backend or database
- Video lessons or AI courses

## Copy rules
- Plain, direct sentences. No hype words.
- Lead with the result (before/after), then the contents, then the price.
- Do not use dashes in copy. Use commas.
- Do not claim compatibility or results that have not been tested.