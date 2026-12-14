



(function(){

    //Using Async function to get API and also checking for server ressponse

    async function getWeatherData(latitude,longitude,timezone)
    {
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,precipitation_probability,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=${timezone}`;

        const response = await fetch(weatherUrl);

        //checking for server response

        if (!response.ok) {
            throw new Error("Failed to fetch weather data");
        }

        const weatherData = await response.json();

        return weatherData;    
    }

    //Function finised


    //Using Async function to get API and also checking for server ressponse again for AIRQUALITY now

    async function getAirQualityData(latitude, longitude, timezone)
    {
        const airQualityUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&current=us_aqi,pm2_5,pm10,ozone&hourly=pm2_5,pm10,ozone&timezone=${timezone}`;        
        //Checking for server response

        const airQualityResponse = await fetch(airQualityUrl);
        if (!airQualityResponse.ok) {
            throw new Error("Failed to fetch air quality data");
        }
        const airQualityData = await airQualityResponse.json();

        return airQualityData;
    }

    //Function finished

    //Using Async function to get API and also checking for server ressponse again for city image 

    async function getCityImage(cityName) {

        //Variable imageData to use it for try catch to check if the imageData has a picture of City We enter

       let imageData = null;

        try {
            const imageUrl = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(cityName + " city")}&page_size=1`;

            const imageResponse = await fetch(imageUrl);

            if (!imageResponse.ok) {
                throw new Error("Failed to fetch city image");
            }

            imageData = await imageResponse.json();

            if (!imageData.results || imageData.results.length === 0) {
            console.log("No city image found");
            }

        } catch (imageError) {
            console.log("City image could not be loaded:", imageError);
        }
        return imageData;
    //Checking is finished here
    }





    const form = document.getElementById('searchForm');

    //Declaring searchButton to disable it when we click on it to avoid multiple clicks and server overload

    const searchButton = form.querySelector('button[type="submit"]');


    form.addEventListener('submit', async function(event) {

        event.preventDefault();
        searchButton.disabled = true;

        //Declaring label from html, checking for not empty space also: 

        const cityName = document.getElementById("city").value.trim();
        
        if(!cityName){
            alert("Please enter a city name.");
            searchButton.disabled = false;
            return;
        }

        //Finishing checking!

        //Connecting first API Open-meteo and putting dynamic city

        const city = encodeURIComponent(cityName);
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=10&language=en&format=json`;

        //Checking the server with url for respond try and catch function
        try {

        //Waiting response from Server using await and fetch 

        const response = await fetch(url);

        //Checking if we can use the server data, if response is true

        if (!response.ok) {
            throw new Error("Failed to fetch city data");
        }

        //Using await and response.json() to change the JSON to JavaScript 

        const data = await response.json();

        //Taking the First result from array data basically Recreated JSON to JavaScript

        const cityData = data.results?.[0];

        //Checking for none empty City Data

        if (!cityData) {
            alert("City not found. Please try again.");
            return;
        }

        //Using getElementById to get all containers from HTML as: CityInfo, WeatherInfo and etc..

        const cityInfo = document.getElementById("cityInfo");
        const weatherInfo = document.getElementById("weatherInfo");
        const weeklyForecast = document.getElementById("weeklyForecast");
        const airQualityInfo = document.getElementById("airQualityInfo");

        //using InnerHTML to clear all data after entering another city 

        cityInfo.innerHTML = "";
        weatherInfo.innerHTML = "";
        weeklyForecast.innerHTML = "";
        airQualityInfo.innerHTML = "";
        
        
        //Using function to get data 
        
        const weatherData = await getWeatherData(
            cityData.latitude,
            cityData.longitude,
            cityData.timezone
        );
        

        //Creating constants of Wether Data to use it in container

        const forecastDates = weatherData.daily.time;
        const maxTemperatures = weatherData.daily.temperature_2m_max;
        const minTemperatures = weatherData.daily.temperature_2m_min;
        const weatherCodes = weatherData.daily.weather_code;

        const temperature  = weatherData.hourly.temperature_2m[0];
        const precipitationProbability = weatherData.hourly.precipitation_probability[0];
        const windSpeed = weatherData.hourly.wind_speed_10m[0];

        //Weather Data declating finished

        //Using function to get Air Quality Data

        const airQualityData = await getAirQualityData(
            cityData.latitude,
            cityData.longitude,
            cityData.timezone
        );
        
        //Finished getting Air Quality Data
        

        //Using function to get City Image Data

        const imageData = await getCityImage(cityName);

        //Finished getting City Image Data


        //Declaring constants for airQuality Data

        const pm10 = airQualityData.current.pm10;
        const pm25 = airQualityData.current.pm2_5;
        const ozone = airQualityData.current.ozone;
        const usAqi = airQualityData.current.us_aqi;

        //Declaration for Air Quality finished

        const weeklyTitle = document.createElement("h2");

        //Creating elements for first container city

        const cityDetails = document.createElement("p");
        const cityTitle = document.createElement("h2");

        //Finished

        //Adding Title and Details

        cityDetails.textContent = `Latitude: ${cityData.latitude}, Longitude: ${cityData.longitude}`;
        cityTitle.textContent = `City: ${cityData.name}, ${cityData.country}`;

        //Finished

        //Append our Data to main container in html

        cityInfo.appendChild(cityTitle);
        cityInfo.appendChild(cityDetails);

        //Finished

        //Creating element for second container weather

        const weatherTitle = document.createElement("h2");
        //Finished

        //Creating elements for third container AirQuality

        const airQualityTitle = document.createElement("h2");

        //Finished

        //Giving name title for Weather container throuhg .TextContent
        
        weatherTitle.textContent = "Weather Forecast";

        //Creating Main container for the Weather Forecast  (weatherDetailsContainer)

        const weatherDetailsContainer = document.createElement("div");
        weatherDetailsContainer.className = "weather-details";

        //First is Temperature Card (also using container where we put our title and paragraph)

        const temperatureCard = document.createElement("div");
        temperatureCard.className = "weather-card";

        const temperatureTitle = document.createElement("h3");
        temperatureTitle.textContent = "Temperature";

        const temperatureValue = document.createElement("p");
        temperatureValue.textContent = `${temperature}°C`;

        temperatureCard.appendChild(temperatureTitle);
        temperatureCard.appendChild(temperatureValue);

        //Finished Declaring Temparute Card

        //Second is Rain Card (same, using container where we put our title and paragraph)

        const rainCard = document.createElement("div");
        rainCard.className = "weather-card";

        const rainTitle = document.createElement("h3");
        rainTitle.textContent = "Precipitation";

        const rainValue = document.createElement("p");
        rainValue.textContent = `${precipitationProbability}%`;

        rainCard.appendChild(rainTitle);
        rainCard.appendChild(rainValue);

        //Finished Declaring Rain Card

        //Third is Wind Card (same, using container where we put our title and paragraph)

        const windCard = document.createElement("div");
        windCard.className = "weather-card";

        const windTitle = document.createElement("h3");
        windTitle.textContent = "Wind Speed";

        const windValue = document.createElement("p");
        windValue.textContent = `${windSpeed} km/h`;

        windCard.appendChild(windTitle);
        windCard.appendChild(windValue);

        //Finished Declaring Wind Card

        //Appending all our Cards we created to main Containe

        weatherDetailsContainer.appendChild(temperatureCard);
        weatherDetailsContainer.appendChild(rainCard);
        weatherDetailsContainer.appendChild(windCard);

        //Finished Appending

        //Appending all info we done to the html container now

        weatherInfo.appendChild(weatherTitle);
        weatherInfo.appendChild(weatherDetailsContainer);

        //Finsihed

        
        //Checking if Image exists

      if (imageData && imageData.results && imageData.results.length > 0) {

        const cityImage = document.createElement("img");
        const photoCredit = document.createElement("p");
        cityImage.src = imageData.results[0].thumbnail;

        //The function .onerror is used to check if image is available if image is available this part of code is being skipped

        cityImage.onerror = function() {
            cityImage.alt = "City image is unavailable";
            cityImage.style.display = "none";
            photoCredit.style.display = "none";
        };

        //Appending the photo to CityInfo Container

        cityImage.alt = `Photo of ${cityName}`;
        cityImage.style.width = "100%";
        cityImage.style.borderRadius = "8px";

        cityInfo.appendChild(cityImage);

        //License info about photo cause of author rules

        photoCredit.textContent = `Photo by ${imageData.results[0].creator} · ${imageData.results[0].license}`;

        photoCredit.style.fontSize = "11px";
        photoCredit.style.color = "#94a3b8";
        photoCredit.style.textAlign = "left";

        cityInfo.appendChild(photoCredit);

    } 
    else 
        {
    console.log("No city image found");
}

        //Title for Air Quality
        
        airQualityTitle.textContent = "Air Quality";

        //Creating container and class inside for a function to create cards

        const airDetailsContainer = document.createElement("div");
        airDetailsContainer.className = "air-quality-details";

        function createAirCard(title, value) {
            const card = document.createElement("div");
            card.className = "air-quality-card";

            const cardTitle = document.createElement("h3");
            cardTitle.textContent = title;

            const cardValue = document.createElement("p");
            if (title === "US AQI") {
                cardValue.textContent = value;
            } 
            else {
                cardValue.textContent = `${value} μg/m³`;
            }
            card.appendChild(cardTitle);
            card.appendChild(cardValue);

            return card;
        }

        //Appending all this cards with our data using our function Create Air Card

        airDetailsContainer.appendChild(createAirCard("PM10", pm10));
        airDetailsContainer.appendChild(createAirCard("PM2.5", pm25));
        airDetailsContainer.appendChild(createAirCard("Ozone", ozone));
        airDetailsContainer.appendChild(createAirCard("US AQI", usAqi));

        //Appending afterwards

        airQualityInfo.appendChild(airQualityTitle);
        airQualityInfo.appendChild(airDetailsContainer);

        //Weekly title created and appended

        weeklyTitle.textContent = "7-Day Forecast";
        weeklyForecast.appendChild(weeklyTitle);


        //Loop with If,else if and else to get the right info of weather using the weather code to get the right one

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

            //Finished finding right statement

            //Just doing same procedure with creating containers declaring information and appending it to main block 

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

        //console.log is used to see all info in console in browser

        console.log(data);
        console.log(weatherData);
        console.log(airQualityData);
        console.log(imageData);

        //If something is gonna go wrong we gonna catch the error and print it to user

    } catch (error) {
        console.error("Error:", error);
        }
    finally {
    searchButton.disabled = false;
}

    });

})();