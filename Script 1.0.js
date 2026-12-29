// Clock //
function updatelockClock() {
  var now = new Date(), h = now.getHours();
  var data = {
    hour: ("0" + (h % 12 || 12)).slice(-2),
    minutes: ("0" + now.getMinutes()).slice(-2),
    period: h >= 12 ? "PM" : "AM",
    dayname: now.toLocaleDateString("en-US", { weekday: "long" }),
    months: now.toLocaleDateString("en-US", { month: "long" }),
    daynum: now.getDate(),
    years: now.getFullYear()
  };

  Object.keys(data).forEach(function (name) {
    ["l", "h"].forEach(function (end) {
      var el = document.getElementById(name + end);
      if (el) el.textContent = data[name];
    });
  });
}

updatelockClock();
setInterval(updatelockClock, 1000);

// Battery //
function setAll(selector, fn) {
  document.querySelectorAll(selector).forEach(fn);
}

if (navigator.getBattery) {
  navigator.getBattery().then(function (battery) {
    function update() {
      var p = Math.round(battery.level * 100);
      setAll(".battery .percent", function (el) { el.textContent = p; });
      setAll(".battery .fill", function (el) {
        el.style.width = p + "%";
        el.style.background = p <= 20 ? "red" : "#00e676";
      });
      setAll(".battery .bolt", function (el) {
        el.style.display = battery.charging ? "inline" : "none";
      });
    }
    update();
    battery.addEventListener("levelchange", update);
    battery.addEventListener("chargingchange", update);
  });
} else {
  setAll(".battery .percent", function (el) { el.textContent = "?"; });
}
