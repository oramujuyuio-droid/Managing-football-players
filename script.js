// ===============================
//   Player Class (Improved)
// ===============================
class Player {
  constructor(name, age, position, id = null, goals = 0, assists = 0, lastUpdated = null) {
    this.id = id || Player.generateID();
    this.name = name;
    this.age = Number(age); // تحويل العمر لرقم
    this.position = position;
    this.goals = goals;
    this.assists = assists;
    this.lastUpdated = lastUpdated ? new Date(lastUpdated) : new Date();
  }

  scoreGoal() {
    this.goals++;
    this.updateTime();
  }

  makeAssist() {
    this.assists++;
    this.updateTime();
  }

  updatePlayer(age, position) {
    this.age = Number(age);
    this.position = position;
    this.updateTime();
  }

  updateTime() {
    this.lastUpdated = new Date();
  }

  static generateID() {
    Player.lastID++;
    localStorage.setItem("playersLastID", Player.lastID);
    return Player.lastID;
  }
}

// تحميل رقم آخر ID
Player.lastID = Number(localStorage.getItem("playersLastID")) || 0;


// ===============================
//   Global Variables
// ===============================
let players = [];

const playersList = document.getElementById("playersList");
const totalPlayersElem = document.getElementById("totalPlayers");
const addBtn = document.getElementById("addBtn");
const sortGoalsAssistsBtn = document.getElementById("sortGoalsAssists");
const sortAgeBtn = document.getElementById("sortAge");


// ===============================
//   Load Players From Storage
// ===============================
window.addEventListener("load", () => {
  const data = JSON.parse(localStorage.getItem("playersData")) || [];

  players = data.map(
    p => new Player(p.name, p.age, p.position, p.id, p.goals, p.assists, p.lastUpdated)
  );

  renderPlayers();
});


// ===============================
//   Add Player
// ===============================
addBtn.addEventListener("click", () => {
  const name = document.getElementById("name").value.trim();
  const age = Number(document.getElementById("age").value);
  const position = document.getElementById("position").value.trim();

  if (!name || !age || !position) {
    alert("من فضلك املأ كل الحقول بشكل صحيح");
    return;
  }

  const player = new Player(name, age, position);
  players.push(player);

  saveToLocalStorage();
  clearInputs();
  renderPlayers();
});


// ===============================
//   Sorting
// ===============================
sortGoalsAssistsBtn.addEventListener("click", () => {
  players.sort((a, b) => (b.goals + b.assists) - (a.goals + a.assists));
  renderPlayers();
});

sortAgeBtn.addEventListener("click", () => {
  players.sort((a, b) => a.age - b.age);
  renderPlayers();
});


// ===============================
//   Render Players
// ===============================
function renderPlayers() {
  playersList.innerHTML = "";

  players.forEach(player => {
    const div = document.createElement("div");
    div.className = "player";
    div.dataset.id = player.id;

    let color = "#f9f9f9";
    if (player.position.toLowerCase() === "مهاجم") color = "#ffcccc";
    if (player.position.toLowerCase() === "وسط") color = "#cce0ff";
    if (player.position.toLowerCase() === "دفاع") color = "#ccffcc";

    div.style.backgroundColor = color;

    div.innerHTML = `
      <strong>${player.name}</strong> | العمر: ${player.age} | المركز: ${player.position}
      | الأهداف: ${player.goals} | التمريرات الحاسمة: ${player.assists}
      <br>
      <button data-action="goal">سجل هدف</button>
      <button data-action="assist">تمريرة حاسمة</button>
      <button data-action="update">تحديث البيانات</button>
      <button data-action="delete">حذف اللاعب</button>
    `;

    playersList.appendChild(div);
  });

  totalPlayersElem.textContent = `إجمالي اللاعبين: ${players.length}`;
}


// ===============================
//   Event Delegation (بدون onclick)
// ===============================
playersList.addEventListener("click", (e) => {
  if (!e.target.dataset.action) return;

  const action = e.target.dataset.action;
  const id = Number(e.target.parentElement.dataset.id);
  const player = players.find(p => p.id === id);
  if (!player) return;

  if (action === "goal") {
    player.scoreGoal();
  }

  if (action === "assist") {
    player.makeAssist();
  }

  if (action === "update") {
    const newAge = prompt("أدخل العمر الجديد:", player.age);
    const newPosition = prompt("أدخل المركز الجديد:", player.position);

    if (newAge && newPosition) {
      player.updatePlayer(newAge, newPosition);
    }
  }

  if (action === "delete") {
    if (confirm("هل تريد حذف هذا اللاعب؟")) {
      players = players.filter(p => p.id !== id);
    }
  }

  saveToLocalStorage();
  renderPlayers();
});


// ===============================
//   Save To Storage
// ===============================
function saveToLocalStorage() {
  localStorage.setItem("playersData", JSON.stringify(players));
}


// ===============================
//   Clear Inputs
// ===============================
function clearInputs() {
  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("position").value = "";
}
