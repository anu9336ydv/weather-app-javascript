const API =
  "https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=94c5cf49ed76fff76b028fac1d374638&units=matric";
const IMG_URL = "https://openweathermap.org/img/w/${data.weather[0].icon}.png";
const form = document.querySelector("form");
const search = document.querySelector("#search");
const weather = document.querySelector("#weather");

const getWeather = async (city) => {
  weather.innerHTML = `<h2> Loading... <h2>`;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=94c5cf49ed76fff76b028fac1d374638&units=matric`;
  const response = await fetch(url);
  const data = await response.json();
  return showWeather(data);
};

const showWeather = (data) => {
  if (data.cod == "404") {
    weather.innerHTML = `<h2> City Not Found <h2>`;
    return;
  }
  weather.innerHTML = `
        <div>
            <img src="https://openweathermap.org/img/w/${data.weather[0].icon}.png" alt="">
        </div>
        <div>
            <h2>${Math.round(data.main.temp-273)} ℃</h2>
            <h4> ${data.weather[0].main} </h4>
        </div>
    `;
};

form.addEventListener("submit", function (event) {
  getWeather(search.value);
  event.preventDefault();
});
