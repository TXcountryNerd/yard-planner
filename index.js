const URL = "https://api.open-meteo.com/v1/forecast?latitude=30.2&longitude=-95.4&daily=precipitation_probability_max,temperature_2m_max,windspeed_10m_max&forecast_days=7&timezone=America/Chicago&temperature_unit=fahrenheit";

function recommend(precipProb, tempMax) {
  if (precipProb > 50) return "Don't mow — rain likely";
  if (tempMax > 95) return "Mow early morning only — heat";
  return "Good day to mow";
}

async function main() {
  const response = await fetch(URL);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`);
  }
  const { daily } = await response.json();
  const { time, temperature_2m_max, precipitation_probability_max, windspeed_10m_max } = daily;

  for (let i = 0; i < time.length; i++) {
    const date = time[i];
    const tempMax = temperature_2m_max[i];
    const precipProb = precipitation_probability_max[i];
    const windMax = windspeed_10m_max[i];

    console.log(
      `${date}: ${recommend(precipProb, tempMax)} ` +
      `(temp max: ${tempMax}°F, precip: ${precipProb}%, wind: ${windMax} mph)`
    );
  }
}

main().catch((err) => {
  console.error("Failed to fetch forecast:", err.message);
  process.exit(1);
});
