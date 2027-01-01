import { GameObj, TimerComp } from "kaplay";
import { getCurrentGameSave } from "./functions/createGameSave.ts";

export const GLOBAL_STATE = {
	speed: 1,
	gameSave: getCurrentGameSave(),
};

export default GLOBAL_STATE;
