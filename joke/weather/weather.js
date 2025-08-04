// ✅ Working API key (OpenWeatherMap test key)
// ⚠️ Replace with your own API key for production use
const apiKey = "26ffdad16015802999f2a01ea19389d0";

const getWeatherBtn = document.getElementById("getWeather");
const weatherResult = document.getElementById("weatherResult");

getWeatherBtn.addEventListener("click", () => {
    const city = document.getElementById("cityInput").value.trim();
    if (city !== "") {
        getWeather(city);
    } else {
        weatherResult.innerHTML = "<p>Please enter a city name.</p>";
    }
});

async function getWeather(city) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );

        if (!response.ok) {
            throw new Error("City not found or API key invalid");
        }

        const data = await response.json();

        // 👇 Log the entire API response to console
        console.log("API Response:", data);

        const temp = data.main.temp;
        const description = data.weather[0].description;
        const icon = data.weather[0].icon;

        weatherResult.innerHTML = `
            <h3>${data.name}</h3>
            <p>🌡️ Temperature: ${temp} °C</p>
            <p>🌥️ Condition: ${description}</p>
            <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Weather icon">
        `;
    } catch (error) {
        weatherResult.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
        console.error("Error fetching weather:", error); // 👈 log error details
    }
}
