window.onload = function () {
    let url = new URL(window.location.href);
    let place = url.searchParams.get("place");
    console.log(place);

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
            let forecasts = this.document.getElementById("forecasts");
            let times = this.document.getElementById("times");

            data.forecast.forecastday[0].hour.forEach((hour) => {
                let time = hour.time.slice(-5);
                forecasts.innerHTML = forecasts.innerHTML + `<div><img src='https://${hour.condition.icon}'>` + `<p>${hour.condition.text}</p></div>`;
                times.innerHTML = times.innerHTML + `<p>${time}</p>`;
            });
        })  
         .catch(error => {
            alert("Error");
        })
}