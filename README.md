# Nuffin — Creator and VR development website

A static portfolio with a home page, creator information, videos, community and follow pages, inquiry information, privacy information and a dedicated VR project gallery. The VR page describes *Survive Your Ideas* as in development, not released. Screenshots are development evidence, not a downloadable or verified multiplayer build.

## Run locally

```sh
python3 -m http.server 8000
```

Navigate to localhost:8000. Directory index pages work without a JavaScript framework.

## Check navigation

```sh
node tests/site-contract.cjs
```

The check verifies all eight pages, unique main landmarks, keyboard skip-link targets, current-page navigation and local routes/assets. Browser and hosted availability need separate testing. The website is a portfolio, not the underlying VR game source or build.

## Related repositories

- [All in One Edition](https://github.com/schoolinoneedition/allinoneedition) — browser hub and learning tools.
- [TheBestTimesTables](https://github.com/schoolinoneedition/thebesttimestables) — local maths practice project.
