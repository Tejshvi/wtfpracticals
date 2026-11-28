
// Promotional Offers using setTimeout()

setTimeout(function() {
    alert("Welcome to WanderGo Travels! Explore our exciting tour packages.");
}, 2000);


// Promotional Offers using setInterval()

let offers = [
    "Get 15% OFF on your next international trip!",
    "Book your dream holiday with WanderGo Travels!",
    "Special discounts available on selected tour packages!"
];

let offerIndex = 0;

setInterval(function() {
    document.getElementById("offerText").innerText =
        offers[offerIndex];

    offerIndex++;

    if (offerIndex >= offers.length) {
        offerIndex = 0;
    }
}, 4000);


// Callback Function

function checkUser(callback) {
    setTimeout(function() {
        let message = "Your travel preferences are ready!";
        callback(message);
    }, 1500);
}

function showMessage(message) {
    console.log(message);
}

checkUser(showMessage);


// Fetch API to Retrieve JSON Data

async function loadPackages() {
    let loading = document.getElementById("loadingMessage");
    let container = document.getElementById("packageContainer");
    let error = document.getElementById("errorMessage");

    loading.style.display = "block";
    container.innerHTML = "";
    error.innerText = "";

    try {
        let response = await fetch("packages.json");

        if (!response.ok) {
            throw new Error("Unable to load travel packages.");
        }

        let packages = await response.json();

        displayPackages(packages);

        loading.style.display = "none";

    } catch (err) {
        loading.style.display = "none";
        error.innerText = "Error: " + err.message;
    }
}


// Display Retrieved JSON Data

function displayPackages(packages) {
    let container = document.getElementById("packageContainer");

    container.innerHTML = "";

    packages.forEach(function(item) {
        let card = document.createElement("div");

        card.className = "package-card";

        card.innerHTML = `
            <h3>${item.destination}</h3>
            <p>${item.description}</p>
            <p><strong>Duration:</strong> ${item.duration}</p>
            <p class="price">₹${item.price.toLocaleString("en-IN")}</p>
            <button onclick="selectDestination('${item.destination}')">
                Select Package
            </button>
        `;

        container.appendChild(card);
    });
}


// Save Selected Destination using Local Storage

function selectDestination(destination) {
    localStorage.setItem("selectedDestination", destination);

    document.getElementById("destinationSelect").value = destination;

    document.getElementById("preferenceMessage").innerText =
        destination + " selected successfully!";

}


// Save User Preference

function savePreference() {
    let destination =
        document.getElementById("destinationSelect").value;

    if (destination === "") {
        document.getElementById("preferenceMessage").innerText =
            "Please select a destination first.";
        return;
    }

    localStorage.setItem("selectedDestination", destination);

    document.getElementById("preferenceMessage").innerText =
        "Your preference for " + destination + " has been saved!";
}


// Retrieve Saved Preference

function loadPreference() {
    let savedDestination =
        localStorage.getItem("selectedDestination");

    if (savedDestination) {
        document.getElementById("destinationSelect").value =
            savedDestination;

        document.getElementById("preferenceMessage").innerText =
            "Your saved destination is " + savedDestination;
    }
}


// Dark and Light Theme using Local Storage

function changeTheme() {
    document.body.classList.toggle("dark");

    let isDark = document.body.classList.contains("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    document.getElementById("themeBtn").innerText =
        isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
}


function loadTheme() {
    let savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        document.getElementById("themeBtn").innerText = "☀️ Light Mode";
    }
}


// Session Storage

function updateVisitCount() {
    let count = sessionStorage.getItem("visitCount");

    if (count === null) {
        count = 1;
    } else {
        count = Number(count) + 1;
    }

    sessionStorage.setItem("visitCount", count);

    console.log("Page visits in this session: " + count);
}


// Initialize Website

document.addEventListener("DOMContentLoaded", function() {

    loadPackages();

    loadPreference();

    loadTheme();

    updateVisitCount();

    document.getElementById("themeBtn").addEventListener(
        "click",
        changeTheme
    );

});
