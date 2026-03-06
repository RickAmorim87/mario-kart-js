// ============================================================
//  Mario Kart.JS — Game Engine
//  Lógica central da corrida
// ============================================================

const {
  BLOCK_CONFIG,
  rollDice,
  randomTrackBlock,
  sleep,
  separator,
  center,
  Colors: C,
} = require("./utils");

/**
 * Exibe o cabeçalho da corrida
 */
async function printHeader(p1, p2) {
  console.clear();
  console.log(C.yellow + C.bright);
  console.log(separator("═"));
  console.log(center("🏆  MARIO KART.JS  🏆"));
  console.log(center("Simulador de Corrida — Node.js Edition"));
  console.log(separator("═") + C.reset);
  console.log();
  console.log(
    C.cyan +
      center(`${p1.emoji}  ${p1.name.toUpperCase()}  vs  ${p2.name.toUpperCase()}  ${p2.emoji}`) +
      C.reset
  );
  console.log(C.white + separator() + C.reset);
  console.log();

  // Stats dos jogadores
  printCharacterCard(p1);
  console.log(C.yellow + "  " + center("⚡ VS ⚡", 51) + C.reset);
  printCharacterCard(p2);
  console.log();

  await sleep(1500);
}

/**
 * Exibe o card de um personagem
 */
function printCharacterCard(player) {
  console.log(
    C.bright +
      `  ${player.emoji}  ${player.name.padEnd(14)} ` +
      C.yellow +
      `⚡${player.velocidade} ` +
      C.cyan +
      `🔄${player.manobrabilidade} ` +
      C.red +
      `💪${player.poder}` +
      C.reset
  );
}

/**
 * Processa uma rodada de RETA ou CURVA (quem soma mais, ganha +1 ponto)
 */
async function processSpeedRound(block, p1, p2, score) {
  const config = BLOCK_CONFIG[block];
  const attr = config.attr;

  const dice1 = rollDice();
  const dice2 = rollDice();

  const total1 = dice1 + p1[attr];
  const total2 = dice2 + p2[attr];

  console.log(
    `  ${p1.emoji} ${p1.name}: 🎲 ${dice1} + ${attr}(${p1[attr]}) = ${C.bright}${total1}${C.reset}`
  );
  console.log(
    `  ${p2.emoji} ${p2.name}: 🎲 ${dice2} + ${attr}(${p2[attr]}) = ${C.bright}${total2}${C.reset}`
  );
  console.log();

  if (total1 > total2) {
    score.p1++;
    console.log(
      C.green +
        `  🏅 ${p1.name} venceu esta rodada! (+1 ponto)` +
        C.reset
    );
  } else if (total2 > total1) {
    score.p2++;
    console.log(
      C.green +
        `  🏅 ${p2.name} venceu esta rodada! (+1 ponto)` +
        C.reset
    );
  } else {
    console.log(C.yellow + `  🤝 Empate! Nenhum ponto desta rodada.` + C.reset);
  }
}

/**
 * Processa uma rodada de CONFRONTO (quem perde, perde -1 ponto)
 */
async function processConfrontationRound(p1, p2, score) {
  const dice1 = rollDice();
  const dice2 = rollDice();

  const total1 = dice1 + p1.poder;
  const total2 = dice2 + p2.poder;

  console.log(
    `  ${p1.emoji} ${p1.name}: 🎲 ${dice1} + poder(${p1.poder}) = ${C.bright}${total1}${C.reset}`
  );
  console.log(
    `  ${p2.emoji} ${p2.name}: 🎲 ${dice2} + poder(${p2.poder}) = ${C.bright}${total2}${C.reset}`
  );
  console.log();

  if (total1 > total2) {
    score.p2 = Math.max(0, score.p2 - 1);
    console.log(
      C.red +
        `  💥 ${p2.name} foi atingido e perdeu 1 ponto! (mín: 0)` +
        C.reset
    );
  } else if (total2 > total1) {
    score.p1 = Math.max(0, score.p1 - 1);
    console.log(
      C.red +
        `  💥 ${p1.name} foi atingido e perdeu 1 ponto! (mín: 0)` +
        C.reset
    );
  } else {
    console.log(C.yellow + `  🤝 Empate no confronto! Ninguém perde ponto.` + C.reset);
  }
}

/**
 * Exibe o placar atual
 */
function printScoreboard(p1, p2, score) {
  console.log();
  console.log(C.white + "  " + separator("·", 51) + C.reset);
  console.log(
    C.bright +
      `  📊 Placar  →  ${p1.emoji} ${p1.name}: ${score.p1}  |  ${p2.emoji} ${p2.name}: ${score.p2}` +
      C.reset
  );
  console.log(C.white + "  " + separator("·", 51) + C.reset);
  console.log();
}

/**
 * Exibe o resultado final da corrida
 */
async function printResults(p1, p2, score) {
  await sleep(500);
  console.log();
  console.log(C.yellow + C.bright + separator("═") + C.reset);
  console.log(C.yellow + C.bright + center("🏆  RESULTADO FINAL  🏆") + C.reset);
  console.log(C.yellow + C.bright + separator("═") + C.reset);
  console.log();
  console.log(
    C.bright + `  ${p1.emoji}  ${p1.name.padEnd(15)} ${score.p1} ponto(s)` + C.reset
  );
  console.log(
    C.bright + `  ${p2.emoji}  ${p2.name.padEnd(15)} ${score.p2} ponto(s)` + C.reset
  );
  console.log();

  if (score.p1 > score.p2) {
    console.log(
      C.bgGreen + C.bright + center(` 🥇 ${p1.name.toUpperCase()} VENCE A CORRIDA! 🎉 `) + C.reset
    );
  } else if (score.p2 > score.p1) {
    console.log(
      C.bgGreen + C.bright + center(` 🥇 ${p2.name.toUpperCase()} VENCE A CORRIDA! 🎉 `) + C.reset
    );
  } else {
    console.log(
      C.bgYellow + C.bright + center(" 🤝 EMPATE! Ambos os pilotos são incríveis! ") + C.reset
    );
  }

  console.log();
  console.log(C.yellow + C.bright + separator("═") + C.reset);
  console.log();
}

/**
 * Executa a corrida completa entre dois personagens
 * @param {Object} player1 - personagem 1
 * @param {Object} player2 - personagem 2
 * @param {number} totalRounds - número de rodadas (padrão: 5)
 */
async function startRace(player1, player2, totalRounds = 5) {
  await printHeader(player1, player2);

  const score = { p1: 0, p2: 0 };

  console.log(C.magenta + C.bright + center(`🚦 CORRIDA INICIADA — ${totalRounds} RODADAS 🚦`) + C.reset);
  console.log(C.white + separator() + C.reset);
  console.log();

  for (let round = 1; round <= totalRounds; round++) {
    const block = randomTrackBlock();
    const config = BLOCK_CONFIG[block];

    console.log(
      C.cyan + C.bright + `  Rodada ${round}/${totalRounds} — ${config.label}` + C.reset
    );
    console.log(C.white + `  ${config.description}` + C.reset);
    console.log();

    await sleep(300);

    if (block === "CONFRONTO") {
      await processConfrontationRound(player1, player2, score);
    } else {
      await processSpeedRound(block, player1, player2, score);
    }

    printScoreboard(player1, player2, score);
    await sleep(600);
  }

  await printResults(player1, player2, score);

  return score;
}

module.exports = { startRace };
