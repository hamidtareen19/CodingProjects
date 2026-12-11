const apiKey = "495b52a745c2f81294ca349e33764af0";
const apiURL= "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input")
const searchBtn = document.querySelector(".search button")
const weatherIcon = document.querySelector(".weather-icon")


async function CheckWeather(city) {
    // This line of code send the request(fetch) to the weather API
    const response = await fetch(apiURL + city + `&appid=${apiKey}`);
    //This line of code recieve the response and convert the data into javascript data
    if (response.status == 404){
        document.querySelector(".error").style.display = "block"
        document.querySelector(".weather").style.display = "none"
    }else{

    var data = await response.json();


    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    if (data.weather[0].main == "Coulds"){
        weatherIcon.src = "images/could.png"
    }
    else if(data.weather[0].main == "Clear"){
        weatherIcon.src = "images/sun.png"
    }
    else if(data.weather[0].main == "Rain"){
        weatherIcon.src = "images/rain.png"
    }
        else if(data.weather[0].main == "Mist"){
        weatherIcon.src = "images/mist.png"
    }
        else if(data.weather[0].main == "Snow"){
        weatherIcon.src = "images/snow.png"
    }
        else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = "images/dizzle.png"
    }

    document.querySelector(".weather").style.display = "block"
}
    }


searchBtn.addEventListener("click", function(){
    CheckWeather(searchBox.value);
})

