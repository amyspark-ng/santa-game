import { k } from "./kaplay.ts";
import "./functions/loadingScreen.ts";
import "./load.ts";
import GLOBAL_STATE from "./globalState.ts";
import { updateGameSave } from "./functions/createGameSave.ts";

k.onLoad(() => {
	if (GLOBAL_STATE.gameSave.firstTime) {
		GLOBAL_STATE.gameSave.firstTime = false;
		updateGameSave();
	}

	if (import.meta.env.DEV) k.go("game");
	else k.go("ready");
});

k.go("game");
