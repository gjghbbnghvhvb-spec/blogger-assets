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

// Battery//
if(navigator.getBattery){
navigator.getBattery().then(battery=>{
function update(){
let p=Math.round(battery.level*100);
document.getElementById("percent").innerText=p;
document.getElementById("fill").style.width=p+"%";
document.getElementById("fill").style.background=p<=20?"red":"#00e676";
document.getElementById("bolt").style.display=battery.charging?"inline":"none";
}
update();
setInterval(update,2000);
battery.addEventListener("levelchange",update);
battery.addEventListener("chargingchange",update);
});
}else{
document.getElementById("percent").innerText="?";
}
