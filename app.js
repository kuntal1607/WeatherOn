const API_KEY = "26d09ed2c85d40d9eabe4d3f0b27f363";

const searchBtn = document.getElementById("search_btn");
const cityInput = document.getElementById("city_input");
const weatherInfo = document.getElementById("weather-info");
const errorMessage = document.getElementById("error-message");
const loading = document.getElementById("loading");
const errorText = document.getElementById("error-text");

const cityName = document.getElementById("city_name");
const weatherIcon = document.getElementById("weather-icon");
const temp = document.getElementById("temperature");
const desc = document.getElementById("details");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const forecastGrid = document.getElementById("forecast-grid");

searchBtn.addEventListener("click", handleSearch);
cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        handleSearch();
    }
});

function handleSearch() {
    const cityValue = cityInput.value.trim();
    if (!cityValue) {
        displayError("Please enter a city name before searching.");
        return;
    }
    getWeatherData(cityValue, null, null);
}

// ADVANCED LEVEL-UP: Built-in Browser Location Detector
function initGeoLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                getWeatherData(null, lat, lon);
            },
            () => {
                getWeatherData("Mumbai", null, null);
            }
        );
    } else {
        getWeatherData("Mumbai", null, null);
    }
}

async function getWeatherData(city, lat, lon) {
    let currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?appid=${API_KEY}&units=metric`;
    let forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?appid=${API_KEY}&units=metric`;

    if (city) {
        currentWeatherUrl += `&q=${encodeURIComponent(city)}`;
        forecastUrl += `&q=${encodeURIComponent(city)}`;
    } else if (lat && lon) {
        currentWeatherUrl += `&lat=${lat}&lon=${lon}`;
        forecastUrl += `&lat=${lat}&lon=${lon}`;
    }

    resetUI();
    loading.classList.remove("hidden");
    
    try {
        // ADVANCED LEVEL-UP: Run concurrent asynchronous operations in parallel paths
        const [weatherRes, forecastRes] = await Promise.all([
            fetch(currentWeatherUrl),
            fetch(forecastUrl)
        ]);

        if (!weatherRes.ok || !forecastRes.ok) {
            throw new Error("Location not found or network threshold initialization error.");
        }

        const weatherData = await weatherRes.json();
        const forecastData = await forecastRes.json();

        renderWeatherDetails(weatherData);
        renderForecastDetails(forecastData);
    }
    catch (err) {
        displayError(err.message);
    }
    finally {
        loading.classList.add("hidden");
    }
}

function renderWeatherDetails(data) {
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    temp.textContent = `${Math.round(data.main.temp)}°C`;
    desc.textContent = data.weather[0].description;
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${data.wind.speed} m/s`;

    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    const weatherCondition = data.weather[0].main.toLowerCase();
    updateToBackgroundTheme(weatherCondition);

    weatherInfo.classList.remove('hidden');
}

// ADVANCED LEVEL-UP: Data aggregation filtering loop
function renderForecastDetails(data) {
    forecastGrid.innerHTML = "";
    
    // Filter out data packets to take exactly one reading per day (e.g., every 24 hours / 8 steps)
    const dailyData = data.list.filter((item, index) => index % 8 === 0);

    dailyData.forEach(item => {
        const date = new Date(item.dt * 1000);
        const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
        
        const forecastItem = document.createElement("div");
        forecastItem.classList.add("forecast-item");
        
        forecastItem.innerHTML = `
            <div class="day">${dayName}</div>
            <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png" alt="icon">
            <div class="temp">${Math.round(item.main.temp)}°C</div>
        `;
        
        forecastGrid.appendChild(forecastItem);
    });
}

function updateToBackgroundTheme(condition) {
    document.body.className = "";
    if (condition.includes('clear')) {
        document.body.classList.add('clear-theme');
    } else if (condition.includes('rain') || condition.includes('drizzle') || condition.includes('thunderstorm')) {
        document.body.classList.add('rain-theme');
    } else if (condition.includes('cloud')) {
        document.body.classList.add('cloud-theme');
    } else if (condition.includes('snow')) {
        document.body.classList.add("snow-theme");
    } else {
        document.body.classList.add("default-theme");
    }
}

function displayError(message) {
    errorText.textContent = message;
    errorMessage.classList.remove('hidden');
}

function resetUI() {
    errorMessage.classList.add('hidden');
}

// TRIGGER INITIAL DEPLOYMENT CAPABILITY ON LOAD
window.addEventListener("DOMContentLoaded", initGeoLocation);