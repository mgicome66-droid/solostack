# SoloStack Web

Run `npm install`, then `npm run dev`. Production: `npm run build`, then `npm start`. Set the Vercel project root to `web/`.

Edit `config/` for representative pricing and approved affiliate URLs. Newsletter uses Beehiiv with `BEEHIIV_API_KEY` and `BEEHIIV_PUBLICATION_ID`, or Kit with `KIT_API_KEY`. Without credentials, the bounded in-memory fallback resets on restart and is not shared across serverless instances. Configure a provider for durable subscriptions.
