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
            let conditions = this.document.getElementById("conditions");
            let readings = this.document.getElementById("readings");
            readings.innerHTML = readings.innerHTML + `<p>${data.current.wind_kph} kph</p>`;
            readings.innerHTML = readings.innerHTML + `<p>${data.current.humidity}</p>`; 
            readings.innerHTML = readings.innerHTML + `<p>${data.current.wind_dir}</p>`;
            readings.innerHTML = readings.innerHTML + `<p>${data.current.pressure_mb}</p>`;
        })  
         .catch(error => {
            alert("Error");
        })
}