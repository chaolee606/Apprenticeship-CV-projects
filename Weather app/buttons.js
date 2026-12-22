let homebtn = document.getElementById("homebtn");
homebtn.addEventListener("click", function () {
    window.location.href="index.html";
});

let settingsbtn = document.getElementById("settingsbtn");
settingsbtn.addEventListener("click", function () {
    window.location.href="Settings.html";
});

let forecastbtn = document.getElementById("forecastbtn");
forecastbtn.addEventListener("click", function () {
    let lastLocation = window.localStorage.getItem("lastLocation");

    let savedLocation = window.localStorage.getItem("savedLocation");

    if (lastLocation != null) {
        console.log("last");
        window.location.href = `forecast.html?place=${lastLocation}`;
    } else if (savedLocation != null) {
        console.log("savedlocaton");
        window.location.href = `forecast.html?place=${savedLocation}`;
    }
});


let alertsbtn = document.getElementById("alertsbtn");
alertsbtn.addEventListener("click", function () {
    let lastLocation = window.localStorage.getItem("lastLocation");

    let savedLocation = window.localStorage.getItem("savedLocation");

    if (lastLocation != null) {
        console.log("last");
        window.location.href = `Alerts.html?place=${lastLocation}`;
    } else if (savedLocation != null) {
        console.log("savedlocaton");
        window.location.href = `Alerts.html?place=${savedLocation}`;
    }
});

let aboutbtn = document.getElementById('about');
if (aboutbtn != null) {
    aboutbtn.addEventListener('click', function() {
        let lastLocation = window.localStorage.getItem("lastLocation");

        let savedLocation = window.localStorage.getItem("savedLocation");
         if (lastLocation != null) {
        console.log("last");
        window.location.href = `about.html?place=${lastLocation}`;
    } else if (savedLocation != null) {
        console.log("savedlocaton");
        window.location.href = `about.html?place=${savedLocation}`;
    }
    });
}

let backbtn = document.getElementById('back');
if (backbtn != null) {
    backbtn.addEventListener('click', function() {
            let lastLocation = window.localStorage.getItem("lastLocation");

    let savedLocation = window.localStorage.getItem("savedLocation");
         if (lastLocation != null) {
        console.log("last");
        window.location.href = `settings.html?place=${lastLocation}`;
    } else if (savedLocation != null) {
        console.log("savedlocaton");
        window.location.href = `settings.html?place=${savedLocation}`;
    }
    });
}

let detailsbtn = document.getElementById('condition-readings');
if (detailsbtn != null) {
    detailsbtn.addEventListener('click', function() {
            let lastLocation = window.localStorage.getItem("lastLocation");

    let savedLocation = window.localStorage.getItem("savedLocation");
         if (lastLocation != null) {
        console.log("last");
        window.location.href = `details.html?place=${lastLocation}`;
    } else if (savedLocation != null) {
        console.log("savedlocaton");
        window.location.href = `details.html?place=${savedLocation}`;
    }
});

}

let returnbtn = document.getElementById('return');
if (returnbtn != null) {
    returnbtn.addEventListener('click', function() {
            let lastLocation = window.localStorage.getItem("lastLocation");

    let savedLocation = window.localStorage.getItem("savedLocation");
         if (lastLocation != null) {
        console.log("last");
        window.location.href = `alerts.html?place=${lastLocation}`;
    } else if (savedLocation != null) {
        console.log("savedlocaton");
        window.location.href = `alerts.html?place=${savedLocation}`;
    }
});
};

