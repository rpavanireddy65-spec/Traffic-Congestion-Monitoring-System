let trafficData = [];

async function fetchTraffic() {

    try {

        const response = await fetch("/api/traffic");

        trafficData = await response.json();

        updateDashboard();

    } catch (error) {

        document.getElementById("roadContainer").innerHTML =
            "Unable to connect to traffic server.";

    }
}

function updateDashboard() {

    let totalVehicles = 0;
    let congestedRoads = 0;
    let totalDensity = 0;

    trafficData.forEach(road => {

        totalVehicles += road.vehicles;
        totalDensity += road.density;

        if (road.status === "High") {
            congestedRoads++;
        }

    });

    document.getElementById("vehicles").innerText =
        totalVehicles;

    document.getElementById("congested").innerText =
        congestedRoads;

    document.getElementById("roads").innerText =
        trafficData.length;

    let average = trafficData.length
        ? Math.round(totalDensity / trafficData.length)
        : 0;

    document.getElementById("average").innerText =
        average + "%";

    displayRoads();
    displayAlerts();
}

function displayRoads() {

    const search = document.getElementById("search")
        .value.toLowerCase();

    const container =
        document.getElementById("roadContainer");

    const filtered = trafficData.filter(road =>
        road.name.toLowerCase().includes(search)
    );

    container.innerHTML = "";

    if (filtered.length === 0) {
        container.innerHTML = "No roads found.";
        return;
    }

    filtered.forEach(road => {

        let statusClass = road.status.toLowerCase();

        container.innerHTML += `

        <div class="road-card">

            <h3>🛣️ ${road.name}</h3>

            <p>Vehicles: ${road.vehicles}</p>

            <p>Traffic Density: ${road.density}%</p>

            <p>Average Speed: ${road.speed} km/h</p>

            <span class="status ${statusClass}">
                ${road.status} Traffic
            </span>

            <div class="progress">

                <div class="progress-bar"
                     style="width:${road.density}%">
                </div>

            </div>

        </div>

        `;

    });
}

function displayAlerts() {

    const alertBox =
        document.getElementById("alertContainer");

    let alerts = trafficData.filter(
        road => road.status === "High"
    );

    if (alerts.length === 0) {

        alertBox.innerHTML =
            `<div class="safe">
                ✅ No high congestion detected.
            </div>`;

        return;
    }

    alertBox.innerHTML = "";

    alerts.forEach(road => {

        alertBox.innerHTML += `

        <div class="alert-item">

            🚨 <strong>Traffic Congestion!</strong>

            <p>${road.name} is experiencing heavy traffic.</p>

            <p>Traffic Density: ${road.density}%</p>

        </div>

        `;

    });

}

function updateClock() {

    document.getElementById("clock").innerText =
        "Current Time: " + new Date().toLocaleString();

}

setInterval(updateClock, 1000);

fetchTraffic();

setInterval(fetchTraffic, 5000);