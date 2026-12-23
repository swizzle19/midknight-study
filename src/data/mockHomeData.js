export const LOGGED_OUT_SPOTLIGHTS = [
  {
    id: 1,
    tag: "Random Opening Spotlight",
    title: "Jobava London System",
    moves: "1. d4 d5 2. Nc3 Nf6 3. Bf4",
    fen: "rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR b KQkq - 3 3",
    blurb:
      "Fast piece development with sharp Nb5 ideas on c7 when Black plays carelessly.",
    icon: "/chess_svg/knight.svg",
  },
  {
    id: 2,
    tag: "Random Opening Spotlight",
    title: "Caro-Kann: Advance Variation",
    moves: "1. e4 c6 2. d4 d5 3. e5 Bf5",
    fen: "rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 1 4",
    blurb:
      "Solid pawn structure with an active light-squared bishop before locking in with e6.",
    icon: "/chess_svg/bishop.svg",
  },
  {
    id: 3,
    tag: "Random Repertoire Tip",
    title: "Slav Defense Solid Core",
    moves: "1. d4 d5 2. c4 c6 3. Nf3 Nf6",
    fen: "rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq - 2 4",
    blurb:
      "Defend d5 without blocking your c8 bishop, keeping clean counterplay on the queenside.",
    icon: "/chess_svg/rook.svg",
  },
  {
    id: 4,
    tag: "Random Endgame Habit",
    title: "Activate Your King Early",
    moves: "Endgame Principle • Rook & Pawn",
    fen: "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1",
    blurb:
      "Once queens come off, a centralized king is worth roughly four points of fighting strength.",
    icon: "/chess_svg/king.svg",
  },
];

export const LOGGED_OUT_PILLARS = [
  {
    title: "Dual-State Explorer",
    desc: "Switch between Masters/Lichess theory and your own personal game stats on any position.",
    icon: "/chess_svg/knight.svg",
    to: "/explore",
  },
  {
    title: "Saved Opening Trees",
    desc: "Build transposition-safe White and Black lines with your own custom variation names.",
    icon: "/chess_svg/bishop.svg",
    to: "/lines",
  },
  {
    title: "Spaced Repetition",
    desc: "Drill your lines and replay real game mistakes until responses are automatic.",
    icon: "/chess_svg/rook.svg",
    to: "/train",
  },
  {
    title: "Lichess Deviation Sync",
    desc: "Spot the exact move you or your opponent left book and track 7-day phase accuracy.",
    icon: "/chess_svg/queen.svg",
    to: "/games",
  },
];

export const MOCK_DASHBOARD = {
  streak: {
    current: 9,
    best: 14,
    days: [
      { label: "M", played: true },
      { label: "T", played: true },
      { label: "W", played: true },
      { label: "T", played: false },
      { label: "F", played: true },
      { label: "S", played: true },
      { label: "S", played: false },
    ],
  },
  dailyReview: {
    dueCards: 14,
    mistakesWaiting: 3,
    focusOptions: [
      {
        id: "flashcards",
        label: "Flashcards",
        current: 6,
        target: 20,
        unit: "cards today",
      },
      {
        id: "rating",
        label: "Rating Push",
        current: 1821,
        target: 1850,
        base: 1750,
        unit: "Rapid Elo",
      },
      {
        id: "endgame",
        label: "Fix Endgames",
        current: 2,
        target: 5,
        unit: "endgame drills",
      },
    ],
  },
  quickResume: [
    {
      title: "Continue London Tree",
      subtitle: "White Lines • 4 moves updated",
      to: "/lines",
      icon: "/chess_svg/bishop.svg",
    },
    {
      title: "Drill Due Flashcards",
      subtitle: "14 cards ready in Train",
      to: "/train",
      icon: "/chess_svg/knight.svg",
    },
    {
      title: "Explore Caro-Kann",
      subtitle: "Masters + Lichess DB",
      to: "/explore",
      icon: "/chess_svg/pawn.svg",
    },
    {
      title: "Review Last Deviation",
      subtitle: "Move 8 vs 1815 Rapid",
      to: "/games",
      icon: "/chess_svg/queen.svg",
    },
  ],
  gamesPlayed: {
    thisWeek: {
      total: 19,
      wins: 11,
      draws: 2,
      losses: 6,
      scorePct: 63,
    },
    prevWeek: {
      total: 14,
      wins: 7,
      draws: 2,
      losses: 5,
      scorePct: 57,
    },
  },
  topStats: [
    { label: "Rapid Rating", value: "1821", delta: "+24 (7d)", positive: true },
    { label: "Win Rate (7d)", value: "58%", delta: "+6% vs prev", positive: true },
    { label: "In-Book Depth", value: "7.4 mv", delta: "+0.8 mv", positive: true },
    { label: "Review Streak", value: "9 days", delta: "Best: 14d", positive: true },
  ],
  accuracy: {
    thisWeek: {
      opening: 88.4,
      middlegame: 79.2,
      endgame: 74.5,
      total: 81.1,
    },
    prevWeek: {
      opening: 84.1,
      middlegame: 76.8,
      endgame: 77.3,
      total: 79.4,
    },
  },
  biggestIssues: [
    {
      title: "Endgame conversion dip",
      detail: "Down 2.8% vs previous 7 days in rook & pawn endings.",
    },
    {
      title: "Move 7–9 deviations as Black",
      detail: "Left Slav prep early in 3 of your last 7 Black games.",
    },
    {
      title: "Clock pressure under 2 min",
      detail: "4 blunders happened with less than 90 seconds remaining.",
    },
  ],
  strengths: [
    {
      title: "London System opening accuracy",
      detail: "91.2% average through move 10 across 8 White games.",
    },
    {
      title: "Tactical defense in middlegame",
      detail: "Missed-win rate dropped by half compared to last week.",
    },
    {
      title: "Consistent daily flashcard drills",
      detail: "92% recall on your Caro-Kann Advance cards.",
    },
  ],
};