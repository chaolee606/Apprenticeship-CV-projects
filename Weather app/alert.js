window.onload = function () {
    let url = new URL(window.location.href);
    let place = url.searchParams.get("place");
    console.log(place);

    let forecastEndpoint = `http://api.weatherapi.com/v1/alerts.json?key=c31d4720a66c428d8ee152557260402&q=${place}`;
    fetch(forecastEndpoint)
        .then(response => {
            if (response.ok) {
                return response.json();
            } else {
                throw new Error("API Error");
            }
        }) 
        .then(data => {

            try {
                let firstAlert = data.alerts.alert[0];

                let alertBox = document.getElementById('weather-alerts');
                alertBox.innerHTML = `<h3 class='title'>Weather Alert</h3>` +
                                    `<p id="warning">${firstAlert.headline}</p>` +
                                    `<button id="more-info">Read more</button>`;

                let alert = document.getElementById('alerts');
                alert.innerHTML =  `<p id="area-name">Area: ${firstAlert.areas}</p>` +
                                `<p>${firstAlert.desc}</p>`;

                            

                               
                this.document.getElementById('more-info').addEventListener('click', function() {
                    alert.style.display = 'block';
                    document.getElementById('condition-readings').style.display = 'block';
                });
            } catch (error) {
                let alertBox = this.document.getElementById('weather-alerts');
                alertBox.innerHTML = "No Alerts";
                alertBox.style.textAlign = "center";
                alertBox.style.paddingTop = "20px";
            }
           



           
          
        })  
         .catch(error => {
            alert("Error");
        })
}