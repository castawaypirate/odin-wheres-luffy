import { Router } from "express";

import { getCharacters } from "../controllers/gameController.js";

const gameRouter = Router();

gameRouter.get("/characters", getCharacters);

export default gameRouter;
