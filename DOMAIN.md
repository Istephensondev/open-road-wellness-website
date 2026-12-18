# Domain: ivythehypnotist.com

The public site is **https://www.ivythehypnotist.com** (`SITE_URL` in `lib/site.ts`). The public name is Ivy the Hypnotist, certified hypnotist and NLP coach. There is no legal business name on the site.

`ivythehypnotist.com` is registered at Vercel. Add both `ivythehypnotist.com` and `www.ivythehypnotist.com` under the website project in **Settings → Domains**, and keep **www.ivythehypnotist.com** as the primary domain so the plain address redirects to `www`.

The older addresses `awakenedwaywellness.com`, `openroadwellness.org`, and `5dunleashed.com` should redirect to `https://www.ivythehypnotist.com`. Those redirects are in `next.config.mjs` and only work after each domain is attached to this Vercel project.

Mail is still **info@5dunleashed.com**. The Zoho mail records are on `5dunleashed.com`. Leave that domain and its DNS in place. Deleting the domain at the registrar, or letting Zoho replace the nameservers, stops the inbox.

`/chair-yoga`, `/chair-dance-and-yoga`, `/chair-yoga-and-dance`, `/gentle-movement`, and `/senior-living-wellness` redirect to `/` in `next.config.mjs`.
