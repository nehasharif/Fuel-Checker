function checkFuel() {

    let fuel = Number(document.getElementById("fuel").value);

    let percent = document.getElementById("percent");
    let status = document.getElementById("status");
    let circle = document.querySelector(".circle");

    if (fuel > 100 || fuel < 0 || isNaN(fuel)) {
        percent.innerText = "!";
        status.innerText = "Invalid Input ❌";
        circle.style.borderColor = "#6b7280";
        return;
    }

    percent.innerText = fuel + "%";

    if (fuel >= 70) {
        status.innerText = "Full Tank ⛽";
        circle.style.borderColor = "limegreen";
    }
    else if (fuel >= 40) {
        status.innerText = "Medium Fuel ⚠️";
        circle.style.borderColor = "orange";
    }
    else {
        status.innerText = "Low Fuel 🚨";
        circle.style.borderColor = "red";
    }
}