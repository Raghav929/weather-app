import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(
        `http://api.weatherapi.com/v1/current.json?key=177569d0fa0241ff94574535251501&q=${city}&aqi=no`
      );
      if (!res.ok) throw new Error("City not found");
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="m-auto mt-[8%] bg-cover bg-center w-[400px] h-[500px] bg-gray-50 rounded-2xl">
      <div className="p-6 text-center">
        <h1 className="text-3xl font-bold">Weather App</h1>
        <input
          placeholder="Enter city name"
          className="border p-2 mt-5 w-[250px] rounded-2xl border-gray-300"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button
          className="ml-2 p-2 bg-blue-500 text-white rounded-xl w-[80px]"
          onClick={fetchWeather}
        >
          Search
        </button>

        {loading && <p>Loading...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>

   {weather && (
        <div className="w-[350px] bg-white rounded-2xl shadow-xl border border-gray-200 p-6 text-center m-auto">
 
          <h2 className="text-2xl font-semibold text-gray-800">
            {weather.location.name}, {weather.location.country}
          </h2>

          <h1 className="text-6xl font-bold mt-4 text-gray-900">
            {Math.round(weather.current.temp_c)}°C
          </h1>

        
          <img
            src={weather.current.condition.icon}
            alt={weather.current.condition.text}
            className="mx-auto mt-4 w-24 h-24"
          />

          <p className="text-lg text-gray-700 mt-3">
            {weather.current.condition.text}
          </p>

        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
