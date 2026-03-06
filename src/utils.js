// ============================================================
//  Mario Kart.JS — Utils
// ============================================================

const TRACK_BLOCKS = ["RETA", "CURVA", "CONFRONTO"];

const BLOCK_CONFIG = {
  RETA: {
    label: "🏁 RETA",
    attr: "velocidade",
    description: "Velocidade máxima na reta!",
  },
  CURVA: {
    label: "🔄 CURVA",
    attr: "manobrabilidade",
    description: "Cuidado com a curva fechada!",
  },
  CONFRONTO: {
    label: "💥 CONFRONTO",
    attr: "poder",
    description: "Hora do confronto direto!",
  },
};

/**
 * Rola um dado de N lados (padrão: 6)
 * @param {number} sides
 * @returns {number}
 */
function rollDice(sides = 6) {
  return Math.floor(Math.random() * sides) + 1;
}

/**
 * Sorteia aleatoriamente um bloco de pista
 * @returns {string}
 */
function randomTrackBlock() {
  const index = Math.floor(Math.random() * TRACK_BLOCKS.length);
  return TRACK_BLOCKS[index];
}

/**
 * Pausa assíncrona (para efeito de "animação" no console)
 * @param {number} ms
 * @returns {Promise<void>}
 */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Linha separadora decorativa
 */
function separator(char = "─", length = 55) {
  return char.repeat(length);
}

/**
 * Centraliza um texto em uma largura fixa
 */
function center(text, width = 55) {
  const clean = text.replace(/\x1b\[[0-9;]*m/g, ""); // remove ANSI
  const pad = Math.max(0, Math.floor((width - clean.length) / 2));
  return " ".repeat(pad) + text;
}

// Cores ANSI simples
const Colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  yellow: "\x1b[33m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  red: "\x1b[31m",
  magenta: "\x1b[35m",
  blue: "\x1b[34m",
  white: "\x1b[37m",
  bgRed: "\x1b[41m",
  bgGreen: "\x1b[42m",
  bgYellow: "\x1b[43m",
  bgBlue: "\x1b[44m",
};

module.exports = {
  TRACK_BLOCKS,
  BLOCK_CONFIG,
  rollDice,
  randomTrackBlock,
  sleep,
  separator,
  center,
  Colors,
};
