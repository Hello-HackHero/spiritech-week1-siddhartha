# Task 1 — Networking and HTTP Lab

Site tested: https://spiritech.in
Date of checks: 1 January 2027 (IST)
Tools: `dig`, `curl`, Google Public DNS resolver view, Chrome (to fill below)

> Note: The DNS answers below were cross-checked with Google Public DNS
> (dns.google) because my local network resolver returned placeholder
> addresses. I will re-run the `dig` commands on my own machine and add
> screenshots in `screenshots/`.

## 1. DNS records

Commands used:

```bash
dig +noall +answer spiritech.in A
dig +noall +answer spiritech.in CNAME
dig +noall +answer www.spiritech.in CNAME
dig +noall +answer spiritech.in TXT
dig +noall +answer spiritech.in MX
```

| Record | Result | TTL | What it means |
|---|---|---|---|
| A (spiritech.in) | `201.18.199.95` | 600 | The IPv4 address of the server hosting the site. |
| CNAME (spiritech.in) | *(empty — no answer)* | — | Normal: a root domain usually has an A record, not a CNAME. |
| CNAME (www.spiritech.in) | `spiritech.in.` | 3600 | `www` is an alias pointing to the main domain. |
| TXT | `google-site-verification=...` | 3600 | Proves domain ownership to Google Search Console. |
| TXT (SPF) | `v=spf1 a mx ip4:201.18.199.95 ~all` | 3600 | Lists servers allowed to send email for this domain. `~all` = soft fail for others. |
| MX | `10 mail.spiritech.in.` | 3600 | Mail for @spiritech.in goes to mail.spiritech.in (priority 10). |
| NS | `ns37.domaincontrol.com`, `ns38.domaincontrol.com` | 3600 | GoDaddy nameservers manage the DNS zone. |
| DMARC (_dmarc TXT) | `v=DMARC1; p=none; rua=mailto:postmaster@spiritech.in` | 3600 | DMARC exists but policy is `p=none` (monitor only, no enforcement). |
| AAAA | *(empty)* | — | No IPv6 address published. |

Screenshot: `../screenshots/networking-dns.png` *(to add from my terminal)*

## 2. HTTP checks

Commands used:

```bash
curl -I https://spiritech.in
curl -I http://spiritech.in
curl -I https://spiritech.in/week1-page-that-does-not-exist
curl -I https://www.spiritech.in
```

| URL | Status | Meaning / notes |
|---|---|---|
| https://spiritech.in | `200 OK` | Page loads successfully over HTTPS. |
| http://spiritech.in | `301 Moved Permanently` → `Location: https://spiritech.in/` | HTTP is permanently redirected to HTTPS. Good practice. |
| https://www.spiritech.in | `301 Moved Permanently` → `location: https://spiritech.in` | www redirects to the non-www canonical domain. |
| https://spiritech.in/week1-page-that-does-not-exist | `404 Not Found` | Unknown pages correctly return 404 instead of a soft-404 page. |

Response headers observed on the homepage (1 Jan 2027):

- `Server: nginx` — the site sits behind an nginx server/reverse proxy.
- `Content-Type: text/html; charset=utf-8`
- `Content-Length: 217015` — homepage HTML alone is about 217 KB.
- `Cache-Control: s-maxage=60, stale-while-revalidate=31535940` — shared caches keep it 60 s, then may serve stale while revalidating.
- `x-nextjs-cache: STALE`, `x-nextjs-prerender: 1` — it is a prerendered Next.js page.
- Security headers present: `Strict-Transport-Security` (HSTS, preload),
  `Content-Security-Policy`, `X-Content-Type-Options: nosniff`,
  `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`,
  `Permissions-Policy` disabling camera/microphone/geolocation.

Screenshot: `../screenshots/networking-http.png` *(to add from my terminal)*

## 3. SSL/TLS

```bash
curl -sSI -w "SSL verification result: %{ssl_verify_result}\n" https://spiritech.in -o /dev/null
# SSL verification result: 0
```

- `ssl_verify_result: 0` means the certificate chain verified successfully.
- TLS version negotiated: TLS 1.3.
- Certificate issuer and validity dates: **TO FILL from my Chrome** —
  click the site-information icon beside the address bar →
  "Connection is secure" → "Certificate is valid", and record issuer +
  "Valid from / to" here: ______________________

Screenshot: `../screenshots/networking-ssl.png` *(to add from Chrome)*

## 4. Chrome DevTools — Network panel (TO FILL from my Chrome)

Steps: F12 → Network → tick "Disable cache" → reload https://spiritech.in

| Metric | Value |
|---|---|
| Number of requests | _to fill_ |
| Total transferred size | _to fill_ |
| Load time (Finish) | _to fill_ |
| Slowest request 1 | _to fill_ |
| Slowest request 2 | _to fill_ |
| Failed requests (red) | _to fill (write "none" if none)_ |

Screenshot: `../screenshots/networking-devtools.png`

## 5. Lighthouse (TO FILL from my Chrome)

Steps: F12 → Lighthouse → generate Mobile and Desktop reports.

| Category | Mobile | Desktop |
|---|---|---|
| Performance | _to fill_ | _to fill_ |
| Accessibility | _to fill_ | _to fill_ |
| Best Practices | _to fill_ | _to fill_ |
| SEO | _to fill_ | _to fill_ |

Two recommended improvements from the report (copy the exact opportunity
names Lighthouse shows, then explain in my own words):

1. _to fill_
2. _to fill_

Screenshots: `../screenshots/lighthouse-mobile.png`,
`../screenshots/lighthouse-desktop.png`

## 6. What I learned

- DNS is the phonebook: A = address, CNAME = alias, MX = mail server,
  TXT = verification/policy text, TTL = how long answers may be cached.
- 200 = OK, 301 = permanent redirect (HTTP→HTTPS, www→non-www here),
  404 = page not found.
- HTTPS here is enforced three ways: 301 redirect, HSTS header, and
  `upgrade-insecure-requests` in the CSP.
- Security headers (CSP, X-Frame-Options, nosniff) reduce clickjacking,
  MIME-sniffing and script-injection risk.
- Email authentication exists (SPF + DMARC) but DMARC `p=none` only
  monitors; moving to `p=quarantine`/`p=reject` would enforce it.

## 7. Final evidence recheck — 2 January 2027

Rechecked https://spiritech.in on 2 January 2027:

- HTML size: 217015 bytes
- Time to first byte (TTFB): 0.91 s
- Total time: 1.86 s
- TLS: TLS 1.3, Let's Encrypt certificate




