# Crypto Idea — Web + Android starter

This project is a responsive Progressive Web App (PWA) and an Android wrapper starter using Capacitor.

## Included
- Mobile-friendly web app
- PWA manifest and service worker
- Demo educational signal examples (not live signals)
- Virtual paper-trading balance and journal stored locally in the browser
- Premium plan display at ₹199/month (demo preview only)
- Android Capacitor configuration

## Requirements
- Node.js 20 or newer
- For Android packaging: Android Studio and its Android SDK
- For publishing: a suitable adult-owned developer account and review of applicable laws/platform policies

## Run the website locally
```bash
npm install
npm run start
```
Open the local address printed by Vite.

## Build the website
```bash
npm run build
```
The production website files are created in `dist/`. Deploy that folder to a static web host that supports HTTPS.

## Prepare Android project
```bash
npm install
npm run build
npx cap add android
npx cap sync android
npx cap open android
```
Android Studio opens the project. Use its build menu to create a debug APK for testing. A release build and Play Store publishing require signing, store listing, policy review and a developer account.

## Important limitations — do not skip
This is a front-end starter, not a production financial service:
- No live market-data feed is connected.
- Signal cards are fictional educational examples.
- No real orders, brokerage integration or financial recommendations.
- Premium ₹199/month is display-only. The demo button does not charge anyone.
- No real authentication, server-side user accounts, payment verification, subscription renewal, admin backend, or cloud sync.
- Browser data is stored on the device and can be cleared by the user.

Before accepting payments, add a secure backend and payment-provider integration with server-side payment verification, subscription lifecycle handling, privacy/security controls, refund/cancellation handling and legal/tax review. Do not store payment credentials in this app. Have a qualified adult/business operator review the product and applicable Indian requirements before launch.
