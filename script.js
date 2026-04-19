let historyList = document.getElementById("history");
let alarm = document.getElementById("alarm");

function sendAlert() {
  alert("🚨 Emergency alert sent!");
}

function manualSOS() {
  document.getElementById("status").innerText = "HELP REQUESTED";
  document.getElementById("status").className = "danger";
  alert("🆘 Manual SOS Triggered!");
}

// Simulated live system
setInterval(() => {

  let vibration = (Math.random() * 2).toFixed(2);
  let sound = Math.floor(Math.random() * 100);
  let battery = Math.floor(Math.random() * 100);

  // Update sensor values
  document.getElementById("vibration").innerText = vibration + "g";
  document.getElementById("sound").innerText = sound + " dB";
  document.getElementById("battery").innerText = battery + "%";

  // Update time
  let now = new Date().toLocaleTimeString();
  document.getElementById("time").innerText = "Last update: " + now;

  // Fake GPS movement
  let lat = (11.0 + Math.random() * 0.02).toFixed(5);
  let lng = (76.9 + Math.random() * 0.02).toFixed(5);

  document.getElementById("coords").innerText = lat + ", " + lng;

  document.getElementById("map").src =
    `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;

  // Device status simulation
  if (Math.random() < 0.1) {
    document.getElementById("device").innerText = "OFFLINE";
  } else {
    document.getElementById("device").innerText = "ONLINE";
  }

  // Accident detection logic
  if (vibration > 1.5) {

    document.getElementById("status").innerText = "ACCIDENT DETECTED";
    document.getElementById("status").className = "danger";

    // Play alarm
    alarm.play();

    // Show alert
    alert("🚨 ACCIDENT DETECTED! Sending emergency alert...");

    // Add to history
    let li = document.createElement("li");
    li.innerText = "Accident at " + now;
    historyList.appendChild(li);

  } else {
    document.getElementById("status").innerText = "SAFE";
    document.getElementById("status").className = "safe";
  }

  // Battery warning
  if (battery < 20) {
    alert("⚠️ Low Battery!");
  }

}, 3000);