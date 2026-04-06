const apiKey = "a994e55bd074a6b19959a6325c0a695b";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const loading = document.getElementById("loading");
const weatherCard = document.getElementById("weatherCard");
const errorMessage = document.getElementById("errorMessage");

searchBtn.addEventListener("click", fetchWeather);

cityInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        fetchWeather();
    }
});

async function fetchWeather() {
    const city = cityInput.value.trim();

    if (!city) {
        showError("Enter a city name.");
        return;
    }

    hideAll();
    loading.classList.remove("hidden");

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        if (data.cod !== 200) {
            throw new Error("City not found");
        }

        displayWeather(data);

    } catch (error) {
        showError("City not found or API issue.");
    } finally {
        loading.classList.add("hidden");
    }
}

function displayWeather(data) {
    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temperature").innerText = `${data.main.temp}°C`;
    document.getElementById("description").innerText = data.weather[0].description;
    document.getElementById("humidity").innerText = `Humidity: ${data.main.humidity}%`;
    document.getElementById("wind").innerText = `Wind: ${data.wind.speed} m/s`;

    const iconCode = data.weather[0].icon;
    document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    weatherCard.classList.remove("hidden");
}

function showError(message) {
    errorMessage.innerText = message;
    errorMessage.classList.remove("hidden");
}

function hideAll() {
    errorMessage.classList.add("hidden");
    weatherCard.classList.add("hidden");
}