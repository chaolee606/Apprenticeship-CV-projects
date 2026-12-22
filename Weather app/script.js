let button = document.getElementById("button");


let units = window.localStorage.getItem("units");
if (units == null) {
    units = "celcius";
}

// let num = 11;
// alert(num > 10 ? "big" : "small");

window.onload = function () {
    let location = window.localStorage.getItem("lastLocation");
    if (location != null) {
        let now = new Date();
        let difference = (now - new Date(window.localStorage.getItem("lastSearchTime"))) / 1000 / 60;
        if (difference < 2) {
            displayWeather(location);
        } else {
            let savedLocation = window.localStorage.getItem("savedLocation");
            if (savedLocation == null || savedLocation == "") {
                // Use current location
                if (navigator.geolocation) {
                    let geo = navigator.geolocation.getCurrentPosition(showGeo);
                    
                    function showGeo(position) {
                        displayWeather(position.coords.latitude + "," + position.coords.longitude);
                    }
                } else {
                    displayWeather("London");
                }

            } else {
                displayWeather(savedLocation);
            }
        }
        console.log(difference);
       
    }
}

button.addEventListener("click", function() {
    let location = document.getElementById("location").value;
    window.localStorage.setItem("lastSearchTime", new Date());
    displayWeather(location);

});

function displayWeather(location) {
    let endpoint = `http://api.weatherapi.com/v1/current.json?key=c31d4720a66c428d8ee152557260402&q=${location}&aqi=no`;
    fetch(endpoint)
        .then(response => {
            if (response.ok) {
                return response.json();
            } else {
                throw new Error("API Error");
            }
        })
        .then(data => {
            window.localStorage.setItem("lastLocation", location);
            
            console.log(data.location.name);
            document.getElementById('current-location').innerHTML = data.location.name; 

            let weather = document.getElementById("weather");
            weather.innerHTML = 
            `<img src='https:${data.current.condition.icon}'/>`+
            `<p>${data.current.condition.text}</p>`+
            `<p>${units == "celcius" ? data.current.temp_c : data.current.temp_f}&deg;${units == "celcius" ? "C" : "F"}</p>`;
            weather.style.display = 'block';
        })
        .catch(error => {
            alert("Error");
        })

     
    let forecastEndpoint = `http://api.weatherapi.com/v1/forecast.json?key=c31d4720a66c428d8ee152557260402&q=${location}&days=3&aqi=no&alerts=no`;
    fetch(forecastEndpoint)
        .then(response => {
            if (response.ok) {
                return response.json();
            } else {
                throw new Error("API Error");
            }
        }) 
        .then(data => {
            let forecast = document.getElementById("forecast");
            forecast.innerHTML = "";
            data.forecast.forecastday.forEach((day) => {
                let dayNum = new Date(day.date).getDay();
                let dayOfWeek;
                switch (dayNum) {
                    case 0:
                        dayOfWeek = "Sunday";
                        break;
                    case 1:
                        dayOfWeek = "Monday";
                        break;
                    case 2:
                        dayOfWeek = "Tuesday";
                         break;
                    case 3:
                        dayOfWeek = "Wednesday";
                         break;
                    case 4:
                        dayOfWeek = "Thursday";
                        break;
                    case 5:
                        dayOfWeek = "Friday";
                        break;
                    case 6:
                        dayOfWeek = "Saturday";
                    }
                forecast.innerHTML = forecast.innerHTML + 
                                    `<div>` +
                                        `<h1>${dayOfWeek}</h1>` + 
                                        `<p>${units == "celcius" ? day.day.avgtemp_c : day.day.avgtemp_f}&deg;${units == "celcius" ? "C" : "F"}</p>` + 
                                        `<img src='https:${day.day.condition.icon}'/>` + 
                                        `<p>${day.day.condition.text}</p>` + 
                                    `</div>`;
            });
        })  
         .catch(error => {
            alert("Error");
        })
}