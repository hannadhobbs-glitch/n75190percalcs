const TEMPERATURE_REGEX = /\s(M?\d{2})\/(M?\d{2}|\/\/)\b/;
const WIND_REGEX = /\s((?<direction>\d{3})|(?<variable>VRB))(?<speed>\d{2,3})(?:G(?<gust>\d{2,3}))?(?<unit>KT|MPS|KMH)\b/;

function json(statusCode, payload) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    },
    body: JSON.stringify(payload)
  };
}

function convertMetarTemperatureValue(value) {
  if (value === "//") {
    return null;
  }

  if (value.startsWith("M")) {
    return -1 * Number.parseInt(value.slice(1), 10);
  }

  return Number.parseInt(value, 10);
}

function convertWindSpeedToKnots(value, unit) {
  switch (unit) {
    case "KT":
      return Number(value.toFixed(1));
    case "MPS":
      return Number((value * 1.94384).toFixed(1));
    case "KMH":
      return Number((value * 0.539957).toFixed(1));
    default:
      throw new Error(`Unsupported wind unit "${unit}" in current METAR.`);
  }
}

exports.handler = async (event) => {
  const station = String(event.queryStringParameters?.station || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");

  if (station.length !== 4) {
    return json(400, { error: "Query parameter 'station' must be a 4-letter ICAO identifier." });
  }

  try {
    const response = await fetch(`https://aviationweather.gov/api/data/metar?ids=${encodeURIComponent(station)}&format=raw`, {
      headers: {
        "User-Agent": "FAAFlyingClubPerfCalcs/1.0",
        Accept: "text/plain"
      }
    });

    if (!response.ok) {
      return json(502, { error: `AviationWeather request failed with status ${response.status}.` });
    }

    const content = (await response.text()).trim();

    if (!content) {
      return json(502, { error: `No current METAR was returned for ${station}.` });
    }

    const rawMetar = content
      .split(/\r?\n/)
      .map((line) => line.trim())
      .find((line) => line.length > 0);

    if (!rawMetar) {
      return json(502, { error: `No current METAR was returned for ${station}.` });
    }

    const temperatureMatch = rawMetar.match(TEMPERATURE_REGEX);

    if (!temperatureMatch) {
      return json(502, { error: `Temperature group could not be read from the current METAR for ${station}.` });
    }

    const windMatch = rawMetar.match(WIND_REGEX);

    if (!windMatch?.groups) {
      return json(502, { error: `Wind group could not be read from the current METAR for ${station}.` });
    }

    const temperatureC = convertMetarTemperatureValue(temperatureMatch[1]);

    if (temperatureC === null || Number.isNaN(temperatureC)) {
      return json(502, { error: `Temperature is missing in the current METAR for ${station}.` });
    }

    const windUnit = windMatch.groups.unit;
    const windSpeedKnots = convertWindSpeedToKnots(Number.parseFloat(windMatch.groups.speed), windUnit);
    const windGustKnots = windMatch.groups.gust
      ? convertWindSpeedToKnots(Number.parseFloat(windMatch.groups.gust), windUnit)
      : null;
    const windDirectionDegrees = windMatch.groups.direction
      ? Number.parseInt(windMatch.groups.direction, 10)
      : null;
    const windIsVariable = Boolean(windMatch.groups.variable);
    const temperatureF = Number((((temperatureC * 9) / 5) + 32).toFixed(1));

    return json(200, {
      station,
      temperatureC,
      temperatureF,
      windDirectionDegrees,
      windSpeedKnots,
      windGustKnots,
      windIsVariable,
      windUnit,
      rawMetar,
      source: "aviationweather.gov"
    });
  } catch (error) {
    return json(502, {
      error: error instanceof Error ? error.message : `Unable to load current METAR for ${station}.`
    });
  }
};
