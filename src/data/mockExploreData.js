export function fenToEpd(fen) {
  return fen.split(" ").slice(0, 4).join(" ");
}

export const EXPLORE_PRESETS = [
  { label: "Start", moves: [] },
  { label: "London System", moves: ["d4", "d5", "Bf4"] },
  { label: "Jobava London", moves: ["d4", "d5", "Nc3", "Nf6", "Bf4"] },
  { label: "Caro-Kann", moves: ["e4", "c6", "d4", "d5", "e5", "Bf5"] },
  { label: "Slav Defense", moves: ["d4", "d5", "c4", "c6"] },
];

export const MOCK_POSITIONS = {
  // Starting position
  "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -": {
    eco: "A00",
    officialName: "Starting Position",
    customName: "",
    masters: {
      total: 2480120,
      moves: [
        { san: "e4", uci: "e2e4", white: 38, draw: 33, black: 29, games: 1120400 },
        { san: "d4", uci: "d2d4", white: 39, draw: 35, black: 26, games: 890210 },
        { san: "Nf3", uci: "g1f3", white: 37, draw: 38, black: 25, games: 245800 },
        { san: "c4", uci: "c2c4", white: 38, draw: 36, black: 26, games: 192300 },
      ],
    },
    lichess: {
      total: 41200000,
      moves: [
        { san: "e4", uci: "e2e4", white: 49, draw: 5, black: 46, games: 25100000 },
        { san: "d4", uci: "d2d4", white: 50, draw: 5, black: 45, games: 11800000 },
        { san: "Nf3", uci: "g1f3", white: 51, draw: 5, black: 44, games: 2400000 },
        { san: "c4", uci: "c2c4", white: 50, draw: 5, black: 45, games: 1900000 },
      ],
    },
    myGames: {
      total: 142,
      avgOpp: 1794,
      moves: [
        { san: "d4", uci: "d2d4", white: 61, draw: 8, black: 31, games: 68 },
        { san: "e4", uci: "e2e4", white: 44, draw: 7, black: 49, games: 64 },
        { san: "c4", uci: "c2c4", white: 50, draw: 10, black: 40, games: 10 },
      ],
      recentGames: [
        { opp: "Fazraul", rating: 1812, color: "White", result: "Win", opening: "London System", date: "Dec 18" },
        { opp: "VinceCang", rating: 1834, color: "Black", result: "Loss", opening: "Caro-Kann", date: "Dec 19" },
      ],
    },
  },

  // After 1. d4
  "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq -": {
    eco: "A40",
    officialName: "Queen's Pawn Game",
    customName: "My White Base (1. d4)",
    masters: {
      total: 890210,
      moves: [
        { san: "Nf6", uci: "g8f6", white: 38, draw: 36, black: 26, games: 512000 },
        { san: "d5", uci: "d7d5", white: 39, draw: 36, black: 25, games: 274000 },
        { san: "e6", uci: "e7e6", white: 38, draw: 33, black: 29, games: 41200 },
        { san: "f5", uci: "f7f5", white: 43, draw: 29, black: 28, games: 24500 },
      ],
    },
    lichess: {
      total: 11800000,
      moves: [
        { san: "d5", uci: "d7d5", white: 49, draw: 5, black: 46, games: 6420000 },
        { san: "Nf6", uci: "g8f6", white: 50, draw: 5, black: 45, games: 3810000 },
        { san: "e6", uci: "e7e6", white: 51, draw: 5, black: 44, games: 690000 },
      ],
    },
    myGames: {
      total: 68,
      avgOpp: 1802,
      moves: [
        { san: "d5", uci: "d7d5", white: 62, draw: 8, black: 30, games: 41 },
        { san: "Nf6", uci: "g8f6", white: 58, draw: 10, black: 32, games: 21 },
        { san: "e6", uci: "e7e6", white: 67, draw: 0, black: 33, games: 6 },
      ],
      recentGames: [
        { opp: "Zangop19", rating: 1798, color: "White", result: "Win", opening: "London System", date: "Dec 19" },
        { opp: "stronk7", rating: 1809, color: "White", result: "Win", opening: "Jobava London", date: "Dec 19" },
      ],
    },
  },

  // After 1. d4 d5
  "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq -": {
    eco: "D00",
    officialName: "Queen's Pawn Game",
    customName: "1. d4 d5 Hub",
    masters: {
      total: 274000,
      moves: [
        { san: "c4", uci: "c2c4", white: 40, draw: 36, black: 24, games: 205000 },
        { san: "Nf3", uci: "g1f3", white: 38, draw: 36, black: 26, games: 39400 },
        { san: "Bf4", uci: "c1f4", white: 39, draw: 34, black: 27, games: 21800 },
        { san: "Nc3", uci: "b1c3", white: 41, draw: 29, black: 30, games: 6200 },
      ],
    },
    lichess: {
      total: 6420000,
      moves: [
        { san: "Bf4", uci: "c1f4", white: 51, draw: 5, black: 44, games: 2350000 },
        { san: "c4", uci: "c2c4", white: 50, draw: 5, black: 45, games: 2180000 },
        { san: "Nf3", uci: "g1f3", white: 49, draw: 5, black: 46, games: 1090000 },
        { san: "Nc3", uci: "b1c3", white: 50, draw: 4, black: 46, games: 520000 },
      ],
    },
    myGames: {
      total: 41,
      avgOpp: 1805,
      moves: [
        { san: "Bf4", uci: "c1f4", white: 66, draw: 7, black: 27, games: 29 },
        { san: "Nc3", uci: "b1c3", white: 57, draw: 14, black: 29, games: 7 },
        { san: "c4", uci: "c2c4", white: 40, draw: 0, black: 60, games: 5 },
      ],
      recentGames: [
        { opp: "Fazraul", rating: 1812, color: "White", result: "Win", opening: "London System", date: "Dec 18" },
      ],
    },
  },

  // After 1. d4 d5 2. Bf4
  "rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq -": {
    eco: "D00",
    officialName: "Queen's Pawn Game: London System",
    customName: "London System — Main Setup",
    masters: {
      total: 21800,
      moves: [
        { san: "Nf6", uci: "g8f6", white: 39, draw: 34, black: 27, games: 12400 },
        { san: "c5", uci: "c7c5", white: 40, draw: 31, black: 29, games: 5100 },
        { san: "e6", uci: "e7e6", white: 38, draw: 35, black: 27, games: 2600 },
        { san: "Bf5", uci: "c8f5", white: 41, draw: 33, black: 26, games: 1450 },
      ],
    },
    lichess: {
      total: 2350000,
      moves: [
        { san: "Nf6", uci: "g8f6", white: 51, draw: 5, black: 44, games: 1080000 },
        { san: "Bf5", uci: "c8f5", white: 52, draw: 5, black: 43, games: 410000 },
        { san: "c5", uci: "c7c5", white: 48, draw: 5, black: 47, games: 390000 },
        { san: "e6", uci: "e7e6", white: 52, draw: 5, black: 43, games: 320000 },
      ],
    },
    myGames: {
      total: 29,
      avgOpp: 1811,
      moves: [
        { san: "Nf6", uci: "g8f6", white: 69, draw: 6, black: 25, games: 16 },
        { san: "c5", uci: "c7c5", white: 50, draw: 12, black: 38, games: 8 },
        { san: "Bf5", uci: "c8f5", white: 80, draw: 0, black: 20, games: 5 },
      ],
      recentGames: [
        { opp: "Thx_for_ss", rating: 1791, color: "White", result: "Win", opening: "London vs c5", date: "Dec 18" },
      ],
    },
  },

  // After 1. d4 d5 2. Nc3 Nf6 3. Bf4
  "rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq -": {
    eco: "D00",
    officialName: "Queen's Pawn Game: Rapport-Jobava System",
    customName: "Jobava London Attack",
    masters: {
      total: 4120,
      moves: [
        { san: "e6", uci: "e7e6", white: 40, draw: 30, black: 30, games: 1420 },
        { san: "c5", uci: "c7c5", white: 38, draw: 29, black: 33, games: 1180 },
        { san: "a6", uci: "a7a6", white: 41, draw: 31, black: 28, games: 860 },
        { san: "Bf5", uci: "c8f5", white: 42, draw: 28, black: 30, games: 660 },
      ],
    },
    lichess: {
      total: 420000,
      moves: [
        { san: "Bf5", uci: "c8f5", white: 52, draw: 4, black: 44, games: 135000 },
        { san: "e6", uci: "e7e6", white: 53, draw: 4, black: 43, games: 118000 },
        { san: "c5", uci: "c7c5", white: 48, draw: 5, black: 47, games: 89000 },
      ],
    },
    myGames: {
      total: 7,
      avgOpp: 1806,
      moves: [
        { san: "e6", uci: "e7e6", white: 75, draw: 0, black: 25, games: 4 },
        { san: "Bf5", uci: "c8f5", white: 33, draw: 34, black: 33, games: 3 },
      ],
      recentGames: [
        { opp: "stronk7", rating: 1809, color: "White", result: "Win", opening: "Jobava London", date: "Dec 19" },
      ],
    },
  },

  // After 1. e4
  "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -": {
    eco: "B00",
    officialName: "King's Pawn Game",
    customName: "Caro-Kann Trigger",
    masters: {
      total: 1120400,
      moves: [
        { san: "c5", uci: "c7c5", white: 37, draw: 34, black: 29, games: 520100 },
        { san: "e5", uci: "e7e5", white: 38, draw: 35, black: 27, games: 310200 },
        { san: "e6", uci: "e7e6", white: 40, draw: 32, black: 28, games: 132000 },
        { san: "c6", uci: "c7c6", white: 39, draw: 34, black: 27, games: 98400 },
      ],
    },
    lichess: {
      total: 25100000,
      moves: [
        { san: "e5", uci: "e7e5", white: 50, draw: 5, black: 45, games: 11400000 },
        { san: "c5", uci: "c7c5", white: 48, draw: 5, black: 47, games: 6100000 },
        { san: "c6", uci: "c7c6", white: 48, draw: 5, black: 47, games: 3400000 },
        { san: "e6", uci: "e7e6", white: 49, draw: 5, black: 46, games: 2700000 },
      ],
    },
    myGames: {
      total: 64,
      avgOpp: 1791,
      moves: [
        { san: "c6", uci: "c7c6", white: 41, draw: 8, black: 51, games: 59 },
        { san: "e5", uci: "e7e5", white: 60, draw: 0, black: 40, games: 5 },
      ],
      recentGames: [
        { opp: "VinceCang", rating: 1834, color: "Black", result: "Loss", opening: "Caro-Kann Advance", date: "Dec 19" },
      ],
    },
  },

  // After 1. e4 c6 2. d4 d5 3. e5 Bf5
  "rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/8/PPP2PPP/RNBQKBNR w KQkq -": {
    eco: "B12",
    officialName: "Caro-Kann Defense: Advance Variation",
    customName: "Caro-Kann Advance (Bf5)",
    masters: {
      total: 29400,
      moves: [
        { san: "Nf3", uci: "g1f3", white: 39, draw: 33, black: 28, games: 11200 },
        { san: "h4", uci: "h2h4", white: 41, draw: 30, black: 29, games: 6400 },
        { san: "Nc3", uci: "b1c3", white: 38, draw: 32, black: 30, games: 4100 },
        { san: "Nd2", uci: "b1d2", white: 38, draw: 34, black: 28, games: 2900 },
      ],
    },
    lichess: {
      total: 1240000,
      moves: [
        { san: "Nf3", uci: "g1f3", white: 48, draw: 5, black: 47, games: 420000 },
        { san: "Nc3", uci: "b1c3", white: 47, draw: 5, black: 48, games: 280000 },
        { san: "Bd3", uci: "f1d3", white: 46, draw: 5, black: 49, games: 210000 },
        { san: "h4", uci: "h2h4", white: 51, draw: 4, black: 45, games: 175000 },
      ],
    },
    myGames: {
      total: 18,
      avgOpp: 1808,
      moves: [
        { san: "Nf3", uci: "g1f3", white: 38, draw: 12, black: 50, games: 8 },
        { san: "Nc3", uci: "b1c3", white: 33, draw: 0, black: 67, games: 6 },
        { san: "h4", uci: "h2h4", white: 50, draw: 0, black: 50, games: 4 },
      ],
      recentGames: [
        { opp: "Hthinh2k8oce", rating: 1829, color: "Black", result: "Loss", opening: "Caro-Kann Advance", date: "Dec 19" },
      ],
    },
  },

  // After 1. d4 d5 2. c4 c6
  "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq -": {
    eco: "D10",
    officialName: "Slav Defense",
    customName: "Slav Core (Black vs 1. d4)",
    masters: {
      total: 74500,
      moves: [
        { san: "Nf3", uci: "g1f3", white: 39, draw: 38, black: 23, games: 42100 },
        { san: "Nc3", uci: "b1c3", white: 40, draw: 35, black: 25, games: 19800 },
        { san: "cxd5", uci: "c4d5", white: 34, draw: 44, black: 22, games: 11200 },
      ],
    },
    lichess: {
      total: 840000,
      moves: [
        { san: "Nf3", uci: "g1f3", white: 49, draw: 6, black: 45, games: 310000 },
        { san: "Nc3", uci: "b1c3", white: 48, draw: 5, black: 47, games: 245000 },
        { san: "cxd5", uci: "c4d5", white: 48, draw: 6, black: 46, games: 210000 },
      ],
    },
    myGames: {
      total: 14,
      avgOpp: 1796,
      moves: [
        { san: "cxd5", uci: "c4d5", white: 33, draw: 17, black: 50, games: 6 },
        { san: "Nf3", uci: "g1f3", white: 40, draw: 0, black: 60, games: 5 },
        { san: "Nc3", uci: "b1c3", white: 67, draw: 0, black: 33, games: 3 },
      ],
      recentGames: [
        { opp: "blackshovon", rating: 1817, color: "Black", result: "Loss", opening: "Slav Defense", date: "Dec 18" },
      ],
    },
  },
};