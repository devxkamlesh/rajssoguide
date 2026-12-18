# rajssoidguide.in

Independent guide to the Rajasthan SSO ID portal. Static Astro + Tailwind site, deployed to Cloudflare Workers (static assets).

## Commands

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
npm run deploy   # build + wrangler deploy (Worker "rajssoguide", serves rajssoidguide.in)
```

## Pages and target keywords

| URL | Primary keyword | Supporting |
|---|---|---|
| `/` | sso id | rajsso, sso id portal, sso raj, my sso id |
| `/sso-id-login/` | sso id login | log in sso id, sso id sign in |
| `/sso-id-registration/` | sso id registration | making sso id, new sso id, sign up sso id |
| `/forgot-sso-id/` | forgot sso id | find sso id, check sso id, sso password reset |
| `/contact/` | sso id helpdesk | rajsso helpdesk, sso id customer care number |

One primary keyword per page; don't make two pages compete for the same term.

## Content rules

- Every fact must be checkable on sso.rajasthan.gov.in. If it can't be verified, leave it out.
- Update `SITE.lastChecked` / `lastCheckedLabel` in `src/data/site.ts` after re-checking the portal.
- District helpdesk numbers live in `src/data/site.ts` (`DISTRICT_HELPDESKS`), copied from https://sso.rajasthan.gov.in/helpdesk.
- Never add a form that asks for SSO ID, password, OTP, Aadhaar or Jan Aadhaar numbers.
- All internal links end with `/` (the site uses `trailingSlash: "always"`).
- Old URLs are redirected in `public/_redirects`.
