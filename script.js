const apiKey ="50ecb203b6eb5e9a3bf5219efcd159ea" ;

const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("cityInput");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    getWeather(city);
});

async function getWeather(city) {
    try {
        document.getElementById("city-name").textContent = "Loading...";
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        if (data.cod !== 200) {
            alert("City not found");
            return;
        }

        document.getElementById("city-name").textContent = data.name;
        document.getElementById("temperature").textContent =
            `Temperature: ${data.main.temp} °C`;

    
           let weatherType = data.weather[0].main;
           changeBackground(weatherType);
           let emoji = "☁️";

              if(weatherType === "Clear") emoji = "☀️";
              if(weatherType === "Rain") emoji = "🌧️";
              if(weatherType === "Clouds") emoji = "☁️";
              if(weatherType === "Thunderstorm") emoji = "⛈️";

document.getElementById("weather").textContent =
`Weather: ${emoji} ${weatherType}`; 

        document.getElementById("humidity").textContent =
            `Humidity: ${data.main.humidity} %`;
            document.getElementById("feels-like").textContent =
`Feels Like: ${data.main.feels_like} °C`;

document.getElementById("wind").textContent =
`Wind Speed: ${data.wind.speed} m/s`;

document.getElementById("pressure").textContent =
`Pressure: ${data.main.pressure} hPa`;

    } catch (error) {
        alert("Error fetching weather data");
    }
}
cityInput.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        searchBtn.click();
    }
});
function changeBackground(weather){

    const bg = document.getElementById("weather-bg");

    bg.className = "";
    document.getElementById("clouds").innerHTML = "";

    if(weather === "Clear"){
        bg.classList.add("sunny");
        createSun();
    }

    else if(weather === "Clouds"){
        bg.classList.add("cloudy");
        createClouds();
    }

    else if(weather === "Rain" || weather === "Drizzle"){
        bg.classList.add("rainy");
        createRain();
    }

    else if(weather === "Snow"){
        bg.classList.add("snowy");
    }
}
function createClouds(){

    const clouds = document.getElementById("clouds");

    clouds.innerHTML = "";

    for(let i=0;i<10;i++){

        const cloud = document.createElement("div");

        cloud.classList.add("cloud");

        cloud.innerHTML = "☁️";

        cloud.style.top = Math.random()*80 + "%";

        cloud.style.left = Math.random()*100 + "%";

        cloud.style.animationDuration =
            (20 + Math.random()*15) + "s";

        clouds.appendChild(cloud);
    }
}
function createRain(){

    const clouds = document.getElementById("clouds");

    clouds.innerHTML = "";

    for(let i=0;i<100;i++){

        const drop = document.createElement("div");

        drop.classList.add("rain-drop");

        drop.style.left = Math.random()*100 + "%";

        drop.style.animationDuration =
            (0.5 + Math.random()) + "s";

        drop.style.animationDelay =
            Math.random()*2 + "s";

        clouds.appendChild(drop);
    }
}
function createSun(){

    const clouds = document.getElementById("clouds");

    clouds.innerHTML = "";

    const sun = document.createElement("div");

    sun.classList.add("sun");

    sun.innerHTML = "☀️";

    clouds.appendChild(sun);
}