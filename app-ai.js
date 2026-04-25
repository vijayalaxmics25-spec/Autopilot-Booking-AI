/* ===== BASE CONFIG ===== */
const BASE_URL = "http://127.0.0.1:5500";

/* ===== NAVIGATION ===== */
function showSection(id) {
  document.querySelectorAll(".section").forEach(sec => {
    sec.classList.add("hidden");
  });
  document.getElementById(id).classList.remove("hidden");
}

/* ===== AUTH SYSTEM ===== */
function register() {
  const email = document.getElementById("regEmail").value;
  const pass = document.getElementById("regPass").value;
  const confirm = document.getElementById("regConfirm").value;

  if (pass !== confirm) {
    alert("Passwords do not match");
    return;
  }

  localStorage.setItem("user", JSON.stringify({ email, pass }));
  alert("Registered!");
  showSection("login");
}

function login() {
  const email = document.getElementById("loginEmail").value;
  const pass = document.getElementById("loginPass").value;

  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.email === email && user.pass === pass) {
    alert("Login success");
    showSection("routine");
  } else {
    alert("Invalid credentials");
  }
}

/* ===== ROUTINE SAVE ===== */
function saveRoutine() {
  const name = document.getElementById("name").value;
  const wake = document.getElementById("wake").value;

  const routine = { name, wake };
  localStorage.setItem("routine", JSON.stringify(routine));

  alert("Routine saved!");
  showSection("dashboard");
  loadDashboard();
}

/* ===== EVENTS ===== */
function addEvent() {
  const name = document.getElementById("eventName").value;
  const date = document.getElementById("eventDate").value;

  let events = JSON.parse(localStorage.getItem("events")) || [];
  events.push({ name, date });

  localStorage.setItem("events", JSON.stringify(events));
  renderEvents();
}

function renderEvents() {
  const list = document.getElementById("eventList");
  list.innerHTML = "";

  const events = JSON.parse(localStorage.getItem("events")) || [];

  events.forEach(e => {
    const li = document.createElement("li");
    li.innerText = `${e.name} - ${e.date}`;
    list.appendChild(li);
  });
}

/* ===== AI PREDICTION ===== */
function runAI() {
  const routine = JSON.parse(localStorage.getItem("routine"));
  if (!routine) return;

  const now = new Date();
  const hour = now.getHours();

  let msg = "You're doing great!";

  if (hour >= 12 && hour <= 14) {
    msg = "🍔 Lunch time approaching. Want me to order?";
  } else if (hour >= 8 && hour <= 10) {
    msg = "📚 Study session starting soon";
  } else if (hour >= 18) {
    msg = "💧 Drink water reminder";
  }

  document.getElementById("aiMessage").innerText = msg;
}

/* ===== BOOKING SYSTEM (SIMULATION) ===== */
async function bookCab() {
  const providers = ["Uber", "Ola", "Rapido"];

  for (let p of providers) {
    updateStatus("Trying " + p + "...");

    await delay(1000);

    if (Math.random() > 0.4) {
      updateStatus("✅ Booked via " + p);
      return;
    }
  }

  updateStatus("❌ All providers failed");
}

function updateStatus(msg) {
  document.getElementById("status").innerText = msg;
}

function delay(ms) {
  return new Promise(res => setTimeout(res, ms));
}

/* ===== EMERGENCY ===== */
function emergency() {
  document.body.style.background = "#450a0a";
  alert("🚨 Emergency cab booked!");
}

/* ===== HYDRATION ===== */
let water = 30;

function drinkWater() {
  water += 10;
  if (water > 100) water = 100;

  document.getElementById("waterBar").style.width = water + "%";
}

/* ===== DASHBOARD LOAD ===== */
function loadDashboard() {
  const routine = JSON.parse(localStorage.getItem("routine"));
  if (routine) {
    document.getElementById("greet").innerText =
      "Hello, " + routine.name;
  }

  renderEvents();
  runAI();
}

/* ===== AUTO LOOP ===== */
setInterval(() => {
  runAI();
}, 60000);