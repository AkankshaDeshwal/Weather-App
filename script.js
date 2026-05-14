//API details
const API_KEY = 'b40071235c65de09f48262e71a3c9f86'

const API_URL = `https://api.openweathermap.org/data/2.5/weather?&appid=${API_KEY}&units=metric&q=`;

//Search section
let inputBox = document.getElementById('search-box');
const searchButton = document.getElementById('search-button');

//References to information display elements
const infoContainer = document.querySelector('.info-container')
const temp = document.getElementById('temp')
const cityName = document.getElementById('city-name')
const weatherIcon = document.getElementById('weather-icon')

const humidity = document.getElementById('humidity')
const windSpeed = document.getElementById('wind-speed')

// Error display
const errorDisplay = document.querySelector('.error-display')

function getWeatherIcon(condition) {
    if (condition === 'Clouds'){
        return './images/clouds.png'
    }
    else if (condition === 'Clear'){
        return './images/clear.png'
    }
    else if (condition === 'Drizzle'){
        return './images/drizzle.png'
    }
    else if (condition === 'Mist'){
        return './images/mist.png'
    }
    else if (condition === 'Rain'){
        return './images/rain.png'
    }
    else if (condition === 'Haze'){
        return './images/haze.png'
    }
    else {
        return './images/unknown.png'
    }
}

async function getWeatherInfo(api) {
    
    
    const response = await fetch(api)
    

    

    if (response.status == 404) {
        console.log('error occure')
        errorDisplay.style.display = 'block'
        errorDisplay.innerHTML = `Please enter a valid city!`
        infoContainer.style.display = 'none';
    }
    else if (response.status == 400){
        errorDisplay.style.display = 'block'
        errorDisplay.innerHTML = `Please enter a valid city!`
        infoContainer.style.display = 'none';
    }
    else {
        const data = await response.json()
        console.log(data)
        temp.innerText = Math.round(data.main.temp) + '°C';
    cityName.innerText = data.name;
    humidity.innerText = data.main.humidity + '%';
    windSpeed.innerText = data.wind.speed + ' km/hr';

    weatherIcon.src = getWeatherIcon(data.weather[0].main)

    infoContainer.style.display = 'flex';
    errorDisplay.style.display = 'none'
    }

    
    
    
}

//search for weather details when search-button is clicked
searchButton.addEventListener('click', () => {
    
    getWeatherInfo(API_URL + inputBox.value);
    inputBox.value = ''
})

