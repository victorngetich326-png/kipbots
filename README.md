# Kipcore + Kipbots

This repository deploys two Deriv trading tools as one site:

- **Kipcore** is the primary landing page and hedging interface at `/`.
- **Kipbots** is the secondary Deriv Blockly strategy builder at `/kipbots/`.

The Kipbots React/Rsbuild app retains its own Deriv OAuth and WebSocket application flow. Kipcore keeps its existing PAT-based Deriv connection. The two interfaces are separate pages and do not share tokens or trading state.

## Build and deploy on Netlify

1. Connect this repository (or the integration branch) to Netlify.
2. Set the build command to `npm run build:combined` and publish directory to `dist` (these are already configured in `netlify.toml`).
3. Set the required Kipbots build environment variable `NEXT_PUBLIC_DERIV_APP_ID` to the Deriv app ID registered for Kipbots. Keep credentials and PATs out of source control.
4. In the Deriv app registration used by Kipbots, add the exact deployed redirect URL: `https://YOUR-SITE-DOMAIN/kipbots/`. OAuth callback handling and login generation now use that path.
5. Deploy. Kipcore opens at the site root; its **Kipbots** button opens `/kipbots/`.

The existing bot `.env.production`/Netlify environment setup may provide additional build values such as `NEXT_PUBLIC_DERIV_ENV`, `NEXT_PUBLIC_DERIV_REFERRAL_LINK`, and optional Google Drive credentials. Google Drive remains disabled unless its three credentials are configured.

## Local development

Use Node.js 22.12 or later:

- Install dependencies with `npm install`.
- Run the bot development server with `npm run dev`; it is available at `http://localhost:4003/kipbots/`.
- Create the combined production output with `npm run build:combined`.

Rsbuild emits Kipbots into `dist/kipbots`; the assembly script places Kipcore at `dist/index.html` and copies its static assets to the root.

## Important

This is an interface integration only. It does not promise profitable trades or change Deriv contract execution. Test both apps on a Deriv demo account before using a real account.
