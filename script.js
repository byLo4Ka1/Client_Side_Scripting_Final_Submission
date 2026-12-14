



(function(){

    const form = document.getElementById('searchForm');


    form.addEventListener('submit', async function(event) {

        event.preventDefault();
        const cityName = document.getElementById("city").value.trim();
        
        if(!cityName){
            alert("Please enter a city name.");
            return;
        }
        const city = encodeURIComponent(cityName);
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=10&language=en&format=json`;
        try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Failed to fetch city data");
        }

        const data = await response.json();
        const cityData = data.results[0];


        if (!cityData) {
            alert("City not found. Please try again.");
            return;
        }

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${cityData.latitude}&longitude=${cityData.longitude}&hourly=temperature_2m,precipitation_probability,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Europe/Dublin`;
        
        const weatherResponse = await fetch(weatherUrl);
        if (!weatherResponse.ok) {
            throw new Error("Failed to fetch weather data");
        }
        const weatherData = await weatherResponse.json();
        const temperature  = weatherData.hourly.temperature_2m[0];
        const precipitationProbability = weatherData.hourly.precipitation_probability[0];
        const windSpeed = weatherData.hourly.wind_speed_10m[0];


        const cityInfo = document.getElementById("cityInfo");
        const weatherInfo = document.getElementById("weatherInfo");
        weatherInfo.innerHTML = "";
        cityInfo.innerHTML = "";

        const p = document.createElement("p");
        const h2 = document.createElement("h2");

        const weatherTitle = document.createElement("h2");
        const weatherDetails = document.createElement("p");

        weatherTitle.textContent  = "Weather Forecast";
        weatherDetails.textContent = `Temperature: ${temperature}°C Precipitation Probability: ${precipitationProbability}% Wind Speed: ${windSpeed} km/h`;
            
        weatherInfo.appendChild(weatherTitle);
        weatherInfo.appendChild(weatherDetails);

        p.textContent = `Latitude: ${cityData.latitude}, Longitude: ${cityData.longitude}`;
        h2.textContent = `City: ${cityData.name}, ${cityData.country}`;
        cityInfo.appendChild(h2);
        cityInfo.appendChild(p);

        console.log(data);
        console.log(weatherData);

    } catch (error) {
        console.error("Error:", error);
        }

    });

})();