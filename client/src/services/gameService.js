import apiService from "./apiService.js";

class GameService {
  getCharacters(options = {}) {
    return apiService.get("/characters", options);
  }
}

export default new GameService();
