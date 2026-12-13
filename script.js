
function  fetchData() 
{
    const form = document.getElementById('searchForm');
}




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

        console.log(data);

    } catch (error) {
        console.error("Error:", error);
        }
    });

})();