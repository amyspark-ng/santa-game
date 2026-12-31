import { k } from "./kaplay.ts";
import "./scenes/game/game.ts";

k.loadBean();
k.loadSprite("santa", "sprites/santa.png", {
	sliceX: 3,
	anims: {
		"run": {
			from: 1,
			to: 2,
			loop: true,
		},
	},
});
k.loadSprite("floor", "sprites/floor.png");
