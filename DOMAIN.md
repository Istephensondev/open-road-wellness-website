# Domain: awakenedwaywellness.com

The public site is **https://www.awakenedwaywellness.com** (`SITE_URL` in `lib/site.ts`). The business name is Awakened Way Wellness.

`awakenedwaywellness.com` already redirects to the `www` address. In Vercel, keep **www.awakenedwaywellness.com** as the primary domain.

The older addresses `openroadwellness.org` and `5dunleashed.com` were removed from the Vercel project, so those websites currently show a not-found page. Their nameservers still point at Vercel. To make an old address send people to the new site, add that domain back under **Settings → Domains** and set it to redirect to `https://www.awakenedwaywellness.com`.

Mail for the business is **info@5dunleashed.com**. The Zoho mail records are still on `5dunleashed.com`. Leave that domain and its DNS in place. Deleting the domain at the registrar, or letting Zoho replace the nameservers, stops the inbox.

`/chair-yoga`, `/chair-dance-and-yoga`, `/chair-yoga-and-dance`, `/gentle-movement`, and `/senior-living-wellness` redirect to `/` in `next.config.mjs`.
