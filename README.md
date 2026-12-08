# Kipcore + Kipbots

This repository deploys two Deriv trading tools as one site:

- **Kipcore** is the primary landing page and hedging interface at `/`.
- **Kipbots** is the secondary Deriv Blockly strategy builder at `/kipbots/`.

Both interfaces use Kipbots' existing Deriv OAuth login and the same selected Deriv account. Kipcore reads the OAuth access token and account selection stored by Kipbots, then uses the same DerivWS account and OTP endpoints for its trading connection. The existing Kipcore and Kipbots trading interfaces remain separate pages; each maintains its own live WebSocket connection.

## Build and deploy on Vercel

1. Import this repository into Vercel and use the `main` branch.
2. Vercel uses `vercel.json`: build command `npm run build:combined`, output directory `dist`.
3. In Vercel Project Settings → Environment Variables, set `NEXT_PUBLIC_DERIV_APP_ID` to the Deriv app ID registered for Kipbots. Also set the same `NEXT_PUBLIC_DERIV_ENV` value used by the existing Kipbots deployment. Keep credentials and access tokens out of source control.
4. In the Deriv app registration used by Kipbots, add the exact production redirect URL: `https://YOUR-KIPBOTS-DOMAIN/kipbots/`. OAuth callback handling and login generation use that path.
5. Deploy. Kipcore opens at the site root; its **Kipbots** button opens `/kipbots/`. Vercel serves Kipcore from `dist/index.html` and routes Kipbots app paths to `dist/kipbots/index.html`.

The existing bot environment setup may provide additional build values such as `NEXT_PUBLIC_DERIV_ENV`, `NEXT_PUBLIC_DERIV_REFERRAL_LINK`, and optional Google Drive credentials. Google Drive remains disabled unless its three credentials are configured.

## Local development

Use Node.js 22.12 or later:

- Install dependencies with `npm install`.
- Run the bot development server with `npm run dev`; it is available at `http://localhost:4003/kipbots/`.
- Create the combined production output with `npm run build:combined`.

Rsbuild emits Kipbots into `dist/kipbots`; the assembly script places Kipcore at `dist/index.html` and copies its static assets to the root.

## Important

Kipcore redirects users to Kipbots for sign-in when no valid OAuth session exists, then returns them to Kipcore after authentication. The Kipcore page reads the same `auth_info`, `active_loginid`, and `account_type` values as Kipbots. It obtains its own authenticated WebSocket connection for its trading session; it does not ask for a second token or login. This integration does not promise profitable trades or change Deriv contract execution. Test both apps on a Deriv demo account before using a real account.
