
const GameModule = require('./game.js');
const Game = GameModule.Game;  
const GameSavingData = GameModule.GameSavingData;
const loadGame = GameModule.readGameSaving;
const saveGame = GameModule.writeGameSaving;

const game = new Game();
game.start();
