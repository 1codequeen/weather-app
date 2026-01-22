import React, { useState } from "react";
import axios from "axios";

export default function Weather() {
  const [city, setCity] = useState("");
  const [temp, setTemp] = useState(null);
  const [desc, setDesc] = useState(null);
  const [humid, setHumid] = useState(null);
  const [wind, setWind] = useState(null);

  function showInfo(response) {
    setTemp(response.data.main.temp);
    setDesc(response.data.weather[0].description);
    setHumid(response.data.main.humidity);
    setWind(response.data.wind.speed);
  }

  function handleSubmit(event) {
    event.preventDefault();

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=49b631c45785fe73d2a88477803dea22&units=metric`;
    axios.get(url).then(showInfo);
  }

  function updateCity(event) {
    setCity(event.target.value);
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="search"
          onChange={updateCity}
          placeholder="Type your city"
        />
        <input type="submit" value="Search" />
      </form>

      {temp !== null && (
        <ul>
          <li>Temperature: {temp}°C</li>
          <li>Wind Speed: {wind} km/h</li>
          <li>Humidity: {humid}%</li>
          <li>Description: {desc}</li>
        </ul>
      )}
    </div>
  );
}
