let xp = 0;
let health = 100;
let gold = 50;
let currentWeapon = 0;
let fighting;
let monsterHealth;
let inventory = ["stick"];
let playerName = "Hero";
let playerGender = "male"; // Default
let gameCycle = 1;

const button1 = document.querySelector('#button1');
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");
const xpText = document.querySelector("#xpText");
const healthText = document.querySelector("#healthText");
const goldText = document.querySelector("#goldText");
const monsterStats = document.querySelector("#monsterStats");
const monsterName = document.querySelector("#monsterName");
const monsterHealthText = document.querySelector("#monsterHealthText");
const monsterHealthBar = document.querySelector("#monsterHealthBar");
const sceneImage = document.querySelector("#sceneImage");
const monsterImage = document.querySelector("#monsterImage");
const playerNameText = document.querySelector("#playerName");
const playerAvatar = document.querySelector("#playerAvatar");
const inventoryGrid = document.querySelector("#inventory");

// Start Screen Elements
const startScreen = document.querySelector("#startScreen");
const startBtn = document.querySelector("#startGameBtn");
const nameInput = document.querySelector("#playerNameInput");
const genderOptions = document.querySelectorAll(".gender-option");

// Gender Selection Logic
// Gender Selection Logic
// Wait for DOM to be fully safe
document.addEventListener("DOMContentLoaded", () => {
  const options = document.querySelectorAll(".gender-option");
  options.forEach(option => {
    option.addEventListener("click", (e) => {
      // Remove selected class from all
      options.forEach(opt => opt.classList.remove("selected"));
      // Add to clicked (currentTarget ensures we get the div, not the image)
      e.currentTarget.classList.add("selected");
      // Update variable
      playerGender = e.currentTarget.getAttribute("data-gender");
      console.log("Selected gender: " + playerGender);
    });
  });
});

if (startBtn) {
  startBtn.onclick = () => {
    if (nameInput.value.trim() !== "") {
      playerName = nameInput.value;
      playerNameText.innerText = playerName;

      // Set Avatar
      if (playerGender === "male") {
        playerAvatar.src = "assets/player_male.png"; // Placeholder path
      } else {
        playerAvatar.src = "assets/player_female.png"; // Placeholder path
      }
      // Use Slime as temporary placeholder if real images missing (Logic handled by browser 404, or we can handle error)
      playerAvatar.onerror = function () {
        this.src = "assets/enemy_slime.png"; // Fallback to working image
      };

      startScreen.style.display = "none";
      playSound("bgm"); // Start Music
    }
  };
}

const weapons = [
  { name: 'stick', power: 5, image: "assets/item_stick.png" },
  { name: 'dagger', power: 30, image: "assets/item_dagger.png" },
  { name: 'claw hammer', power: 50, image: "assets/item_hammer.png" },
  { name: 'sword', power: 100, image: "assets/item_sword.png" },
  { name: 'legendary sword', power: 150, image: "assets/item_legendary.png" }
];

const monsters = [
  {
    name: "slime",
    level: 2,
    health: 15,
    image: "assets/enemy_slime.png"
  },
  {
    name: "fanged beast",
    level: 8,
    health: 60,
    image: "assets/enemy_beast.png"
  },
  {
    name: "dragon",
    level: 20,
    health: 300,
    image: "assets/enemy_dragon.png"
  },
  {
    name: "goblin",
    level: 5,
    health: 30,
    image: "assets/enemy_goblin.png"
  },
  {
    name: "orc",
    level: 12,
    health: 80,
    image: "assets/enemy_orc.png"
  },
  {
    name: "dark wizard",
    level: 15,
    health: 150,
    image: "assets/enemy_wizard.png"
  },
  {
    name: "dark lord",
    level: 30,
    health: 500,
    image: "assets/enemy_boss.png"
  }
];

const weaponPrices = [30, 50, 100, 500];

const locations = [
  {
    name: "town square",
    "button text": ["Go to store", "Go to cave", "Go to forest"],
    "button functions": [goStore, goCave, goForest],
    text: "You are in the town square. You see a sign that says \"Store\".",
    image: "assets/loc_town.png"
  },
  {
    name: "store",
    "button text": ["Buy 10 health (10 gold)", "Buy weapon", "Go to town square"],
    "button functions": [buyHealth, buyWeapon, goTown],
    text: "You enter the store. It has many fine items.",
    image: "assets/loc_store.png"
  },
  {
    name: "cave",
    "button text": ["Fight slime", "Fight fanged beast", "Go to town square"],
    "button functions": [fightSlime, fightBeast, goTown],
    text: "You enter the cave. The air is damp and cold.",
    image: "assets/loc_cave.png"
  },
  {
    name: "fight",
    "button text": ["Attack", "Dodge", "Run"],
    "button functions": [attack, dodge, goTown],
    text: "You are fighting a monster."
  },
  {
    name: "kill monster",
    "button text": ["Go to town square", "Go to town square", "Go to town square"],
    "button functions": [goTown, goTown, goTown],
    text: 'The monster screams "Arg!" as it dies. You gain experience points and find gold.'
  },
  {
    name: "lose",
    "button text": ["REPLAY?", "REPLAY?", "REPLAY?"],
    "button functions": [restart, restart, restart],
    text: "You die. &#x2620;"
  },
  {
    name: "win",
    "button text": ["REPLAY?", "REPLAY?", "REPLAY?"],
    "button functions": [restart, restart, restart],
    text: "You defeat the dragon! YOU WIN THE GAME! &#x1F389;"
  },
  {
    name: "easter egg",
    "button text": ["2", "8", "Go to town square?"],
    "button functions": [pickTwo, pickEight, goTown],
    text: "You find a secret game. Pick a number above. Ten numbers will be randomly chosen between 0 and 10. If the number you choose matches one of the random numbers, you win!"
  },
  {
    name: "forest",
    "button text": ["Fight goblin", "Fight orc", "Go to mountain"],
    "button functions": [fightGoblin, fightOrc, goMountain],
    text: "You enter the dark forest. Shadows move around you.",
    image: "assets/loc_forest.png"
  },
  {
    name: "mountain",
    "button text": ["Fight wizard", "Fight dragon", "Go to castle"],
    "button functions": [fightWizard, fightDragon, goCastle],
    text: "You reach the mountain peak. The air is thin and cold. A massive castle looms ahead.",
    image: "assets/loc_mountain.png"
  },
  {
    name: "castle",
    "button text": ["Fight Dark Lord", "Go to mountain", "Go to town"],
    "button functions": [fightDarkLord, goMountain, goTown],
    text: "You stand before the Dark Lord's Castle. This is it.", // Name added dynamically in goCastle
    image: "assets/loc_castle.png"
  },
  {
    name: "event",
    "button text": ["Continue", "Continue", "Continue"],
    "button functions": [goTown, goTown, goTown], // Changed dynamically
    text: "Something happens...",
    image: "assets/loc_town.png" // Changed dynamically
  }
];

// Random Event Functions
function triggerRandomEvent(nextFunction) {
  const roll = Math.random();
  if (roll > 0.3) {
    // 70% chance to act normally
    nextFunction();
    return;
  }

  // Trigger Event
  const eventRoll = Math.random();
  const eventLocation = locations[11]; // The new 'event' location

  // Set return path
  eventLocation["button functions"] = [nextFunction, nextFunction, nextFunction];

  if (eventRoll < 0.5) {
    // Treasure
    const amount = Math.floor(Math.random() * 30) + 10;
    gold += amount;
    goldText.innerText = gold;
    eventLocation.text = "You stumble upon a hidden chest in the wild! You found " + amount + " gold!";
    saveGame();
    playSound("buy"); // Cha-ching
  } else if (eventRoll < 0.8) {
    // Trap
    const damage = Math.floor(Math.random() * 10) + 5;
    health -= damage;
    healthText.innerText = health;
    eventLocation.text = "It's a trap! You step on a snare and take " + damage + " damage.";
    if (health <= 0) {
      lose();
      return;
    }
    saveGame();
    playSound("hit");
  } else {
    // Mysterious Traveler
    xp += 10;
    xpText.innerText = xp;
    eventLocation.text = "A mysterious traveler shares wisdom with you. You gain 10 XP.";
    saveGame();
  }

  update(eventLocation);
}

// initialize buttons
button1.onclick = goStore;
button2.onclick = goCave;
button3.onclick = goForest;

// Save Game Function
function saveGame() {
  const gameData = {
    xp: xp,
    health: health,
    gold: gold,
    currentWeapon: currentWeapon,
    inventory: inventory,
    playerName: playerName,
    playerGender: playerGender,
    gameCycle: gameCycle
  };
  localStorage.setItem('rpg_save', JSON.stringify(gameData));
}

// Load Game Function
function loadGame() {
  const savedData = localStorage.getItem('rpg_save');
  if (savedData) {
    const gameData = JSON.parse(savedData);
    xp = gameData.xp;
    health = gameData.health;
    gold = gameData.gold;
    currentWeapon = gameData.currentWeapon;
    inventory = gameData.inventory;
    playerName = gameData.playerName || "Hero";
    playerGender = gameData.playerGender || "male";
    gameCycle = gameData.gameCycle || 1;

    // Update UI
    goldText.innerText = gold;
    healthText.innerText = health;
    xpText.innerText = xp;
    playerNameText.innerText = playerName;

    // Skip start screen if loaded
    if (startScreen) startScreen.style.display = "none";

    // Restore avatar
    if (playerGender === "male") {
      playerAvatar.src = "assets/player_male.png";
    } else {
      playerAvatar.src = "assets/player_female.png";
    }
    playerAvatar.onerror = function () {
      this.src = "assets/enemy_slime.png";
    }
  }
}

// Check for save on load
loadGame();
updateInventory();

function update(location) {
  monsterStats.style.display = "none";
  button1.innerText = location["button text"][0];
  button2.innerText = location["button text"][1];
  button3.innerText = location["button text"][2];
  button1.onclick = location["button functions"][0];
  button2.onclick = location["button functions"][1];
  button3.onclick = location["button functions"][2];

  // Dynamic text updater (handling name)
  let displayText = location.text;
  if (displayText.includes("dark lord")) {
    // handled in definition primarily but good for dynamic stuff
  }
  text.innerHTML = displayText;

  if (location.image) {
    sceneImage.src = location.image;
    // Fallback if image missing
    sceneImage.onerror = function () {
      this.src = "assets/loc_town.png";
    };
  }

  // Auto-save on location change (except combat/win/lose)
  if (location.name !== "fight" && location.name !== "kill monster" && location.name !== "lose" && location.name !== "win") {
    saveGame();
  }
}

function updateInventory() {
  inventoryGrid.innerHTML = "";
  inventory.forEach((item, index) => {
    const slot = document.createElement("div");
    slot.className = "inventory-slot";

    // Find image for item
    let imgPath = "assets/item_stick.png"; // Default
    const weapon = weapons.find(w => w.name === item);
    if (weapon && weapon.image) {
      imgPath = weapon.image;
    } else if (item === "stick") {
      imgPath = "assets/item_stick.png";
    }

    const img = document.createElement("img");
    img.src = imgPath;
    img.alt = item;
    img.title = item; // Tooltip on hover

    // Fallback if image missing
    img.onerror = function () {
      this.src = "assets/item_stick.png";
    };

    slot.appendChild(img);
    inventoryGrid.appendChild(slot);
  });
}

function goTown() {
  update(locations[0]);
}

function goStore() {
  update(locations[1]);
}

function goCave() {
  triggerRandomEvent(() => {
    update(locations[2]);
  });
}

function goForest() {
  triggerRandomEvent(() => {
    update(locations[8]);
  });
}

function goMountain() {
  triggerRandomEvent(() => {
    update(locations[9]);
  });
}

// Audio System
const audioFiles = {
  attack: new Audio("assets/sfx_attack.mp3"),
  hit: new Audio("assets/sfx_hit.mp3"),
  buy: new Audio("assets/sfx_buy.mp3"),
  win: new Audio("assets/sfx_win.mp3"),
  lose: new Audio("assets/sfx_lose.mp3"),
  bgm: new Audio("assets/music_bg.mp3")
};

// Loop music
audioFiles.bgm.loop = true;
audioFiles.bgm.volume = 0.5; // Lower volume for background

function playSound(name) {
  const sound = audioFiles[name];
  if (sound) {
    if (name !== 'bgm') sound.currentTime = 0; // Reset to start for SFX
    sound.play().catch(e => { console.log("Audio not found or blocked:", e); });
  }
}

function goCastle() {
  update(locations[10]);
  text.innerText = "You stand before the Dark Lord's Castle. This is it, " + playerName + ".";
  // Maybe scary music here later
}

function buyHealth() {
  if (gold >= 10) {
    gold -= 10;
    health += 10;
    goldText.innerText = gold;
    healthText.innerText = health;
    saveGame();
    playSound("buy");
  } else {
    text.innerText = "You do not have enough gold to buy health.";
  }
}

function buyWeapon() {
  if (currentWeapon < weapons.length - 1) {
    let cost = weaponPrices[currentWeapon];
    if (gold >= cost) {
      gold -= cost;
      currentWeapon++;
      goldText.innerText = gold;
      let newWeapon = weapons[currentWeapon].name;
      text.innerText = "You now have a " + newWeapon + ".";
      inventory.push(newWeapon);
      text.innerText += " In your inventory you have: " + inventory;
      updateInventory();
      saveGame();
      playSound("buy");
    } else {
      text.innerText = "You do not have enough gold to buy a " + weapons[currentWeapon + 1].name + ". (" + cost + " gold)";
    }
  } else {
    text.innerText = "You already have the most powerful weapon!";
    button2.innerText = "Sell weapon for 15 gold";
    button2.onclick = sellWeapon;
  }
}

function sellWeapon() {
  if (inventory.length > 1) {
    gold += 15;
    goldText.innerText = gold;
    let currentWeapon = inventory.shift();
    text.innerText = "You sold a " + currentWeapon + ".";
    text.innerText += " In your inventory you have: " + inventory;
    updateInventory();
  } else {
    text.innerText = "Don't sell your only weapon!";
  }
}

function fightSlime() {
  fighting = 0;
  goFight();
}

function fightBeast() {
  fighting = 1;
  goFight();
}

function fightDragon() {
  fighting = 2;
  goFight();
}

function fightGoblin() {
  fighting = 3;
  goFight();
}

function fightOrc() {
  fighting = 4;
  goFight();
}

function fightWizard() {
  fighting = 5;
  goFight();
}

function fightDarkLord() {
  fighting = 6;
  goFight();
}

function goFight() {
  update(locations[3]);
  monsterHealth = monsters[fighting].health * gameCycle; // NG+ Health Scaling
  monsterStats.style.display = "block";
  monsterName.innerText = monsters[fighting].name + (gameCycle > 1 ? " (NG+" + (gameCycle - 1) + ")" : "");
  monsterHealthText.innerText = monsterHealth;
  monsterHealthBar.style.width = "100%";

  if (monsters[fighting].image) {
    monsterImage.src = monsters[fighting].image;
    monsterImage.style.display = "block";
    // Fallback
    monsterImage.onerror = function () {
      this.src = "assets/enemy_slime.png";
    };
  } else {
    monsterImage.style.display = "none";
  }
}

function attack() {
  text.innerText = "The " + monsters[fighting].name + " attacks.";
  text.innerText += " You attack it with your " + weapons[currentWeapon].name + ".";
  health -= getMonsterAttackValue(monsters[fighting].level);
  if (isMonsterHit()) {
    let damage = weapons[currentWeapon].power + Math.floor(Math.random() * xp) + 1;
    monsterHealth -= damage;
    showDamage(damage);
    // Shake effect
    if (monsterImage) {
      monsterImage.classList.add("shake");
      setTimeout(() => monsterImage.classList.remove("shake"), 500);
    }
    playSound("attack");
  } else {
    text.innerText += " You miss.";
  }
  healthText.innerText = health;
  monsterHealthText.innerText = monsterHealth;

  // Update Health Bar
  const maxHealth = monsters[fighting].health;
  const healthPercent = Math.max(0, (monsterHealth / maxHealth) * 100);
  monsterHealthBar.style.width = healthPercent + "%";

  if (health <= 0) {
    lose();
  } else if (monsterHealth <= 0) {
    if (fighting === 6) { // Dark Lord
      winGame();
    } else if (fighting === 2) { // Dragon
      defeatMonster(); // Dragon is no longer final boss
    } else {
      defeatMonster();
    }
  }
  if (Math.random() <= .1 && inventory.length !== 1) {
    text.innerText += " Your " + inventory.pop() + " breaks.";
    currentWeapon--;
    updateInventory();
  }
}

function getMonsterAttackValue(level) {
  const hit = (level * 5) - (Math.floor(Math.random() * xp));
  console.log(hit);

  // Base Damage Scaling
  let damage = hit > 0 ? hit : 0;

  // NG+ Scaling: Enemies deal +50% damage per extra cycle
  if (gameCycle > 1) {
    damage = Math.floor(damage * (1 + (gameCycle - 1) * 0.5));
  }

  // Minimum damage for bosses/high level
  if (level >= 15 && damage < level) {
    damage = level * gameCycle; // Piercing damage scales too
  }

  return damage;
}

function isMonsterHit() {
  return Math.random() > .2 || health < 20;
}

function dodge() {
  text.innerText = "You dodge the attack from the " + monsters[fighting].name;
}

function defeatMonster() {
  gold += Math.floor(monsters[fighting].level * 6.7);
  xp += monsters[fighting].level;
  goldText.innerText = gold;
  xpText.innerText = xp;
  update(locations[4]);
  saveGame();
}

function lose() {
  update(locations[5]);
  playSound("lose");
}

function winGame() {
  update(locations[6]);
  text.innerText = "You have defeated the Dark Lord! The Kingdom is saved! YOU WIN THE GAME! \uD83C\uDF89";
  playSound("win");

  // Change button to New Game+
  button1.innerText = "New Game+ (Hard Mode)";
  button1.onclick = newGamePlus;
}

function newGamePlus() {
  gameCycle++;
  health = 100; // Reset health
  gold += 100; // Bonus gold
  // Keep weapons, xp, inventory
  goTown();
  text.innerText = "Welcome to New Game+ Cycle " + gameCycle + "! Enemies are stronger now. Good luck!";
  saveGame();
}

function restart() {
  localStorage.removeItem('rpg_save');
  location.reload();
}

function easterEgg() {
  update(locations[7]);
}

function pickTwo() {
  pick(2);
}

function pickEight() {
  pick(8);
}

function pick(guess) {
  const numbers = [];
  while (numbers.length < 10) {
    numbers.push(Math.floor(Math.random() * 11));
  }
  text.innerText = "You picked " + guess + ". Here are the random numbers:\n";
  for (let i = 0; i < 10; i++) {
    text.innerText += numbers[i] + "\n";
  }
  if (numbers.includes(guess)) {
    text.innerText += "Right! You win 20 gold!";
    gold += 20;
    goldText.innerText = gold;
  } else {
    text.innerText += "Wrong! You lose 10 health!";
    health -= 10;
    healthText.innerText = health;
    if (health <= 0) {
      lose();
    }
  }
}

function showDamage(amount) {
  const damage = document.createElement("div");
  damage.innerText = "-" + amount;
  damage.className = "damage-text";
  // Position randomly near center of monster area
  damage.style.left = (window.innerWidth / 2 + (Math.random() * 40 - 20)) + "px";
  damage.style.top = (window.innerHeight / 2 - 100 + (Math.random() * 40 - 20)) + "px";
  document.body.appendChild(damage);
  setTimeout(() => {
    damage.remove();
  }, 1000);
}