# Homepage hero / handoff

The homepage at `/` now implements the supplied bracket-and-image-strip direction.

- SAMA blue, stone, square photography, Funnel Display, Host Grotesk and IBM Plex Mono follow the existing guide.
- A compact bracketed identity opens into a large curved frame. A short line extends toward the navigation rail, maintaining continuity between welcome and hero. This interprets the observed quiet opening and fine navigation line of https://santalarch.com/ without recreating its typography, wordmark takeover or full scroll sequence.
- The three-stop spatial timeline changes the photographic emphasis and associated note. These are perspectives, not fabricated project dates.
- Space index opens a native modal; studio opens a short note using existing brand-guide copy. Design lab links to the existing route.
- Replay and skip controls are provided. Reduced motion bypasses the welcome animation. Asset readiness is bounded by a fallback; no fake loading percentage is shown.
- The two low-resolution photographs are cropped from the user-supplied Wireframe - 6.png. The third perspective reuses the interior crop. They are temporary design assets, not verified SAMA project photographs; replace with licensed originals before launch.
- Production build including TypeScript passed on 9 December 2026. No extended testing or mobile optimisation was performed, per the request to keep this quick and prioritise desktop.

Source: src/components/home-hero/home-hero.tsx and home-hero.module.css. The root page imports the reusable component. No animation dependencies were added.
