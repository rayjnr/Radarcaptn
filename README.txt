TEESSIDE / GPS GREEN RADAR — FREE ONLINE DEPLOYMENT

WHAT'S INCLUDED
- index.html: green radar map, OpenStreetMap, GPS centre button, aircraft list/details.
- functions/api/aircraft.js: Cloudflare Pages Function proxy to the free ADSB.lol API.
- No ADS-B API key, no paid feed, no advertising code.

FREE DATA LIMIT
ADSB.lol currently documents 500 keyless API requests per day per IP.
The page refreshes every 240 seconds (about 360 requests/day if left open continuously
on one device). Do not shorten this interval. Multiple devices/visitors may use up the
allowance faster. A 429 response means the daily limit was reached.
Aircraft coverage depends on volunteer receivers; some aircraft may not appear.

DEPLOY TO CLOUDFLARE PAGES (FREE)
The Pages Function is required to proxy the feed and avoid browser CORS restrictions.
Cloudflare's dashboard drag-and-drop upload does NOT compile a /functions folder.
Use Wrangler or connect the folder to a Git repository.

WINDOWS 11 — WRANGLER METHOD
1. Install Node.js LTS from https://nodejs.org/
2. Extract this ZIP to a folder, for example C:\Teesside_Free_Online_Radar
3. Open Command Prompt in that folder.
4. Run: npx wrangler login
   Complete the browser sign-in.
5. Create the Pages project once:
   npx wrangler pages project create
   Choose a project name such as teesside-green-radar and production branch main.
6. Deploy from the folder containing index.html and the functions folder:
   npx wrangler pages deploy . --project-name=teesside-green-radar
7. Open https://teesside-green-radar.pages.dev (use your actual chosen project name).
8. Tap USE MY LOCATION and allow location access.

Alternative: create a Git repository containing these files, then connect it to
Cloudflare Pages. Set the build command to `exit 0` and the output directory to `.`.
Cloudflare will compile the functions folder during the Git deployment.

IMPORTANT
- Do NOT use dashboard drag-and-drop for this package: it will publish the HTML but
  will not deploy the /api/aircraft function, so the live feed will fail.
- Cloudflare Workers/Pages currently has a free tier; usage limits apply.
- ADSB.lol currently documents 500 keyless API requests per day per IP.
- OpenStreetMap tiles are subject to the OpenStreetMap tile usage policy.
- No hosting or data feed can be guaranteed free forever; providers can change terms.

PRIVACY
- GPS is requested only after tapping USE MY LOCATION.
- Coordinates are sent to this site's /api/aircraft endpoint to request nearby aircraft.
- This page does not save your location.
- Map data © OpenStreetMap contributors.
- Aircraft data from ADSB.lol; see https://www.adsb.lol/docs/open-data/api

This is a personal-use hobby dashboard, not an aviation safety tool.
