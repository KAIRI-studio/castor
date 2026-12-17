# CASTOR access analytics

Status: enabled on 2026-10-06 with owner-confirmed web stream G-HZ8GPCWVS9. Private GA4 receipt must still be confirmed in Realtime reports.

Set `measurement_id` in analytics-config.json to the ID for a web stream owned by CASTOR. CASTOR and all four games read this same configuration. View private reports at https://analytics.google.com/. Configure custom dimension `castor_site` if per-site event reports are wanted; page paths also distinguish sites. Set property timezone to Asia/Tokyo.

Events: page_view (all pages), game_open (game page loaded), game_start (actual accepted start of a game). Counts are browser-based estimates, not identified people. Do not add counts across sites to derive unique people. No player, save or answer data is sent. Query strings and fragments are removed. Analytics failure does not affect games. Consent/legal requirements should be assessed for the intended deployment and audience before activation.

Family exclusion: open each site with `?analytics-exclude=1` in the same browser or installed PWA used for playing. `?analytics-exclude=0` restores collection. This writes only castor_analytics_excluded_v1, never game storage. Browser GPC or DNT also disables collection. Installed apps may have separate storage; exclusion must be applied in that context.

Past visits cannot be reconstructed. Realtime receipt and private report access must be verified after activation; preparation alone does not establish data collection.

Embedded game showcases and URLs with preview-* or screen-review parameters are excluded before loading GA4 or changing the family exclusion setting. Their game_open and game_start events are ignored. These exclusions apply to future collection; historical counts are unchanged.

## Pending release — Sengoku counting

From deployment, game_start for sengoku-yokai distinguishes the game_mode values
battle (including the next stage), retry (a fresh attempt), quiz and review.
Resuming a paused battle or reopening an unfinished quiz does not start a new one.
Compare historical battle entries with battle only. The about page uses castor
page_view and the same exclusion rules. Verify the deployment date and GA4 reporting
configuration before interpreting a change in totals.
