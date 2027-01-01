import { k } from "./kaplay.ts";
import "./scenes/game/game.ts";

k.loadSprite("floor", "sprites/floor.png");
k.loadSprite("logo", "sprites/logo.png");
k.loadSprite("gameover", "sprites/gameover.png");
k.loadSprite("heart", "sprites/heart.png", {
	sliceX: 2,
});

k.loadSprite("santa", "sprites/santa.png", {
	sliceX: 3,
	anims: {
		"run": {
			from: 1,
			to: 2,
			loop: true,
			speed: 10,
		},
	},
});

// enemies
k.loadSprite("jumper", "sprites/enemies/jumper.png");
k.loadSprite("bigjumper", "sprites/enemies/bigjumper.png");
k.loadSprite("longjumper", "sprites/enemies/longjumper.png");
k.loadSprite("dodger", "sprites/enemies/dodger.png");
k.loadSprite("spike", "sprites/enemies/spike.png");
k.loadSprite("wall", "sprites/enemies/wall.png");
k.loadSprite("coal", "sprites/enemies/coal.png");
k.loadSprite("goblin", "sprites/enemies/goblin.png");
k.loadSpriteAtlas("sprites/enemies/biter.png", {
	"biterbot": {
		"x": 0,
		"y": 0,
		"sliceX": 1,
		"sliceY": 1,
		"width": 159,
		"height": 75,
	},
	"biterjaw": {
		"x": 0,
		"y": 75,
		"sliceX": 1,
		"sliceY": 1,
		"width": 148,
		"height": 295,
	},
	"bitertop": {
		"x": 0,
		"y": 370,
		"sliceX": 1,
		"sliceY": 1,
		"width": 129,
		"height": 67,
	},
});
k.loadSprite("krampus", "sprites/enemies/krampus.png", {
	sliceX: 2,
});
