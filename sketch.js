//global vars
const VIEW_W = 800;
const VIEW_H = 480;

let allLevelsData;
let levelIndex = 0;

let level;
let player;
let camera;

function preload() {
  allLevelsData = loadJSON("levels.json"); // levels.json beside index.html [web:122]
}

function setup() {
  createCanvas(VIEW_W, VIEW_H);
  textFont("sans-serif");
  textSize(14);

  camera = new Camera(VIEW_W, VIEW_H);
  loadLevel(levelIndex);
  //camera.x = 50; //shifts everything between camera.begin  and camera.end
}

function loadLevel(i) {
  level = LevelLoader.fromLevelsJson(allLevelsData, i); //make level (variable) the world level
  player = new Player(level); // brackets hold the constructor
  player.playerLoad(level);
  camera.x = player.x - 1000;
  camera.y = 0;
  camera.clampToWorld(level.w, level.h);
}

function draw() {
  //update
  player.updatePlayerLocation(level);

  if (player.y - player.h > level.deathY) {
    //respawn if you leave the screen
    loadLevel(levelIndex);
    return;
  }

  //the camera follows the player
  camera.followSideScrollerX(player.x, level.camLerp);
  camera.clampToWorld(level.w, level.h);

  //draws everything
  // --- draw ---
  camera.begin();
  level.drawWorld(); // draws all the screen elements, a bunch of coordinates that it calls to draw the rectangles
  player.drawPlayer(); //calls the Player.js and draws the drawplayer() function in that
  camera.end();

  // HUD: text on the top
  push();
  fill(0);
  noStroke();
  text(level.name + "Sidequeset 5: Dreamscape", 10, 18);
  text("A/D or ←/→ move • Space/W/↑ jump • Fall = respawn", 10, 36);

  text(
    "platforms: " +
      level.platforms.length +
      " start: " +
      level.start.x +
      "," +
      level.start.y,
    10,
    72,
  );
  pop;
}

function keyPressed() {
  if (key === " " || key === "W" || key === "w" || keyCode === UP_ARROW) {
    player.playerJump();
  }
  if (key === "r" || key === "R") loadLevel(levelIndex);
}
