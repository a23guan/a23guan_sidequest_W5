class Camera {
  constructor(viewW, viewH) {
    this.x = 0;
    this.y = 0;

    //what the cam sees
    this.viewW = viewW;
    this.viewH = viewH;
  }

  followSideScrollerX(targetX, lerpAmt) {
    const desired = targetX - this.viewW / 2;
    this.x = lerp(this.x, desired, lerpAmt);
  }

  clampToWorld(worldW, worldH) {
    const maxX = max(0, worldW - this.viewW);
    const maxY = max(0, worldH - this.viewH);
    this.x = constrain(this.x, 0, maxX);
    this.y = constrain(this.y, 0, maxY);
  }

  begin() {
    push();
    translate(-this.x, -this.y);
  }
  end() {
    pop();
  }
}
