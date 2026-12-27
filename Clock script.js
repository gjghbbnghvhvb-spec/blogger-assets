function setAll(selector, value) {
  document.querySelectorAll(selector).forEach(function (el) {
    el.textContent = value;
  });
}

function updatelockClock() {
  var now = new Date(), h = now.getHours();
  setAll(".hh", ("0" + (h % 12 || 12)).slice(-2));
  setAll(".mm", ("0" + now.getMinutes()).slice(-2));
  setAll(".pp", h >= 12 ? "PM" : "AM");
  setAll("#daynamel", now.toLocaleDateString("en-US", { weekday: "long" }));
  setAll("#monthsl", now.toLocaleDateString("en-US", { month: "long" }));
  setAll("#daynuml", now.getDate());
  setAll("#yearsl", now.getFullYear());
}

updatelockClock();
setInterval(updatelockClock, 1000);
