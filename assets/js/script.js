const weather_location = document.querySelector('.weather-location');
const weather_dt = document.querySelector('.weather-date-time');
const checking_weather = document.querySelector('.checking-weather');
const weather_icon = document.querySelector('.weather-icon');
const weather_temp = document.querySelector('.weather-temp');
const min_temp = document.querySelector('.min-temp');
const max_temp = document.querySelector('.max-temp');
const weather_feels_like = document.querySelector('.weather-feels-like');
const weather_humidity = document.querySelector('.weather-humidity');
const weather_wind = document.querySelector('.weather-wind');
const weather_pressure = document.querySelector('.weather-pressure');

const searchForm = document.querySelector('.weather-search');

let city = "islamabad";

// to get the actual country name 
const getCountryName = (code) => {
    return new Intl.DisplayNames('en', { type: 'region' }).of(code);
}

// to get the actual time 
const getDateTime = (dt) => {
    let currDate = new Date(dt * 1000);
    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
    };
    return new Intl.DateTimeFormat('en-US', options).format(currDate);
};

const fetchData = async () => {
    try {
        // const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&APPID=`;
        const url = `/api/weather?city=${city}`;

        const response = await fetch(url);
        const data = await response.json();
        console.log(data);
        if (!response.ok) {
            throw new Error(data.message || 'City not found');
        }

        // extracting important info 
        const { main, name, weather, wind, sys, dt, } = data;

        // convert the country abbreviation to country name
        const country = getCountryName(sys.country);

        // showing the data on UI
        weather_location.textContent = `${name}, ${country}`;
        weather_dt.textContent = getDateTime(dt);
        checking_weather.textContent = weather[0].main;
        weather_icon.innerHTML = `<img src="https://openweathermap.org/img/wn/${weather[0].icon}@4x.png" />`;
        weather_temp.innerHTML = `${main.temp.toFixed()}&#176C`;
        min_temp.innerHTML = `Min: ${main.temp_min.toFixed()}&#176C`;
        max_temp.innerHTML = `Max: ${main.temp_max.toFixed()}&#176C`;
        weather_feels_like.innerHTML = `${main.feels_like.toFixed(1)}&#176C`;
        weather_humidity.innerHTML = `${main.humidity}%`;
        weather_wind.innerHTML = `${wind.speed} m/s`;
        weather_pressure.innerHTML = `${main.pressure} hPa`;

    } catch (error) {
        alert('Error: ' + error.message);
    }
};

// search functionality
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let cityName = document.querySelector('.search-city');
    city = cityName.value;
    cityName.value = "";
    fetchData();
});

document.addEventListener('DOMContentLoaded', fetchData);
