const authContainer = document.getElementById("auth-container");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const weatherMainBox = document.getElementById("weather-main-box");

// Login aur Signup screen ke beech me switch karne ke liye
document.getElementById("go-to-signup").addEventListener("click", (e) => { e.preventDefault(); loginForm.classList.add("hidden"); signupForm.classList.remove("hidden"); });
document.getElementById("go-to-login").addEventListener("click", (e) => { e.preventDefault(); signupForm.classList.add("hidden"); loginForm.classList.remove("hidden"); });

// --- Tumhara Live Cloud Server URL (Localhost se badal diya h) ---
const backendURL = "https://weather-app-v9xn.onrender.com/api";

// --- 1. SIGN UP (DATABASE ME ACCOUNT BANANA) ---
document.getElementById("signup-btn").addEventListener("click", () => {
    const username = document.getElementById("signup-username").value;
    const password = document.getElementById("signup-password").value;

    if(username === "" || password === "") {
        alert("Bhai, khali mat chodho field!");
        return;
    }

    fetch(`${backendURL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
        if(data.success) { 
            signupForm.classList.add("hidden"); 
            loginForm.classList.remove("hidden"); 
        }
    })
    .catch(err => alert("Server se connect nahi ho pa rha h!"));
});

// --- 2. LOGIN (DATABASE SE CHECK KARNA) ---
document.getElementById("login-btn").addEventListener("click", () => {
    const username = document.getElementById("login-username").value;
    const password = document.getElementById("login-password").value;

    fetch(`${backendURL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    })
    .then(res => res.json())
    .then(data => {
        if(data.success) {
            alert("Login Successful! Welcome bhaiya.");
            authContainer.classList.add("hidden");
            weatherMainBox.classList.remove("hidden");
        } else {
            alert(data.message); // Galat password wale alert ko ye sambhalega
        }
    })
    .catch(err => alert("Server down h ya connect nahi ho rha!"));
});

// --- 3. LOGOUT ---
document.getElementById("logout-btn").addEventListener("click", () => {
    weatherMainBox.classList.add("hidden");
    authContainer.classList.remove("hidden");
    document.getElementById("login-username").value = "";
    document.getElementById("login-password").value = "";
});

// --- 4. WEATHER SEARCH (Tumhari API Key ke sath) ---
document.getElementById("search-btn").addEventListener("click", () => {
    const city = document.getElementById("city-input").value;
    if (city === "") { alert("Bhai, city ka naam likho!"); return; }

    const apiKey = "2ee797c4e024ee670c2bb172db42ad70"; 
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => {
            if (data.cod === 200) {
                document.getElementById("city-name").innerText = data.name;
                document.getElementById("temperature").innerText = `${Math.round(data.main.temp)}°C`;
                document.getElementById("description").innerText = data.weather[0].description;
            } else { alert("City nahi mili!"); }
        });
});