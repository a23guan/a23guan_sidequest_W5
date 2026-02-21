class LevelLoader {
  static fromLevelsJson(allData, index) {
    // a bunch of platforms,
    return new WorldLevel(allData.levels[index]); //calls the constructor that creates the world level, indicating all the platforms
  }
}
