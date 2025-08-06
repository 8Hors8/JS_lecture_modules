
const  Character = require ('./domain.js');

class Game {
  start() {
    console.log('game started');
  }
}

class GameSavingData {
  // тело класса, если нужно
}

function readGameSaving() {
  // тело функции
}

function writeGameSaving() {
  // тело функции
}

module.exports = {
  Game,
  GameSavingData,
  readGameSaving,
  writeGameSaving,
};