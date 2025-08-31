// WEATHER APP 

const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const apiKey = "d498fc58320ff0935a20ad97ac54674a";

weatherForm.addEventListener("submit", async event => {
     event.preventDefault();

     const city = cityInput.value;

     if(city){
          try{
              const WeatherData = await getWeatherData(city);
              displayweatherInfo(weatherData);
          }
          catch(error){
            console.error(error);
            displayError(error)
          } 
     }
     else{
        displayError("Please enter a city");
     }

});

async function getWeatherData(city){

  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API Key}`;
  
  const response = await fetcth(apiUrl);

  console.log(response);

  if(!response.ok){
    throw new Error("Could not fetch weather data"); 
  }
  return  await response.json();
}

function displayweatherInfo(data){

    const {name: city,
           main: {temp, humidity},
           weather: [{description, id}]} = data;

    card.textContent = "";
    card.style.display = "flex";

    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descDisplay = document.createElement("p");
    const weatherEmoji = document.createElement("p");

    cityDisplay.textContent = city;
    tempDisplay.textContent = `${(temp -273.15)* (9/5 + 32).toFixed(1)}°F`;
    humidityDisplay.textContent = `humidity: ${humidity}%`;
    descDisplay.textContent = description;
    weatherEmoji.textContent = getWeatherEmoji();

    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add('tempDisplay');
    humidityDisplay.classList.add("humidityDisplay");
    descDisplay.classList.add("descDisplay");
    weatherEmoji.classList.add("weatherEmoji")

    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
    card.appendChild(weatherEmoji);

}

function getWeatherEmoji(weatherId){

      switch(true){
        case(weatherId >= 200 && weatherId < 300):
            return
          break;
      
        
      }

}

function displayError(message){

      const errorDisplay = document.createElement("p");
      errorDisplay.textContent = message;
      errorDisplay.classList.add("errorDisplay");
      
      card.textContent = "";
      card.style.display = "flex";
      card.appendChild(errorDisplay)
}

/*
<h1 class="cityDisplay">Miami</h1>
        <p class="tempDisplay">90°F</p>
        <P class="humidityDisplay">humidity: 75%</P>
        <P class="descDisplay">Clear skies</P>
        <p class="weatherEmoji">🌞</p>
        <p class="errorDisplay">Please enter a city</p>*/