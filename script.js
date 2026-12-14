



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
        cityInfo.innerHTML = "";
        
        
        
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${cityData.latitude}&longitude=${cityData.longitude}&hourly=temperature_2m,precipitation_probability,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Europe/Dublin`;
        
        const weatherResponse = await fetch(weatherUrl);
        if (!weatherResponse.ok) {
            throw new Error("Failed to fetch weather data");
        }
        const weatherData = await weatherResponse.json();
        const weatherInfo = document.getElementById("weatherInfo");
        weatherInfo.innerHTML = "";


        const forecastDates = weatherData.daily.time;
        const maxTemperatures = weatherData.daily.temperature_2m_max;
        const minTemperatures = weatherData.daily.temperature_2m_min;

        const temperature  = weatherData.hourly.temperature_2m[0];
        const precipitationProbability = weatherData.hourly.precipitation_probability[0];
        const windSpeed = weatherData.hourly.wind_speed_10m[0];

        
        const airQualityUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${cityData.latitude}&longitude=${cityData.longitude}&hourly=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone&timezone=Europe/Dublin`;
        const airQualityResponse = await fetch(airQualityUrl);
        if (!airQualityResponse.ok) {
            throw new Error("Failed to fetch air quality data");
        }
        const airQualityData = await airQualityResponse.json();
        const airQualityInfo = document.getElementById("airQualityInfo");
        airQualityInfo.innerHTML = "";

        const pm10 = airQualityData.hourly.pm10[0];
        const pm25 = airQualityData.hourly.pm2_5[0];
        const ozone = airQualityData.hourly.ozone[0];



        const cityDetails = document.createElement("p");
        const cityTitle = document.createElement("h2");

        const weatherTitle = document.createElement("h2");
        const weatherDetails = document.createElement("p");

        const airQualityTitle = document.createElement("h2");
        const airQualityDetails = document.createElement("p");


        weatherTitle.textContent  = "Weather Forecast";
        weatherDetails.textContent = `Temperature: ${temperature}°C Precipitation Probability: ${precipitationProbability}% Wind Speed: ${windSpeed} km/h`;
            
        weatherInfo.appendChild(weatherTitle);
        weatherInfo.appendChild(weatherDetails);

        cityDetails.textContent = `Latitude: ${cityData.latitude}, Longitude: ${cityData.longitude}`;
        cityTitle.textContent = `City: ${cityData.name}, ${cityData.country}`;

        cityInfo.appendChild(cityTitle);
        cityInfo.appendChild(cityDetails);

        airQualityTitle.textContent = "Air Quality";
        airQualityDetails.textContent = `PM10: ${pm10} μg/m³, PM2.5: ${pm25} μg/m³, Ozone: ${ozone} μg/m³`;
        airQualityInfo.appendChild(airQualityTitle);
        airQualityInfo.appendChild(airQualityDetails);

        console.log(data);
        console.log(weatherData);
        console.log(airQualityData);

    } catch (error) {
        console.error("Error:", error);
        }

    });

})();