# Daily Pain-Point & Trend Radar

Requires Node.js 24+. No dependencies or API keys.

From `radar/`, run:

```sh
node radar.mjs
```

From the workspace root: `node radar/radar.mjs`.

Reports use the UTC date and are written to `output/daily_brief_YYYY-MM-DD.md` beside the script. Requests time out after eight seconds. HN fetches up to 30 items in batches of ten. Reddit reads up to 15 hot posts per community. Source failures are logged and included in the report; other sources continue. Candidates are editorial starting points, not automated posts. Schedule daily with your OS scheduler.
