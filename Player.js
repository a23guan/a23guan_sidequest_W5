class Player {
  constructor(levelJson) {
    this.x = 0; //can use through out the class
    this.y = 0;
    this.w = 10;
    this.h = 10;

    this.xvelocity = 0; //acceleration
    this.yvelocity = 0; //gravity

    this.onGround = false; //is the player on the ground

    this.frictionAir = 0.8;
    this.frictionGround = 0.8;

    this.maxRun = 4.0; //maximum x velocity

    this.playerColour = levelJson.theme.blob;
  }

  drawPlayer() {
    push();
    noStroke();
    rectMode(CORNER);
    fill(this.playerColour);
    rect(this.x, this.y, this.w, this.h, 8);
    pop();
  }

  updatePlayerLocation(level) {
    //level is levels.json
    if (keyIsDown(65) || keyIsDown(LEFT_ARROW)) this.xvelocity -= 0.5;
    if (keyIsDown(68) || keyIsDown(RIGHT_ARROW)) this.xvelocity += 0.5;

    if (this.yvelocity < 0) {
      this.yvelocity += 0.5; //gravity
    } else {
      this.yvelocity += 0.1;
    }

    this.xvelocity *= this.onGround ? this.frictionGround : this.frictionAir; // multiply by a fraction to slow it down per frame(not linear(+=)) if you're on the ground, do the first thing; if not on ground --> second thing
    this.xvelocity = constrain(this.xvelocity, -this.maxRun, this.maxRun);

    this.x += this.xvelocity;

    for (const p of level.platforms) {
      //move the x and hitting the platform
      if (this.touchingPlatform(p)) {
        if (this.xvelocity > 0) {
          //moving right and hit the platform, set x to the left side of the platform
          this.x = p.x - this.w;
          this.xvelocity = 0;
        } else {
          //moving left and hit the platform, set x to the right side of the platform
          this.x = p.x + p.w;
          this.xvelocity = 0;
        }
      }
    }

    this.onGround = false; //always in the air, never on the ground unless proven otherwise
    this.y += this.yvelocity;

    //checks if player is hitting platform
    for (const p of level.platforms) {
      if (this.touchingPlatform(p)) {
        if (this.yvelocity > 0) {
          //if it's greater than 0, falling down
          this.y = p.y - this.h; //if it's touching a platform, then you are on the ground
          this.yvelocity = 0;
          this.onGround = true;
        } else {
          //on the platform but not falling down to hit it, rose up to hit it, not on the ground
          this.y = p.y + p.h; //set the player y to the bottom of the platform
          this.yvelocity = 0;
        }
      }
    }
  }

  //collision mechanic
  touchingPlatform(platform) {
    let a = this;
    let b = platform;
    return (
      a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y //collision from the top, teleport to the top
    );
  }

  playerJump() {
    if (this.onGround) {
      this.yvelocity = -10; //if it's on the ground, only then it can jump, jump strength
    }
  }

  playerLoad(level) {
    //load a level, do some special stuff
    this.x = level.start.x;
    this.y = level.start.y;
    this.xvelocity = 0;
    this.yvelocity = 0;
    this.w = level.start.r;
    this.h = level.start.r;
  }
}
