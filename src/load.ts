import { k } from "./kaplay.ts";
import "./scenes/game/game.ts";

k.loadSprite("logo", "sprites/logo.png");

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
k.loadSprite("jumper", "sprites/jumper.png");
k.loadSprite("dodger", "sprites/dodger.png");
k.loadSprite("spike", "sprites/spike.png");
k.loadSprite("wall", "sprites/wall.png");
k.loadSprite("coal", "sprites/coal.png");
k.loadSprite("krampus", "sprites/krampus.png", {
	sliceX: 2,
});
k.loadSprite("goblin", "sprites/goblin.png");
k.loadSprite("heart", "sprites/heart.png", {
	sliceX: 2,
});
