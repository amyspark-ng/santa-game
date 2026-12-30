import { getCurrentGameSave } from "./functions/createGameSave.ts";

export const GLOBAL_STATE = {
	gameSave: getCurrentGameSave(),
};

export default GLOBAL_STATE;
