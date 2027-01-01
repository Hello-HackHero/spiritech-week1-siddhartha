# Task 3 — Product Technical Audit: spiritech.in

Tester: Siddhartha Mishra
Date: 1 January 2027
Method: inspected the live homepage HTML/headers with curl, plus desktop
and mobile user-agent requests. I will re-check each issue visually in
Chrome (desktop + DevTools device toolbar) and add screenshots before
submitting.

---

### Issue 1: Many meaningful images have empty alt text

- Category: Accessibility
- Severity: Medium
- Page URL: https://spiritech.in/
- Device and browser: Desktop and mobile, Chrome (homepage HTML inspection)
- Steps to reproduce:
  1. Open https://spiritech.in/
  2. Inspect the product/work/service images, or use a screen reader.
  3. Check the `alt` attribute of the images.
- Expected result: Product, work and service images describe themselves in
  alt text (the UI-template images on the same page already do this well).
- Actual result: 20 homepage images have `alt=""`, including product covers
  (SellUpward, CRM, AI Chat Bot, APMS, College ERP…), work tiles and the
  "what we do" service images. Screen-reader users hear nothing for them,
  and image SEO value is lost.
- Screenshot: ![Issue 1](../screenshots/audit-01.png)
- Proposed fix: Add short descriptive alt text to content images, e.g.
  `alt="SellUpward product dashboard cover"`. Keep `alt=""` only for purely
  decorative images.

### Issue 2: Homepage HTML is very heavy (~217 KB before CSS/JS/images)

- Category: Performance
- Severity: Medium
- Page URL: https://spiritech.in/
- Device and browser: Desktop and mobile (curl, 1 Jan 2027)
- Steps to reproduce:
  1. Run `curl -sI https://spiritech.in`
  2. Read `Content-Length`.
- Expected result: Prerendered HTML for a marketing homepage is usually well
  under 100 KB; the rest loads as separate cached assets.
- Actual result: `Content-Length: 217015` (~217 KB) of HTML alone, with many
  inline `srcSet` lists (each image lists widths up to 3840w) and large
  inline JSON. On slow mobile networks this delays first paint.
- Screenshot: ![Issue 2](../screenshots/audit-02.png)
- Proposed fix: Trim srcSet width lists to realistic sizes (the header logo
  displays at 124px but offers up to 3840w), move repeated inline data out,
  and confirm gzip/brotli compression is applied to HTML responses.

### Issue 3: Structured data spells the legal name "SPRITECH"

- Category: SEO
- Severity: Low
- Page URL: https://spiritech.in/
- Device and browser: Desktop, Chrome (View Source → JSON-LD)
- Steps to reproduce:
  1. Open https://spiritech.in/ and view page source.
  2. Find the `application/ld+json` Organization block.
  3. Read the `legalName` field.
- Expected result: `legalName` matches the company name spelling used
  everywhere else: "Spiritech".
- Actual result: It reads `"legalName":"SPRITECH SOLUTIONS COMPANY"` —
  missing the second "i". Search engines may treat it as a different entity
  name in knowledge-graph/SEO data.
- Screenshot: ![Issue 3](../screenshots/audit-03.png)
- Proposed fix: Correct to the registered legal spelling (verify against
  company documents first — if the registered name really is "SPRITECH",
  keep it and note that instead).

### Issue 4: Email addresses shown with inconsistent capitalisation, and guide email differs

- Category: UI-UX
- Severity: Low
- Page URL: https://spiritech.in/ (footer/contact links)
- Device and browser: Desktop and mobile, Chrome
- Steps to reproduce:
  1. Scroll to the footer contact links.
  2. Note the email addresses: `Contactus@spiritech.in`,
     `Sales@spiritech.in`, `Support@spiritech.in`.
  3. Compare with the intern guide, which gives `contact@spiritech.in`.
- Expected result: One consistent, lowercase contact email everywhere.
- Actual result: Capitalised variants on the site, and a different mailbox
  (`contact@` vs `Contactus@`) in official documents. Email is technically
  case-insensitive, but users copying/typing may be confused about which
  address is monitored.
- Screenshot: ![Issue 4](../screenshots/audit-04.png)
- Proposed fix: Standardise on lowercase addresses in site and documents,
  and confirm both mailboxes are monitored or alias one to the other.

### Issue 5: DMARC policy is monitor-only (p=none) and SPF ends in soft-fail

- Category: Bug (email security configuration)
- Severity: Medium
- Page URL: DNS for spiritech.in (not a web page)
- Device and browser: Terminal, `dig` / Google Public DNS, 1 Jan 2027
- Steps to reproduce:
  1. `dig +noall +answer spiritech.in TXT`
  2. `dig +noall +answer _dmarc.spiritech.in TXT`
- Expected result: After a monitoring period, DMARC moves to
  `p=quarantine` or `p=reject` so spoofed mail is actually blocked.
- Actual result: SPF is `v=spf1 a mx ip4:201.18.199.95 ~all` (soft fail)
  and DMARC is `v=DMARC1; p=none; rua=mailto:postmaster@spiritech.in`
  (reports only, no enforcement). Anyone can spoof @spiritech.in mail and
  receivers are not told to reject it.
- Screenshot: ![Issue 5](../screenshots/audit-05.png)
- Proposed fix: Review DMARC aggregate reports, confirm all legitimate
  senders pass SPF/DKIM, then raise policy to `p=quarantine`, later
  `p=reject`; consider SPF `-all` once senders are confirmed.

---

## Checks that passed (for balance)

- HTTP → HTTPS 301 redirect, www → non-www 301, real 404 status.
- Strong security headers: HSTS preload, CSP, X-Frame-Options DENY,
  nosniff, Referrer-Policy, Permissions-Policy.
- Title, meta description, canonical, Open Graph and Twitter cards present.
- robots.txt and sitemap.xml present and valid; contact form fields have
  labels, autocomplete attributes and required validation.
- Viewport meta present; same HTML served to mobile user-agent.
