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
k.loadSprite("jumper", "sprites/enemies/jumper.png");
k.loadSprite("bigjumper", "sprites/enemies/bigjumper.png");
k.loadSprite("longjumper", "sprites/enemies/longjumper.png");
k.loadSprite("dodger", "sprites/enemies/dodger.png");
k.loadSprite("spike", "sprites/enemies/spike.png");
k.loadSprite("wall", "sprites/enemies/wall.png");
k.loadSprite("coal", "sprites/enemies/coal.png");
k.loadSprite("krampus", "sprites/enemies/krampus.png", {
	sliceX: 2,
});
k.loadSprite("goblin", "sprites/enemies/goblin.png");
k.loadSprite("heart", "sprites/heart.png", {
	sliceX: 2,
});
