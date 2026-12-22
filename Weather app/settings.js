window.onload = function () {
    let selectedUnits = window.localStorage.getItem("units");
    if (selectedUnits == "fahrenheit") {
        document.getElementById("fahrenheitOption").selected = true;
    }

    let savedLocation = window.localStorage.getItem("savedLocation");
    if (savedLocation != null) {
        document.getElementById("savedlocation", savedLocation).value = savedLocation;
    }
}

let units = document.getElementById('units');
units.addEventListener('change', function() {
 window.localStorage.setItem('units', units.value);
});

let locations = document.getElementById('savedlocation');
locations.addEventListener('input', function() {
    window.localStorage.setItem('savedLocation', locations.value);
});