# SM–08 · Siddharth Mishra

A React and Vite portfolio with a playable index and sixteen permanent pages. The [design references](docs/REFERENCES.md) record the research and page plan.

## Run and verify

Install with `npm ci`, then run `npm run dev`. Run `npm run build` and `npm run preview` for the optimized site.

The prerender script generates the home index, six channel pages, nine project pages, a 404 page, social image, metadata, font licenses, robots file and sitemap. Publish `dist/` to a static host that serves directory indexes. Use `404.html` for unknown pages. Check `site.url` before changing domains.

## Explore

- Use the home pads or keys 1–7. Turn the dial or use the left and right arrows to preview destinations. Enter opens the selected page. The computer screen opens the selected destination, or Projects from the introduction.
- The home header and inner pages include a menu for every destination and a motion preference. The instrument’s sound is opt-in.
- Project links can be shared directly, for example `/work/insurance-project/`. Each case study describes the problem, design decisions and implementation. Project metrics link to the résumé or launch post.
- The project rack follows the archive filter. Drag, tap, use the buttons or focus the rack and use arrow keys to select a disk. Follow its title to open the case study.
- The Resume folder links to five sections. It stays out of the print layout.
- Contact previews the message on a postcard and submits it directly to Formspree. The form action in `src/features/profile/Contact.jsx` selects the form. Its notification settings in Formspree control delivery. The visitor’s email is the reply address.

## Project motion

The pages share scroll timing in `src/hooks/`. A section must stay in view for 90 ms before its reveal starts. Each project card rises into view once per page visit. Cards already visible on load stay in place. Keyboard focus finishes a card’s entrance immediately. Project text remains readable without JavaScript.

To check this behavior after an edit, scroll down the archive and back up. Each disk should settle once. Switch between gallery and list, select a filter and Tab through the results. The previous description should stay visible. Open a case study and change steps under “How it works”. The progress line should follow the selected step. Repeat with motion paused or the operating system’s reduced motion preference enabled.

## Coding activity

The Activity page opens with public records from LeetCode, CodeChef, Codeforces and GeeksforGeeks. Hover, touch or use the arrow keys to inspect a rated contest. Home and End select the first and last contest. The horizontal axis advances one ranked contest at a time. Codeforces dates reflect the rating update. GeeksforGeeks shows practice data because the public profile does not include a rating series.

The React page starts with the dated records in `src/data/coding-activity.json` and `src/data/github-activity.json` and checks `/api/activity` on load and hourly while open. Vite development and preview serve the same Node handler as the Vercel function in `api/activity.js`. The handler caches results in memory for an hour. A manual refresh requests all four coding profiles and the public GitHub calendar again. It needs outbound HTTPS and no API keys.

For a snapshot-only deployment, use `npm run refresh:activity` before `npm run build`. A failed provider keeps its last saved record. Check the timestamp under each chart and the refresh command output if an upstream page changes.

### Live updates on Render

The static site only serves `dist/`. For live refreshes, keep the existing static site and run the activity endpoint as a separate Node web service.

1. Create the API service from `render.yaml` in this repository. It runs `npm run start:activity`. Verify that `/health` returns `OK`.
2. On the **static site**, set `VITE_ACTIVITY_API_ORIGIN` to the API service's HTTPS origin without `/api/activity`. Rebuild the static site so Vite includes the new origin.
3. Confirm that GET and POST requests to `/api/activity` on the API service return JSON with a `refreshed` array. The API accepts browser requests from `site.url` by default. Set `PORTFOLIO_ORIGIN` on the API service if the frontend origin differs.

For a local split setup, run the API with `PORTFOLIO_ORIGIN=http://127.0.0.1:5173` and start Vite with `VITE_ACTIVITY_API_ORIGIN=http://127.0.0.1:3001`. Leave both variables unset for the normal same-origin Vite or Vercel setup.

## Maintenance

- `src/routes.jsx` contains the page metadata used by the browser and the prerender script.
- `src/features/` groups the home instrument, projects, profile pages and activity views. Shared UI lives in `src/components/`.
- `src/data/` contains project records, skills, experience, site links and activity snapshots. Keep the GitHub calendar entries in ascending ISO date order.
- `src/styles/` contains shared styles. `src/main.jsx` sets their cascade order.
- `src/assets/` contains project screenshots, brand assets and self-hosted fonts with their licenses.
- `api/` exposes the activity endpoint, `server/` fetches provider data, and `scripts/` handles prerendering and snapshot refreshes.
