const services = [
  { name: "Jenkins", id: "jenkinsStatus", port: 8080 },
  { name: "SonarQube", id: "sonarStatus", port: 9000 },
  { name: "Grafana", id: "grafanaStatus", port: 3000 },
  { name: "Prometheus", id: "promStatus", port: 9090 },
  { name: "Apache Web", id: "apacheStatus", port: 80 }
];

function randomStatus() {
  // 80% chance UP, 20% chance DOWN
  return Math.random() < 0.8 ? "UP" : "DOWN";
}

function refreshStatus() {
  let upCount = 0;
  let downCount = 0;

  let logs = "";
  const now = new Date();

  services.forEach((svc) => {
    const status = randomStatus();
    const el = document.getElementById(svc.id);

    if (status === "UP") {
      upCount++;
      el.innerHTML = "✅ UP";
      el.className = "svc-status status-up";
      logs += `[OK] ${svc.name} is UP (port ${svc.port})\n`;
    } else {
      downCount++;
      el.innerHTML = "❌ DOWN";
      el.className = "svc-status status-down";
      logs += `[ALERT] ${svc.name} is DOWN (port ${svc.port})\n`;
    }
  });

  const uptimePercent = Math.round((upCount / services.length) * 100);

  document.getElementById("servicesUp").innerHTML = upCount;
  document.getElementById("servicesDown").innerHTML = downCount;
  document.getElementById("uptime").innerHTML = uptimePercent + "%";

  document.getElementById("lastCheck").innerHTML =
    "Last Check: " + now.toLocaleString();

  logs += `\nSummary: ${upCount} UP, ${downCount} DOWN, Uptime ${uptimePercent}%\n`;
  logs += `Checked at: ${now.toLocaleString()}`;

  document.getElementById("logBox").innerText = logs;
}

// Auto run once on load
refreshStatus();

