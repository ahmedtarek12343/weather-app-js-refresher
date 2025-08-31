const popUp = document.querySelector(".popup");
const popUpMsg = document.querySelector(".popup-message");
const form = document.getElementById("weather-form");
const spinner = document.querySelector(".spinner");
const countryName = document.getElementById("country-name");
const countryDate = document.getElementById("country-date");
const currentWeather = document.getElementById("current-weather-icon");
const countryTemprature = document.getElementById("country-temprature");
const countryStatus = document.getElementById("country-status");
const humidityLevel = document.getElementById("humidity-level");
const forecastContainer = document.getElementById("forecast-container");
const windRate = document.getElementById("wind-rate");
const Key = "042fe69de0dad30d8d7dd133c4ef531b";
const resultContainer = document.querySelector(".result-container");

async function fetchWeather(city) {
  resultContainer.classList.remove("active");
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${Key}&units=metric`;
  const response = await fetch(url);
  if (!response.ok) {
    switch (response.status) {
      case 404:
        showMessage("No Country Found!");
        break;
      case 400:
        showMessage("Please Enter a country");
    }
    spinner.classList.remove("active");
    return;
  }
  const data = await response.json();
  spinner.classList.remove("active");
  resultContainer.classList.add("active");
  console.log(data);
  setData(data);
}

async function fetchForecast(city) {
  resultContainer.classList.remove("active");
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${Key}&units=metric`;
  const response = await fetch(url);
  if (!response.ok) {
    switch (response.status) {
      case 404:
        showMessage("No Country Found!");
        break;
      case 400:
        showMessage("Please Enter a country");
    }
    spinner.classList.remove("active");
    return;
  }
  const data = await response.json();
  spinner.classList.remove("active");
  resultContainer.classList.add("active");
  getOneTempPerDay(data);
}

const showMessage = function (message) {
  popUp.classList.add("active");
  setTimeout(() => {
    popUp.classList.remove("active");
  }, 1500);
  popUpMsg.textContent = message;
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputCity = document.getElementById("weather-input").value;
  spinner.classList.add("active");
  fetchWeather(inputCity);
  fetchForecast(inputCity);
});

const setData = function (data) {
  const { name } = data;
  countryName.textContent = name;
  const date = new Date();
  const day = date.toDateString();
  console.log(day);
  countryDate.textContent = `${day.slice(0, 3)}, ${day.slice(
    8,
    10
  )} ${day.slice(4, 7)}`;
  const iconCode = data.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  currentWeather.src = iconUrl;
  countryTemprature.textContent = `${data.main.temp} °C`;
  countryStatus.textContent = data.weather[0].main;
  humidityLevel.textContent = `${data.main.humidity}%`;
  windRate.textContent = `${data.wind.speed} M/s`;
};

function getOneTempPerDay(weatherData) {
  const dailyTemps = {};
  forecastContainer.innerHTML = "";
  weatherData.list.forEach((item) => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!dailyTemps[date]) {
      dailyTemps[date] = {
        date: date,
        temp: item.main.temp,
        weather: item.weather[0].main,
        timestamp: item.dt,
      };
      const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`;
      const html = `
      <div class="forecast-item">
          <p class="forecast-date">${date.slice(4, 7)} ${date.slice(8, 10)}</p>
          <img
            src="${iconUrl}"
            alt="weather-icon"
            class="forecast-img"
          />
          <p class="forecast-temprature">${item.weather[0].main}</p>
        </div>`;

      forecastContainer.insertAdjacentHTML("beforeend", html);
    }
  });
}
