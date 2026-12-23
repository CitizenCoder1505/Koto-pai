# Koto Pai

A small web app for splitting tour expenses with friends.

Live app: https://celebrated-bienenstitch-8a5af9.netlify.app/

- Create a trip, add members, and add each payment as you go.
- See each person's balance (gets back / owes) and who should pay whom.
- Share a trip by link: the trip is packed into the link after `#`, so it never reaches the server.
- Installable on phones (PWA) and works offline.

Data is stored in the browser (`localStorage`) on each device.

## Files

- `index.html`: the whole app
- `manifest.json`, `sw.js`, `icons/`: install and offline support

## Updating

Bump `CACHE` in `sw.js` (e.g. `koto-pai-v3` → `koto-pai-v4`) whenever you change a file,
so installed apps pick up the new version.
