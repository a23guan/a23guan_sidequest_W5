class WorldLevel {
  // this. stuff is equal to the properties in levels.json
  constructor(levelJson) {
    this.name = levelJson.name ?? "Level"; // ?? = if level.Json.came is null, set it to "Level"

    this.theme = Object.assign(
      //{ bg: "#F0F0F0", platform: "#C8C8C8", blob: "#1478FF" },
      levelJson.theme ?? {},
    );

    // Physics knobs
    this.gravity = levelJson.gravity ?? 0.65;
    this.jumpV = levelJson.jumpV ?? -11.0;

    // Camera knob (data-driven view state)
    this.camLerp = levelJson.camera?.lerp ?? 0.12;

    // World size + death line
    this.w = levelJson.world?.w ?? 2400;
    this.h = levelJson.world?.h ?? 360;
    this.deathY = levelJson.world?.deathY ?? this.h + 200;

    // Start
    this.start = Object.assign({ x: 80, y: 220, r: 26 }, levelJson.start ?? {});

    // Platforms
    this.platforms = (levelJson.platforms ?? []).map(
      (p) => new Platform(p.x, p.y, p.w, p.h, p.colour),
    );

    this.cloud = levelJson.cloud;
  }

  drawWorld() {
    // calls a bunch of functions that draw the background and every platform

    background(this.theme.bg);
    push(); //only these rectangles are this style
    rectMode(CORNER); // critical: undo any global rectMode(CENTER) [web:230]
    noStroke();
    fill(this.theme.platform); //fill the rectangles this colour

    for (const p of this.platforms) {
      if (p.colour != undefined) {
        fill(p.colour);
      } else {
        fill(this.theme.platform); //fill the rectangles this colour;
      }
      rect(p.x, p.y, p.w, p.h); // x,y = top-left [web:234]
    }
    pop();

    push();
    rectMode(CENTER); // critical: undo any global rectMode(CENTER) [web:230]
    noStroke();
    fill(this.theme.cloud);

    for (const c of this.cloud) {
      rect(c.x, c.y, c.w, c.h, c.round);
      circle(c.x, c.y - c.h * 0.3, c.h * 1.25);
    }
    pop();
  }
}
