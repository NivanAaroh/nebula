# Nebula
Static app. No build step or package install.

## Run locally
`python3 -m http.server 3000`, then open http://localhost:3000

## Deploy
Push these files to the root of a GitHub repository.
- Vercel: Add New Project, import, preset "Other", no build command.
- Cloudflare Pages: connect the repository, no build command, output directory `/`.
- Custom domain: add it under the project's Domains settings and create the DNS record shown.

## Google sign-in and sync (optional, Supabase free tier)
1. Create a Supabase project and run `supabase.sql` in the SQL editor.
2. Google Cloud Console: configure the consent screen, create an OAuth client (Web), and add `https://<ref>.supabase.co/auth/v1/callback` as a redirect URI.
3. Supabase, Authentication: enable Google with that client ID and secret. Set the Site URL and Redirect URLs to your deployed address (and localhost).
4. Put the project URL and anon key in `config.js`, then redeploy.

On first sign-in, existing cloud data replaces local data. After that the newest save wins for the whole configuration.

## Homepage
- Chrome/Brave: Settings, On startup, open a specific page; Appearance, show Home button, enter your URL.
- Edge desktop: Settings, Start, home and new tabs.
- Samsung Internet: Settings, Home page (menu names vary by version).
- Android: open the site, then use "Add to Home screen" or "Install app".

## Configuration
Settings covers appearance, apps, categories (one line per app; reorder lines to reorder), search providers, widgets, export and import. Desktop/tablet and phone widget layouts are separate. Reorder with drag or the arrows.

## Known limitations
- Not included: Google Calendar events, news headlines, nested subcategories, Three.js 3D, app drag-and-drop, custom app icons, custom fonts, custom widgets, multiple notes and pins, task categories, search suggestions from the web, swipe gestures.
- Gemini has no query URL, so `gem` only opens the app. Calendar is reachable through `cal` and the launcher.
- Battery appears only in browsers that expose it. Weather is in Celsius (Open-Meteo).
- Not tested in a browser, on devices, or against a live Supabase project.

## Future improvements
The items listed as not included.
