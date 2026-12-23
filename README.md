# Koto Pai

A small web app for splitting tour expenses with friends.

Live app: https://koto-pai.netlify.app/

- Create a trip, add members, and add each payment as you go.
- See each person's balance (gets back / owes) and who should pay whom.
- Share a trip by link: the trip is packed into the link after `#`, so it never reaches the server.
- Installable on phones (PWA) and works offline.

Data is stored in the browser (`localStorage`) on each device.

## Files

- `index.html`: the whole app
- `manifest.json`, `sw.js`, `icons/`: install and offline support

## Updating

Whenever any file changes, bump the version to the same value in three places:
`CACHE` in `sw.js`, `version.json`, and `APP_VERSION` in `index.html`.
Open apps then show an "Update available" bar,
and users tap **Update now**. No reinstall needed.
