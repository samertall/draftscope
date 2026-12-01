# DraftScope — Fearless Draft Lab

Independent League of Legends coaching-workflow prototype for Cloud9 x JetBrains, Category 2. Not affiliated with Cloud9 or Riot Games.

## Run
Open `index.html` in a modern browser. No dependencies, server or API keys required. Run engine checks using `node test.js` if Node.js is available. Static hosting is supported.

## Workflow
Select BO3 or BO5; complete the twenty ordered pick/ban actions; advance to the next game; previously picked champions on both teams are locked across the series. Filter the curated 75-champion pool by role/name, inspect opponent priority, add notes and export the series. The scouting panel starts with explicitly synthetic history. Import authorized history as JSON: `[{"picks":["Ahri"],"bans":["Azir"]}]`. Priority is the proportion of observed games containing a pick or ban. No win-rate prediction or GRID integration is claimed.

## Limitations and eligibility
This is a starter prototype, not a completed contest submission. It uses a curated rather than full champion pool, an illustrative draft format, no real opponent validation, no role-composition enforcement, no persistence beyond the current browser session, and no automated browser tests. Genuine JetBrains development work must be performed and documented before submission. Judge-accessible hosting and public YouTube demo remain outstanding. AI-assisted code generation used ChatGPT; no JetBrains use has yet been verified. Do not claim otherwise. Review current rules and any applicable game IP policies before publishing.
