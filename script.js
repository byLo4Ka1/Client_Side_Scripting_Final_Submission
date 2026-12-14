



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
        const cityInfo = document.getElementById("cityInfo");
        const weatherInfo = document.getElementById("weatherInfo");
        const weeklyForecast = document.getElementById("weeklyForecast");
        const airQualityInfo = document.getElementById("airQualityInfo");

        cityInfo.innerHTML = "";
        weatherInfo.innerHTML = "";
        weeklyForecast.innerHTML = "";
        airQualityInfo.innerHTML = "";
        const imageUrl = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(cityName + " city")}&page_size=1`;

        const imageResponse = await fetch(imageUrl);

        if (!imageResponse.ok) {
            throw new Error("Failed to fetch city image");
        }

        const imageData = await imageResponse.json();
        cityInfo.innerHTML = "";
        
        
        
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${cityData.latitude}&longitude=${cityData.longitude}&hourly=temperature_2m,precipitation_probability,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Europe/Dublin`;
        
        const weatherResponse = await fetch(weatherUrl);
        if (!weatherResponse.ok) {
            throw new Error("Failed to fetch weather data");
        }
        const weatherData = await weatherResponse.json();
        
        const forecastDates = weatherData.daily.time;
        const maxTemperatures = weatherData.daily.temperature_2m_max;
        const minTemperatures = weatherData.daily.temperature_2m_min;
        const weatherCodes = weatherData.daily.weather_code;

        const temperature  = weatherData.hourly.temperature_2m[0];
        const precipitationProbability = weatherData.hourly.precipitation_probability[0];
        const windSpeed = weatherData.hourly.wind_speed_10m[0];

        
        const airQualityUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${cityData.latitude}&longitude=${cityData.longitude}&hourly=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone&timezone=Europe/Dublin`;
        const airQualityResponse = await fetch(airQualityUrl);
        if (!airQualityResponse.ok) {
            throw new Error("Failed to fetch air quality data");
        }
        const airQualityData = await airQualityResponse.json();

        const pm10 = airQualityData.hourly.pm10[0];
        const pm25 = airQualityData.hourly.pm2_5[0];
        const ozone = airQualityData.hourly.ozone[0];


        const weeklyTitle = document.createElement("h2");

        const cityDetails = document.createElement("p");
        const cityTitle = document.createElement("h2");

        const weatherTitle = document.createElement("h2");
        const weatherDetails = document.createElement("p");

        const airQualityTitle = document.createElement("h2");
        const airQualityDetails = document.createElement("p");


        weatherTitle.textContent = "Weather Forecast";

        const weatherDetailsContainer = document.createElement("div");
        weatherDetailsContainer.className = "weather-details";

        const temperatureCard = document.createElement("div");
        temperatureCard.className = "weather-card";

        const temperatureTitle = document.createElement("h3");
        temperatureTitle.textContent = "Temperature";

        const temperatureValue = document.createElement("p");
        temperatureValue.textContent = `${temperature}°C`;

        temperatureCard.appendChild(temperatureTitle);
        temperatureCard.appendChild(temperatureValue);

        const rainCard = document.createElement("div");
        rainCard.className = "weather-card";

        const rainTitle = document.createElement("h3");
        rainTitle.textContent = "Precipitation";

        const rainValue = document.createElement("p");
        rainValue.textContent = `${precipitationProbability}%`;

        rainCard.appendChild(rainTitle);
        rainCard.appendChild(rainValue);

        const windCard = document.createElement("div");
        windCard.className = "weather-card";

        const windTitle = document.createElement("h3");
        windTitle.textContent = "Wind Speed";

        const windValue = document.createElement("p");
        windValue.textContent = `${windSpeed} km/h`;

        windCard.appendChild(windTitle);
        windCard.appendChild(windValue);

        weatherDetailsContainer.appendChild(temperatureCard);
        weatherDetailsContainer.appendChild(rainCard);
        weatherDetailsContainer.appendChild(windCard);

        weatherInfo.appendChild(weatherTitle);
        weatherInfo.appendChild(weatherDetailsContainer);

        cityDetails.textContent = `Latitude: ${cityData.latitude}, Longitude: ${cityData.longitude}`;
        cityTitle.textContent = `City: ${cityData.name}, ${cityData.country}`;

        

        const cityImage = document.createElement("img");
        cityImage.src = imageData.results[0].thumbnail;

        cityImage.onerror = function() {
        cityImage.alt = "City image is unavailable";
        cityImage.style.display = "none";
        };

        cityImage.alt = `Photo of ${cityName}`;
        cityImage.style.width = "100%";
        cityImage.style.borderRadius = "8px";

        cityInfo.appendChild(cityTitle);
        cityInfo.appendChild(cityImage);
        const photoCredit = document.createElement("p");

        photoCredit.textContent = `Photo by ${imageData.results[0].creator} · ${imageData.results[0].license}`;

        photoCredit.style.fontSize = "11px";
        photoCredit.style.color = "#94a3b8";
        photoCredit.style.textAlign = "left";

        cityInfo.appendChild(photoCredit);
        cityInfo.appendChild(cityDetails);

        
        airQualityTitle.textContent = "Air Quality";

        const airDetailsContainer = document.createElement("div");
        airDetailsContainer.className = "air-quality-details";

        function createAirCard(title, value) {
            const card = document.createElement("div");
            card.className = "air-quality-card";

            const cardTitle = document.createElement("h3");
            cardTitle.textContent = title;

            const cardValue = document.createElement("p");
            cardValue.textContent = `${value} μg/m³`;

            card.appendChild(cardTitle);
            card.appendChild(cardValue);

            return card;
        }

        airDetailsContainer.appendChild(createAirCard("PM10", pm10));
        airDetailsContainer.appendChild(createAirCard("PM2.5", pm25));
        airDetailsContainer.appendChild(createAirCard("Ozone", ozone));

        airQualityInfo.appendChild(airQualityTitle);
        airQualityInfo.appendChild(airDetailsContainer);


        weeklyTitle.textContent = "7-Day Forecast";
        weeklyForecast.appendChild(weeklyTitle);
        for(let i = 0; i < forecastDates.length; i++) {

            const forecastDate = forecastDates[i];
            const maxTemp = maxTemperatures[i];
            const minTemp = minTemperatures[i];
            const weatherCode = weatherCodes[i];
            let weatherDescription;

            if (weatherCode === 0) {
                weatherDescription = "Clear sky ☀️";
            }
            else if (weatherCode === 1) {
                weatherDescription = "Mainly clear 🌤️";
            }
            else if (weatherCode === 2) {
                weatherDescription = "Partly cloudy ⛅";
            }
            else if (weatherCode === 3) {
                weatherDescription = "Overcast ☁️";
            }
            else if (weatherCode === 61) {
                weatherDescription = "Slight rain 🌧️";
            }
            else if (weatherCode === 45 || weatherCode === 48) {
                weatherDescription = "Fog 🌫️";
            }
            else if (weatherCode === 51 || weatherCode === 53 || weatherCode === 55) {
                weatherDescription = "Drizzle 🌦️";
            }
            else if (weatherCode === 63 || weatherCode === 65) {
                weatherDescription = "Rain 🌧️";
            }
            else if (weatherCode === 71 || weatherCode === 73 || weatherCode === 75) {
                weatherDescription = "Snow 🌨️";
            }
            else if (weatherCode === 80 || weatherCode === 81 || weatherCode === 82) {
                weatherDescription = "Rain showers 🌧️";
            }
            else if (weatherCode === 95) {
                weatherDescription = "Thunderstorm ⛈️";
            }
            else {
                weatherDescription = "Unknown weather";
            }

            const forecastItem = document.createElement("div");
            forecastItem.className = "forecast-item";
            const forecastTitle = document.createElement("h3");
            const forecastDetails = document.createElement("p");
            const weatherText = document.createElement("p");
            weatherText.textContent = weatherDescription;
            forecastDetails.textContent = `Max Temp: ${maxTemp}°C, Min Temp: ${minTemp}°C`
            forecastTitle.textContent = `Date: ${forecastDate}`;
            forecastItem.appendChild(forecastTitle);
            forecastItem.appendChild(weatherText);
            forecastItem.appendChild(forecastDetails);
            weeklyForecast.appendChild(forecastItem);
        }

        

        console.log(data);
        console.log(weatherData);
        console.log(airQualityData);
        console.log(imageData);

    } catch (error) {
        console.error("Error:", error);
        }

    });

})();