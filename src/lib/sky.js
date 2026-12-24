const radians = Math.PI / 180;
const latitude = 41.39 * radians;
const longitude = 2.17;
const month = new Intl.DateTimeFormat("en", { timeZone: "Europe/Madrid", month: "numeric" });

export function barcelonaSky(date) {
  const season = ["winter", "spring", "summer", "autumn"][Math.floor((Number(month.format(date)) % 12) / 3)];

  // Approximate solar noon and elevation in UTC, independent of the visitor's zone and DST.
  const day = (date - Date.UTC(date.getUTCFullYear(), 0, 0)) / 86400000;
  const angle = (360 / 365) * (day - 81) * radians;
  const correction = 9.87 * Math.sin(2 * angle) - 7.53 * Math.cos(angle) - 1.5 * Math.sin(angle);
  const minutes = date.getUTCHours() * 60 + date.getUTCMinutes() + 4 * longitude + correction;
  const hourAngle = (minutes / 4 - 180) * radians;
  const declination = 23.44 * radians * Math.sin(angle);
  const elevation = Math.asin(
    Math.sin(latitude) * Math.sin(declination) +
    Math.cos(latitude) * Math.cos(declination) * Math.cos(hourAngle)
  ) / radians;

  const morning = Math.sin(hourAngle) < 0;
  const phase = elevation < -6 ? "night" : elevation < 9 ? (morning ? "dawn" : "dusk") : "day";
  const night = phase === "night";
  return {
    season,
    phase,
    // Compress the arc into the open sky beside the text. The moon follows a decorative reverse arc.
    travel: Math.sin(hourAngle) * (night ? -1 : 1),
    lift: Math.max(0, night ? -elevation - 6 : elevation) / 73,
  };
}
