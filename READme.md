Recruiting Without Limits — Shell Site

A minimalist, responsive shell website served by a tiny Node/Express server. It demonstrates clear information architecture, accessible navigation, and restrained styling—perfect as a portfolio piece.

What this is

A front-end skeleton (HTML/CSS/JS) with no database or auth.

Served locally with Node.js + Express to keep it production-adjacent.

Focused on structure, readability, accessibility, and mobile-first design.

Page content (copy used verbatim)

Header (H1): “Recruiting Without Limits.”

Sub-Header (H2): “Speed and Scale.”

Body Copy (Model):
“We’re building a new model for recruitment. One that combines revenue sharing, a marketing engine, a competitive broker community, and an AI-driven learning platform. This is recruitment rewritten for the modern era.”

Section: “What We’re Looking For” (three bullets per brief)

Contact: simple CTA (button or email link)

Footer: © 2024 Mateo Sevilla

Features

Clean, minimalist aesthetic: white background, single accent color, generous whitespace.

Sticky header + anchor navigation: Home / Model / Criteria / Contact.

Smooth anchor scrolling and offsets so headings are never hidden by the sticky nav.

Active link highlighting (scrollspy): implemented with lightweight jQuery.

Accessibility details: skip link, visible focus states, semantic landmarks, one H1.

Responsive layout: mobile-first; criteria list auto-grids at tablet/desktop.

Maintainable CSS: tokens (CSS variables) for colors/spacing, fluid type with clamp().
Getting started (local)

Prereqs: Node.js 18+

# install deps

npm install

# start server

npm start

# → open http://localhost:3000

Typography: system sans; comfortable line-height; readable line lengths (~60–75ch).

Colors: near-black text for contrast; a single deep-blue accent used sparingly.

Spacing: 8px scale for rhythm; sections use consistent vertical padding.

Sticky header: thin divider/shadow; larger tap targets for mobile ergonomics.

CSS tokens: quick brand tweaks by changing variables in :root.

Accessibility checklist

Semantic landmarks: <nav>, <header>, <section>, <footer>

One H1 (hero); sections use H2

Skip link to jump past navigation

Visible focus states (:focus-visible)

Sufficient color contrast (body text vs background)

Anchor offsets so sticky header doesn’t hide titles

Touch targets ~40–44px for nav links

© 2024 Mateo Sevilla. All rights reserved.
(You can switch to MIT or another license if you want others to reuse this template.)
