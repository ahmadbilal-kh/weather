# Weather Application
Redesign of Ahmad Bilal's weather project. This version can be run locally or built as a static website.

## Run
Node.js 18+ recommended. No dependencies or API keys required. Run `npm start` then open http://127.0.0.1:4173. (Use a local web server, not file://, for browser ES modules.)
Run `npm test` for data and error-handling tests and `npm run build` for static deployment output.

## Changes
- Responsive dashboard with current temperature, condition, feels-like, humidity, wind, sunrise/sunset and five-day forecast.
- City search resolves matching locations; Celsius/Fahrenheit switch also converts wind speed. No geolocation permission or automatic city search; requests start only after the user selects or searches a city.
- Accessible labels, focus styles, status announcements, error/retry handling and request cancellation.
- Original source embedded an API key in public client JS. This copy uses the keyless Open-Meteo API with attribution instead, for a personal noncommercial portfolio demo. Verify the provider's licensing and select a commercial plan if used commercially. Rotate the old API key separately if it is still active.
- All displayed weather data is model-based, fetched from Open-Meteo; no fake fallback.
