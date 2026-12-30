import React, { useEffect, useState } from "react";
import { CloudSun, RefreshCw } from "lucide-react";

const AHILYANAGAR_LAT = 19.0948;
const AHILYANAGAR_LON = 74.7384;

function getWeatherConditionText(code) {
  if (code === 0) return "Clear sky";
  if ([1, 2, 3].includes(code)) return "Partly cloudy / overcast";
  if ([45, 48].includes(code)) return "Fog / mist";
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return "Rain / showers";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";
  return `Weather code ${code}`;
}

function getWindDirection(deg) {
  if (typeof deg !== "number") return "N/A";
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(deg / 45) % 8];
}

export default function WeatherDashboard() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");

  const fetchWeather = async () => {
    setLoading(true);
    setError("");
    try {
      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${AHILYANAGAR_LAT}&longitude=${AHILYANAGAR_LON}` +
        "&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,visibility" +
        "&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset" +
        "&timezone=Asia%2FKolkata";

      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch weather data.");
      const data = await res.json();

      setWeather({
        temp: data.current?.temperature_2m,
        feelsLike: data.current?.apparent_temperature,
        humidity: data.current?.relative_humidity_2m,
        windSpeed: data.current?.wind_speed_10m,
        windDir: getWindDirection(data.current?.wind_direction_10m),
        precipitation: data.current?.precipitation,
        visibilityKm:
          typeof data.current?.visibility === "number"
            ? (data.current.visibility / 1000).toFixed(1)
            : "N/A",
        condition: getWeatherConditionText(data.current?.weather_code),
        minTemp: data.daily?.temperature_2m_min?.[0],
        maxTemp: data.daily?.temperature_2m_max?.[0],
        rainProb: data.daily?.precipitation_probability_max?.[0],
        sunrise: data.daily?.sunrise?.[0]?.split("T")?.[1] || "N/A",
        sunset: data.daily?.sunset?.[0]?.split("T")?.[1] || "N/A",
      });
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err.message || "Unable to load live weather.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  return (
    <section aria-labelledby="weather-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-14">
      <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="group flex items-center gap-3">
            <span className="emergency-icon-badge p-2.5 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/15 text-[#DC2626] shrink-0">
              <CloudSun className="w-6 h-6" aria-hidden="true" />
            </span>
            <div>
              <h2 id="weather-heading" className="text-xl font-bold text-[#1F2937]">
                Ahilyanagar Current Weather
              </h2>
              <p className="text-xs text-[#6B7280]">
                {lastUpdated ? `Last updated: ${lastUpdated}` : "Fetching live forecast..."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={fetchWeather}
            className="emergency-btn-outline inline-flex min-h-[40px] items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#FEF2F2] text-sm font-medium text-[#1F2937] cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Refresh</span>
          </button>
        </div>

        {loading && <p className="text-sm text-[#6B7280]">Loading live weather for Ahilyanagar...</p>}

        {!loading && error && (
          <div role="alert" className="p-4 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/30 text-sm text-[#B91C1C]">
            {error}
          </div>
        )}

        {!loading && !error && weather && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-sm">
            <div className="p-3.5 rounded-xl bg-[#FEF2F2]/60 border border-[#E5E7EB]">
              <div className="text-xs text-[#6B7280]">Temperature</div>
              <div className="text-xl font-extrabold text-[#1F2937] mt-0.5">{weather.temp} °C</div>
            </div>
            <div className="p-3.5 rounded-xl border border-[#E5E7EB]">
              <div className="text-xs text-[#6B7280]">Condition</div>
              <div className="font-semibold text-[#1F2937] mt-1">{weather.condition}</div>
            </div>
            <div className="p-3.5 rounded-xl border border-[#E5E7EB]">
              <div className="text-xs text-[#6B7280]">Feels Like</div>
              <div className="font-semibold text-[#1F2937] mt-1">{weather.feelsLike} °C</div>
            </div>
            <div className="p-3.5 rounded-xl border border-[#E5E7EB]">
              <div className="text-xs text-[#6B7280]">Min / Max</div>
              <div className="font-semibold text-[#1F2937] mt-1">
                {weather.minTemp} °C / {weather.maxTemp} °C
              </div>
            </div>
            <div className="p-3.5 rounded-xl border border-[#E5E7EB]">
              <div className="text-xs text-[#6B7280]">Humidity</div>
              <div className="font-semibold text-[#1F2937] mt-1">{weather.humidity}%</div>
            </div>
            <div className="p-3.5 rounded-xl border border-[#E5E7EB]">
              <div className="text-xs text-[#6B7280]">Wind</div>
              <div className="font-semibold text-[#1F2937] mt-1">
                {weather.windSpeed} km/h ({weather.windDir})
              </div>
            </div>
            <div className="p-3.5 rounded-xl border border-[#E5E7EB]">
              <div className="text-xs text-[#6B7280]">Rain Probability</div>
              <div className="font-semibold text-[#1F2937] mt-1">{weather.rainProb}%</div>
            </div>
            <div className="p-3.5 rounded-xl border border-[#E5E7EB]">
              <div className="text-xs text-[#6B7280]">Rainfall</div>
              <div className="font-semibold text-[#1F2937] mt-1">{weather.precipitation} mm</div>
            </div>
            <div className="p-3.5 rounded-xl border border-[#E5E7EB]">
              <div className="text-xs text-[#6B7280]">Visibility</div>
              <div className="font-semibold text-[#1F2937] mt-1">{weather.visibilityKm} km</div>
            </div>
            <div className="p-3.5 rounded-xl border border-[#E5E7EB]">
              <div className="text-xs text-[#6B7280]">Sunrise</div>
              <div className="font-semibold text-[#1F2937] mt-1">{weather.sunrise}</div>
            </div>
            <div className="p-3.5 rounded-xl border border-[#E5E7EB]">
              <div className="text-xs text-[#6B7280]">Sunset</div>
              <div className="font-semibold text-[#1F2937] mt-1">{weather.sunset}</div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}