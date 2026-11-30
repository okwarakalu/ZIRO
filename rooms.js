function goRooms() {
  wipe();
  if (!CEO.rooms) CEO.rooms = [];
  var h = "";
  for (var i = 0; i < CEO.rooms.length; i++) {
    var r = CEO.rooms[i];
    var btn = "";
    if (r.st == "Live") {
      btn = "<button class='pill gold' onclick='joinRoom(" + i + ")'>Join Live</button> <button class='pill red' onclick='endRoom(" + i + ")'>End Room</button>";
    } else {
      btn = "<button class='pill'>Ended</button>";
    }
    h += "<div class='card'><b>" + r.title + "</b><br>Host: " + r.host + " - " + r.live + " people - " + r.st + "<br><br>" + btn + "</div>";
  }
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goHome()'>Back</button><h2>Rooms - Live</h2><p>Join live rooms. Chat, learn, hire.</p>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='goCreateRoom()'>Create Room - 5 iCoin</button>" +
    (h || "<p>No live rooms yet. Create the first one.</p>");
}

function goCreateRoom() {
  wipe();
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goRooms()'>Back</button><h2>Create Room - 5 iCoin</h2><p>Balance: " + B + "</p>" +
    "<input id='rt' class='inp' placeholder='Room title - e.g. How to get Cleaning Jobs'>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='createRoom()'>Go Live - Deduct 5 iCoin</button>";
}

function createRoom() {
  var t = document.getElementById("rt").value.trim();
  if (t.length < 3) { toast("Type room title"); return; }
  if (B < 5) { toast("Not enough iCoin"); goWallet(); return; }
  B -= 5;
  if (!CEO.rooms) CEO.rooms = [];
  CEO.rooms.unshift({ host: USER.name, title: t, live: 1, st: "Live" });
  saveCEO();
  bal();
  toast("Room is Live! -5 iCoin");
  goRooms();
}

function joinRoom(i) {
  var r = CEO.rooms[i];
  r.live = (r.live || 1) + 1;
  saveCEO();
  wipe();
  document.getElementById("app").innerHTML =
    "<button class='pill' onclick='goRooms()'>Leave Room</button><h2>LIVE: " + r.title + "</h2><p>Host: " + r.host + " - " + r.live + " watching</p>" +
    "<div class='card' style='background:#0A3D2A;color:#fff;text-align:center;padding:24px;font-size:40px'>🔴 LIVE</div>" +
    "<div class='card'><b>" + r.host + ":</b> Welcome everyone! Ask questions below.</div>" +
    "<div id='rmsgs'></div>" +
    "<input id='rmsg' class='inp' placeholder='Type in room chat...'>" +
    "<button class='btn' style='background:#0A3D2A;color:#fff' onclick='sendRoomMsg()'>Send in Room</button>";
}

function sendRoomMsg() {
  var e = document.getElementById("rmsg");
  if (!e.value.trim()) return;
  document.getElementById("rmsgs").innerHTML += "<div class='card' style='text-align:right;background:#C9A86A;color:#fff'><b>You:</b> " + e.value + "</div>";
  e.value = "";
}

function endRoom(i) {
  CEO.rooms[i].st = "Ended";
  saveCEO();
  toast("Room Ended");
  goRooms();
    }
