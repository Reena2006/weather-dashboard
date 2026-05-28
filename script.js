const cityInput = document.getElementById("city-input");

const searchBtn = document.getElementById("search-btn");

const cityName = document.getElementById("city-name");

const temperature = document.getElementById("temperature");

const humidity = document.getElementById("humidity");

const windSpeed = document.getElementById("wind-speed");

const weatherCondition = document.getElementById("weather-condition");

const weatherIcon = document.getElementById("weather-icon");

const errorMessage = document.getElementById("error-message");

/* API KEY */

const apiKey = "d876635fa69826e276932069ab806329";

/* FETCH WEATHER */

async function getWeather(city){

    try{

        errorMessage.textContent = "";

        const response = await fetch(

            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

        );

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        /* JSON DATA */

        cityName.textContent = data.name;

        temperature.textContent =
            `Temperature: ${data.main.temp} °C`;

        humidity.textContent =
            `Humidity: ${data.main.humidity}%`;

        windSpeed.textContent =
            `Wind Speed: ${data.wind.speed} km/h`;

        weatherCondition.textContent =
            `Condition: ${data.weather[0].main}`;

        weatherIcon.src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    }

    catch(error){

        errorMessage.textContent =
            error.message;

    }

}

/* BUTTON CLICK */

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if(city !== ""){
        getWeather(city);
    }

});

/* ENTER KEY SUPPORT */

cityInput.addEventListener("keypress", (e) => {

    if(e.key === "Enter"){

        const city = cityInput.value.trim();

        if(city !== ""){
            getWeather(city);
        }

    }

});
