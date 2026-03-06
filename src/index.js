// ============================================================
//  Mario Kart.JS — Entry Point
//  Para mudar os personagens, edite as variáveis abaixo!
// ============================================================

const { CHARACTERS } = require("./characters");
const { startRace } = require("./gameEngine");

// 🎮 Escolha dois personagens para a corrida:
// mario | peach | yoshi | bowser | luigi | donkeyKong
const player1 = CHARACTERS.mario;
const player2 = CHARACTERS.bowser;

const TOTAL_ROUNDS = 5;

(async () => {
  await startRace(player1, player2, TOTAL_ROUNDS);
})();
