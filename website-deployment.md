# Website Deployment Notes

## Netlify-Ready Files

- `index.html`: main website entry
- `styles.css`: page styling
- `app.js`: calculator logic, tab configuration, and METAR integration
- `figure-5-5.png`, `figure-5-6.png`, `figure-5-7.png`: chart images
- `netlify/functions/metar-temperature.js`: hosted METAR proxy
- `netlify.toml`: Netlify publish, function routing, and canonical domain redirect

## Local App Entry

- Double-click `takeoff-performance-live.vbs`
- That launcher starts the local helper and opens `http://localhost:8765/`

## Netlify Deployment

1. Create a Netlify site from this project folder or a repo containing these files.
2. Netlify will publish the site root using `index.html`.
3. The frontend calls `/api/metar-temperature`.
4. Netlify rewrites that route to `netlify/functions/metar-temperature.js`.

## Custom Domain

The site is prepared to use this canonical domain:

- `n75190percalcs.com`

And redirect:

- `www.n75190percalcs.com` -> `n75190percalcs.com`

What still has to happen in your Netlify/domain account:

1. Add `n75190percalcs.com` as a custom domain in Netlify
2. Register that domain if you do not already own it
3. Point the domain DNS at Netlify

## METAR Endpoint Contract

The frontend expects:

- `GET /api/metar-temperature?station=KACY`

The response returns:

- `station`
- `temperatureC`
- `temperatureF`
- `windDirectionDegrees`
- `windSpeedKnots`
- `windGustKnots`
- `windIsVariable`
- `windUnit`
- `rawMetar`
- `source`

## Future Tabs

To add more charts later:

1. Add the chart image file
2. Add a new tab button in `index.html`
3. Add a new config entry in `app.js`
4. Add the chart limits, speed table, and anchor points for that tab
5. Tune the model fit for that tab
