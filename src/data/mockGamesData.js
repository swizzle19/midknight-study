import { Chess } from "chess.js";

function buildTimeline(rawMoves) {
  const chess = new Chess();
  const moves = [];

  for (let i = 0; i < rawMoves.length; i++) {
    const item = rawMoves[i];
    const prevFen = chess.fen();
    const played = chess.move(item.san);
    if (!played) break;

    let bestFrom = null;
    let bestTo = null;
    if (item.bestSan) {
      const prevBoard = new Chess(prevFen);
      const bestMove = prevBoard.move(item.bestSan);
      if (bestMove) {
        bestFrom = bestMove.from;
        bestTo = bestMove.to;
      }
    }

    moves.push({
      ply: i + 1,
      moveNumber: Math.floor(i / 2) + 1,
      side: i % 2 === 0 ? "w" : "b",
      san: played.san,
      from: played.from,
      to: played.to,
      prevFen,
      fen: chess.fen(),
      evalCp: item.evalCp,
      evalText: item.evalText,
      clockSec: item.clockSec,
      spentSec: item.spentSec,
      classification: item.classification,
      isRepertoireBook: Boolean(item.isRepertoireBook),
      bestSan: item.bestSan || played.san,
      bestFrom,
      bestTo,
      multiPv: item.multiPv || [
        {
          evalText: item.evalText,
          firstMove: item.bestSan || played.san,
          line: `${item.bestSan || played.san} ...`,
        },
      ],
      explainer: item.explainer || "Standard developing move keeping balance.",
      refutationSans: item.refutationSans || [],
    });
  }

  const firstFour = moves
    .slice(0, 4)
    .map((m, idx) => (idx % 2 === 0 ? `${m.moveNumber}. ${m.san}` : m.san))
    .join(" ");

  return {
    moves,
    finalFen: chess.fen(),
    pgn: chess.pgn(),
    moveCount: Math.ceil(moves.length / 2),
    snippet: `${firstFour} ... ${Math.ceil(moves.length / 2)} moves`,
  };
}

const RAW_GAMES = [
  {
    id: "g-1",
    lichessUrl: "https://lichess.org",
    playedAt: "2026-12-20T13:34:00",
    timeLabel: "13:34",
    timeControl: "10+0",
    speed: "Rapid",
    userColor: "black",
    userRating: 1821,
    opponent: "VinceCang",
    oppRating: 1834,
    result: "L",
    ratingDelta: -5,
    termination: "Black resigned",
    eco: "B12",
    opening: "Caro-Kann Defense: Advance Variation",
    accuracy: {
      user: { opening: 84, middlegame: 71, endgame: 66, total: 74.2 },
      opp: { opening: 91, middlegame: 88, endgame: 85, total: 88.4 },
    },
    estimatedRating: {
      user: 1740,
      opp: 1920,
      userPhases: { opening: 1820, middlegame: 1710, endgame: 1650 },
      oppPhases: { opening: 1940, middlegame: 1910, endgame: 1880 },
    },
    deviation: {
      moveNumber: 4,
      plyIndex: 7,
      playedSan: "4...Nd7?",
      bookSan: "4...e6",
      evalSwing: "-1.9",
      note: "Left your Caro-Kann tree on move 4; allowed early kingside pawn storm.",
    },
    stockfish: {
      blunders: 2,
      mistakes: 3,
      inaccuracies: 2,
      missedWins: 0,
      bestNote:
        "Best try was 4...e6 followed by c5 to challenge White's center before castling.",
    },
    classifications: {
      user: { brilliant: 0, great: 1, best: 4, excellent: 2, good: 2, book: 3, inaccuracy: 1, mistake: 1, miss: 0, blunder: 2 },
      opp: { brilliant: 0, great: 2, best: 6, excellent: 3, good: 1, book: 3, inaccuracy: 0, mistake: 0, miss: 0, blunder: 0 },
    },
    rawMoves: [
      { san: "e4", evalCp: 20, evalText: "+0.2", clockSec: 598, spentSec: 2, classification: "book", isRepertoireBook: true, explainer: "King's Pawn opening — claims central space immediately." },
      { san: "c6", evalCp: 30, evalText: "+0.3", clockSec: 596, spentSec: 4, classification: "book", isRepertoireBook: true, explainer: "Caro-Kann Defense — prepares d5 with pawn support." },
      { san: "d4", evalCp: 30, evalText: "+0.3", clockSec: 593, spentSec: 5, classification: "book", isRepertoireBook: true, explainer: "Claims the full pawn center." },
      { san: "d5", evalCp: 35, evalText: "+0.4", clockSec: 590, spentSec: 6, classification: "book", isRepertoireBook: true, explainer: "Strikes directly at White's e4 pawn." },
      { san: "e5", evalCp: 30, evalText: "+0.3", clockSec: 584, spentSec: 9, classification: "book", isRepertoireBook: true, explainer: "Advance Variation — gains space and clamps down on f6." },
      {
        san: "Bf5",
        evalCp: 25,
        evalText: "+0.3",
        clockSec: 581,
        spentSec: 9,
        classification: "book",
        isRepertoireBook: true,
        multiPv: [
          { evalText: "+0.3", firstMove: "Nf3", line: "4. Nf3 e6 5. Be2 c5" },
          { evalText: "+0.2", firstMove: "h4", line: "4. h4 h5 5. Bg5 Qb6" },
        ],
        explainer: "Core Caro-Kann idea: gets the light-squared bishop outside the chain before e6.",
      },
      {
        san: "Nc3",
        evalCp: 20,
        evalText: "+0.2",
        clockSec: 572,
        spentSec: 12,
        classification: "good",
        multiPv: [
          { evalText: "+0.2", firstMove: "e6", line: "4...e6 5. g4 Bg6 6. Nge2 c5" },
          { evalText: "+0.5", firstMove: "Qb6", line: "4...Qb6 5. Nf3 e6" },
        ],
        explainer: "Develops a piece and prepares g4 or Nce2 ideas.",
      },
      {
        san: "Nd7",
        evalCp: 190,
        evalText: "+1.9",
        clockSec: 545,
        spentSec: 36,
        classification: "blunder",
        bestSan: "e6",
        multiPv: [
          { evalText: "+0.2", firstMove: "e6", line: "4...e6 5. g4 Bg6 6. Nge2 c5" },
          { evalText: "+0.5", firstMove: "Qb6", line: "4...Qb6 5. Nf3 e6" },
        ],
        explainer: "Blunder & Deviation: 4...Nd7 blocks the queen and leaves the f5 bishop exposed to g4 without e6 counterplay.",
        refutationSans: ["g4", "Bg6", "h4", "h6", "h5", "Bh7"],
      },
      { san: "g4", evalCp: 195, evalText: "+2.0", clockSec: 558, spentSec: 14, classification: "best", explainer: "Immediately punishes the passive knight by seizing kingside space." },
      { san: "Bg6", evalCp: 210, evalText: "+2.1", clockSec: 518, spentSec: 27, classification: "good", explainer: "Forced retreat; the bishop is now cramped." },
      { san: "h4", evalCp: 220, evalText: "+2.2", clockSec: 540, spentSec: 18, classification: "best", explainer: "Threatens h5 to trap the g6 bishop completely." },
      {
        san: "e6",
        evalCp: 460,
        evalText: "+4.6",
        clockSec: 460,
        spentSec: 58,
        classification: "blunder",
        bestSan: "h5",
        multiPv: [
          { evalText: "+1.9", firstMove: "h5", line: "6...h5 7. e6 Ndf6 8. g5" },
          { evalText: "+2.3", firstMove: "h6", line: "6...h6 7. h5 Bh7 8. e6" },
        ],
        explainer: "Blunder: Allows 7. h5, trapping the g6 bishop with no escape square left.",
        refutationSans: ["h5", "Be4", "f3"],
      },
      { san: "h5", evalCp: 470, evalText: "+4.7", clockSec: 526, spentSec: 14, classification: "great", explainer: "Traps the light-squared bishop cleanly." },
      { san: "Be4", evalCp: 490, evalText: "+4.9", clockSec: 422, spentSec: 38, classification: "mistake", bestSan: "Bb4", explainer: "Desperation; f3 wins the piece outright." },
      { san: "f3", evalCp: 510, evalText: "+5.1", clockSec: 512, spentSec: 14, classification: "best", explainer: "Wins the trapped bishop—Black resigned shortly after." },
    ],
  },
  {
    id: "g-2",
    lichessUrl: "https://lichess.org",
    playedAt: "2026-12-20T12:15:00",
    timeLabel: "12:15",
    timeControl: "10+0",
    speed: "Rapid",
    userColor: "white",
    userRating: 1826,
    opponent: "stronk7",
    oppRating: 1809,
    result: "W",
    ratingDelta: +6,
    termination: "Black resigned",
    eco: "D00",
    opening: "Queen's Pawn Game: Jobava London System",
    accuracy: {
      user: { opening: 94, middlegame: 88, endgame: 85, total: 89.6 },
      opp: { opening: 81, middlegame: 74, endgame: 70, total: 75.1 },
    },
    estimatedRating: {
      user: 1960,
      opp: 1750,
      userPhases: { opening: 1980, middlegame: 1920, endgame: 1890 },
      oppPhases: { opening: 1810, middlegame: 1730, endgame: 1690 },
    },
    deviation: null,
    stockfish: {
      blunders: 0,
      mistakes: 1,
      inaccuracies: 1,
      missedWins: 0,
      bestNote: "Clean Nb5 pressure won material on c7 and converted with zero blunders.",
    },
    classifications: {
      user: { brilliant: 0, great: 2, best: 6, excellent: 2, good: 1, book: 3, inaccuracy: 0, mistake: 0, miss: 0, blunder: 0 },
      opp: { brilliant: 0, great: 0, best: 4, excellent: 2, good: 2, book: 3, inaccuracy: 1, mistake: 1, miss: 0, blunder: 1 },
    },
    rawMoves: [
      { san: "d4", evalCp: 20, evalText: "+0.2", clockSec: 599, spentSec: 1, classification: "book", isRepertoireBook: true, explainer: "Opening move — claims d4 and opens the c1 bishop diagonal." },
      { san: "d5", evalCp: 20, evalText: "+0.2", clockSec: 597, spentSec: 3, classification: "book", isRepertoireBook: true, explainer: "Classical symmetrical reply." },
      { san: "Nc3", evalCp: 15, evalText: "+0.2", clockSec: 594, spentSec: 5, classification: "book", isRepertoireBook: true, explainer: "Jobava London setup — prepares Bf4 and tactical Nb5 threats." },
      { san: "Nf6", evalCp: 20, evalText: "+0.2", clockSec: 591, spentSec: 6, classification: "book", isRepertoireBook: true, explainer: "Develops naturally and controls e4." },
      { san: "Bf4", evalCp: 25, evalText: "+0.3", clockSec: 588, spentSec: 6, classification: "book", isRepertoireBook: true, explainer: "Targets c7 immediately—paired with Nc3 this creates Nb5 threats." },
      { san: "e6", evalCp: 35, evalText: "+0.4", clockSec: 579, spentSec: 12, classification: "book", isRepertoireBook: false, explainer: "Solid, but leaves c7 defended only by the king." },
      { san: "Nb5", evalCp: 65, evalText: "+0.7", clockSec: 570, spentSec: 18, classification: "great", explainer: "Signature Jobava strike! Threatens Nxc7+ forking King and Rook." },
      { san: "Bd6", evalCp: 180, evalText: "+1.8", clockSec: 540, spentSec: 39, classification: "mistake", bestSan: "Na6", explainer: "Allows Nxd6+ cxd6, wrecking Black's pawn structure and winning the bishop pair." },
      { san: "Nxd6+", evalCp: 185, evalText: "+1.9", clockSec: 556, spentSec: 14, classification: "best", explainer: "Eliminates Black's strong dark-squared bishop with check." },
      { san: "cxd6", evalCp: 180, evalText: "+1.8", clockSec: 534, spentSec: 6, classification: "good", explainer: "Forced recapture; doubles pawns on the d-file." },
      { san: "e3", evalCp: 190, evalText: "+1.9", clockSec: 542, spentSec: 14, classification: "best", explainer: "Consolidates d4 and prepares Nf3 + Bd3." },
      { san: "O-O", evalCp: 205, evalText: "+2.1", clockSec: 515, spentSec: 19, classification: "good", explainer: "Gets the king safe, though White's position is already dominant." },
      { san: "Nf3", evalCp: 215, evalText: "+2.2", clockSec: 528, spentSec: 14, classification: "best", explainer: "Clean development with a lasting structural advantage." },
    ],
  },
  {
    id: "g-3",
    lichessUrl: "https://lichess.org",
    playedAt: "2026-12-19T18:31:00",
    timeLabel: "18:31",
    timeControl: "10+0",
    speed: "Rapid",
    userColor: "black",
    userRating: 1815,
    opponent: "blackshovon",
    oppRating: 1817,
    result: "L",
    ratingDelta: -6,
    termination: "Black resigned",
    eco: "D10",
    opening: "Slav Defense: Classical Line",
    accuracy: {
      user: { opening: 86, middlegame: 74, endgame: 69, total: 76.4 },
      opp: { opening: 82, middlegame: 85, endgame: 81, total: 83.2 },
    },
    estimatedRating: {
      user: 1755,
      opp: 1875,
      userPhases: { opening: 1840, middlegame: 1740, endgame: 1680 },
      oppPhases: { opening: 1810, middlegame: 1890, endgame: 1850 },
    },
    deviation: {
      moveNumber: 5,
      plyIndex: 9,
      playedSan: "5...Nbd7?",
      bookSan: "5...dxc4",
      evalSwing: "-2.1",
      note: "Swung from a comfortable Black edge (-1.2) back into White's favor (+1.6).",
    },
    stockfish: {
      blunders: 1,
      mistakes: 2,
      inaccuracies: 1,
      missedWins: 1,
      bestNote: "You outplayed White in the opening (-1.2) before allowing e4 central expansion.",
    },
    classifications: {
      user: { brilliant: 0, great: 1, best: 4, excellent: 2, good: 2, book: 3, inaccuracy: 1, mistake: 1, miss: 1, blunder: 1 },
      opp: { brilliant: 0, great: 1, best: 4, excellent: 2, good: 2, book: 3, inaccuracy: 1, mistake: 1, miss: 0, blunder: 0 },
    },
    rawMoves: [
      { san: "d4", evalCp: 20, evalText: "+0.2", clockSec: 598, spentSec: 2, classification: "book", isRepertoireBook: true, explainer: "Queen's Pawn opening." },
      { san: "d5", evalCp: 20, evalText: "+0.2", clockSec: 596, spentSec: 4, classification: "book", isRepertoireBook: true, explainer: "Claims equal central space." },
      { san: "c4", evalCp: 25, evalText: "+0.3", clockSec: 592, spentSec: 6, classification: "book", isRepertoireBook: true, explainer: "Queen's Gambit — challenges d5 from the flank." },
      { san: "c6", evalCp: 30, evalText: "+0.3", clockSec: 589, spentSec: 7, classification: "book", isRepertoireBook: true, explainer: "Slav Defense — defends d5 while keeping the c8 bishop free." },
      { san: "Nf3", evalCp: 25, evalText: "+0.3", clockSec: 585, spentSec: 7, classification: "book", isRepertoireBook: true, explainer: "Main line development." },
      { san: "Nf6", evalCp: 20, evalText: "+0.2", clockSec: 581, spentSec: 8, classification: "book", isRepertoireBook: true, explainer: "Develops and controls e4." },
      { san: "e3", evalCp: -40, evalText: "-0.4", clockSec: 575, spentSec: 10, classification: "inaccuracy", bestSan: "Nc3", explainer: "Passive; allows Black's bishop to come out cleanly." },
      { san: "Bf5", evalCp: -120, evalText: "-1.2", clockSec: 560, spentSec: 21, classification: "great", explainer: "Active bishop development—Black grabs the initiative!" },
      { san: "Nc3", evalCp: -95, evalText: "-1.0", clockSec: 548, spentSec: 27, classification: "good", explainer: "Adds pressure to d5." },
      {
        san: "Nbd7",
        evalCp: 160,
        evalText: "+1.6",
        clockSec: 502,
        spentSec: 58,
        classification: "blunder",
        bestSan: "e6",
        multiPv: [
          { evalText: "-1.1", firstMove: "e6", line: "5...e6 6. Nh4 Bg6 7. Nxg6 hxg6" },
          { evalText: "-0.7", firstMove: "dxc4", line: "5...dxc4 6. Bxc4 e6" },
        ],
        explainer: "Swung the game from -1.0 to +1.6: 5...Nbd7 leaves d5 vulnerable to cxd5 and Qb3 pressure on b7.",
        refutationSans: ["cxd5", "cxd5", "Qb3"],
      },
      { san: "cxd5", evalCp: 170, evalText: "+1.7", clockSec: 531, spentSec: 17, classification: "best", explainer: "Opens the c-file and exposes b7." },
      { san: "cxd5", evalCp: 185, evalText: "+1.9", clockSec: 492, spentSec: 10, classification: "good", explainer: "Recaptures, allowing Qb3." },
      { san: "Qb3", evalCp: 210, evalText: "+2.1", clockSec: 520, spentSec: 11, classification: "best", explainer: "Double attack on d5 and b7." },
    ],
  },
  {
    id: "g-4",
    lichessUrl: "https://lichess.org",
    playedAt: "2026-12-18T16:10:00",
    timeLabel: "16:10",
    timeControl: "5+3",
    speed: "Blitz",
    userColor: "white",
    userRating: 1810,
    opponent: "Fazraul",
    oppRating: 1812,
    result: "D",
    ratingDelta: 0,
    termination: "Draw by agreement",
    eco: "D00",
    opening: "Queen's Pawn Game: London System",
    accuracy: {
      user: { opening: 91, middlegame: 83, endgame: 82, total: 85.4 },
      opp: { opening: 89, middlegame: 84, endgame: 83, total: 85.1 },
    },
    estimatedRating: {
      user: 1860,
      opp: 1855,
      userPhases: { opening: 1910, middlegame: 1840, endgame: 1830 },
      oppPhases: { opening: 1890, middlegame: 1850, endgame: 1840 },
    },
    deviation: null,
    stockfish: {
      blunders: 0,
      mistakes: 1,
      inaccuracies: 1,
      missedWins: 0,
      bestNote: "Solid balanced London battle; both sides neutralized central breaks accurately.",
    },
    classifications: {
      user: { brilliant: 0, great: 1, best: 5, excellent: 3, good: 1, book: 3, inaccuracy: 0, mistake: 0, miss: 0, blunder: 0 },
      opp: { brilliant: 0, great: 1, best: 5, excellent: 3, good: 1, book: 3, inaccuracy: 0, mistake: 0, miss: 0, blunder: 0 },
    },
    rawMoves: [
      { san: "d4", evalCp: 20, evalText: "+0.2", clockSec: 300, spentSec: 3, classification: "book", isRepertoireBook: true, explainer: "London starting move." },
      { san: "d5", evalCp: 20, evalText: "+0.2", clockSec: 299, spentSec: 4, classification: "book", isRepertoireBook: true, explainer: "Symmetrical reply." },
      { san: "Bf4", evalCp: 15, evalText: "+0.2", clockSec: 298, spentSec: 4, classification: "book", isRepertoireBook: true, explainer: "London bishop comes out before e3." },
      { san: "Nf6", evalCp: 15, evalText: "+0.2", clockSec: 296, spentSec: 6, classification: "book", isRepertoireBook: true, explainer: "Develops and eyes e4." },
      { san: "e3", evalCp: 15, evalText: "+0.2", clockSec: 295, spentSec: 4, classification: "book", isRepertoireBook: true, explainer: "Builds the solid d4-e3 pyramid." },
      { san: "c5", evalCp: -10, evalText: "-0.1", clockSec: 289, spentSec: 10, classification: "book", isRepertoireBook: true, explainer: "Breaks against White's d4 center." },
      { san: "c3", evalCp: 5, evalText: "+0.1", clockSec: 286, spentSec: 12, classification: "best", explainer: "Completes the London triangle c3-d4-e3." },
      { san: "Nc6", evalCp: 0, evalText: "0.0", clockSec: 282, spentSec: 10, classification: "best", explainer: "Adds pressure to d4." },
    ],
  },
  {
    id: "g-5",
    lichessUrl: "https://lichess.org",
    playedAt: "2026-11-24T20:05:00",
    timeLabel: "20:05",
    timeControl: "10+0",
    speed: "Rapid",
    userColor: "white",
    userRating: 1790,
    opponent: "Zangop19",
    oppRating: 1798,
    result: "W",
    ratingDelta: +6,
    termination: "Black resigned",
    eco: "D00",
    opening: "Indian Defense: Accelerated London System",
    accuracy: {
      user: { opening: 90, middlegame: 85, endgame: 80, total: 86.2 },
      opp: { opening: 80, middlegame: 72, endgame: 68, total: 74.0 },
    },
    estimatedRating: {
      user: 1900,
      opp: 1740,
      userPhases: { opening: 1920, middlegame: 1880, endgame: 1820 },
      oppPhases: { opening: 1790, middlegame: 1720, endgame: 1680 },
    },
    deviation: {
      moveNumber: 3,
      plyIndex: 4,
      playedSan: "3. c4?!",
      bookSan: "3. e3",
      evalSwing: "-0.4",
      note: "Pushed c4 early instead of your standard 3. e3 London pyramid.",
    },
    stockfish: {
      blunders: 0,
      mistakes: 1,
      inaccuracies: 2,
      missedWins: 1,
      bestNote: "Won cleanly after Black blundered the b7 pawn in the middlegame.",
    },
    classifications: {
      user: { brilliant: 0, great: 1, best: 5, excellent: 2, good: 2, book: 2, inaccuracy: 1, mistake: 0, miss: 0, blunder: 0 },
      opp: { brilliant: 0, great: 0, best: 3, excellent: 2, good: 3, book: 2, inaccuracy: 1, mistake: 1, miss: 0, blunder: 1 },
    },
    rawMoves: [
      { san: "d4", evalCp: 20, evalText: "+0.2", clockSec: 598, spentSec: 2, classification: "book", isRepertoireBook: true, explainer: "Claims the center." },
      { san: "Nf6", evalCp: 20, evalText: "+0.2", clockSec: 595, spentSec: 5, classification: "book", isRepertoireBook: true, explainer: "Indian Defense." },
      { san: "Bf4", evalCp: 15, evalText: "+0.2", clockSec: 592, spentSec: 6, classification: "book", isRepertoireBook: true, explainer: "Accelerated London System." },
      { san: "e6", evalCp: 20, evalText: "+0.2", clockSec: 587, spentSec: 8, classification: "book", isRepertoireBook: true, explainer: "Prepares d5 or c5." },
      {
        san: "c4",
        evalCp: -15,
        evalText: "-0.2",
        clockSec: 572,
        spentSec: 20,
        classification: "inaccuracy",
        bestSan: "e3",
        explainer: "Deviation: 3. c4 leaves your London pyramid and invites Bb4+ checks.",
      },
      { san: "d5", evalCp: 15, evalText: "+0.2", clockSec: 565, spentSec: 22, classification: "good", explainer: "Transposes back toward a Queen's Gambit structure." },
      { san: "e3", evalCp: 25, evalText: "+0.3", clockSec: 558, spentSec: 14, classification: "best", explainer: "Solidifies d4 and prepares Nf3." },
      { san: "Be7", evalCp: 35, evalText: "+0.4", clockSec: 549, spentSec: 16, classification: "good", explainer: "Prepares castling." },
    ],
  },
];

export const MOCK_GAMES = RAW_GAMES.map((g) => {
  const built = buildTimeline(g.rawMoves);
  return {
    ...g,
    ...built,
    deviation: g.deviation
      ? {
          ...g.deviation,
          fen: built.moves[g.deviation.plyIndex]?.fen || built.finalFen,
        }
      : null,
  };
});

export const MOCK_NOW = new Date("2026-12-20T18:00:00");

export function getDateGroupLabel(isoDate) {
  const d = new Date(isoDate);
  const startOfToday = new Date(
    MOCK_NOW.getFullYear(),
    MOCK_NOW.getMonth(),
    MOCK_NOW.getDate()
  );
  const startOfDate = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diffDays = Math.round((startOfToday - startOfDate) / 86400000);

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}