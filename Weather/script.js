const apiKey = "eb92d56617434aac960232604252810";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherContainer = document.getElementById("weatherContainer");
const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city !== "") {
    getWeather(city);
  }
});

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3&aqi=no&alerts=no`
    );
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    weatherContainer.innerHTML = `<p style="color:#ff77b7;">${error.message}</p>`;
  }
}

function displayWeather(data) {
  weatherContainer.innerHTML = "";
  data.forecast.forecastday.forEach((day) => {
    const date = new Date(day.date);
    const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <h3>${dayName}</h3>
      <img src="https:${day.day.condition.icon}" alt="Weather Icon">
      <p>${day.day.condition.text}</p>
      <p>Temp: ${day.day.avgtemp_c}°C</p>
      <p>Humidity: ${day.day.avghumidity}%</p>
    `;
    weatherContainer.appendChild(card);
  });
}






