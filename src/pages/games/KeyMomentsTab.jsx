import { AlertTriangle, Star, BookOpen, ArrowRight } from "lucide-react";

export default function KeyMomentsTab({ game, currentPly, onJumpToPly }) {
  const moments = [];

  if (game.deviation) {
    const devMove = game.moves[game.deviation.plyIndex];
    moments.push({
      id: "deviation",
      ply: game.deviation.plyIndex + 1,
      moveLabel: `${game.deviation.moveNumber}${
        devMove?.side === "w" ? "." : "..."
      } ${devMove?.san || game.deviation.playedSan}`,
      tag: "Opening Deviation",
      tone: "red",
      evalText: devMove?.evalText || game.deviation.evalSwing,
      summary: game.deviation.note,
      Icon: BookOpen,
    });
  }

  game.moves.forEach((m) => {
    if (["blunder", "mistake", "great", "brilliant"].includes(m.classification)) {
      const alreadyDev =
        game.deviation && m.ply === game.deviation.plyIndex + 1;
      if (alreadyDev) return;

      const isGood = ["great", "brilliant"].includes(m.classification);
      moments.push({
        id: `m-${m.ply}`,
        ply: m.ply,
        moveLabel: `${m.moveNumber}${m.side === "w" ? "." : "..."} ${m.san}`,
        tag:
          m.classification === "blunder"
            ? "Blunder (??)"
            : m.classification === "mistake"
            ? "Mistake (?)"
            : m.classification === "brilliant"
            ? "Brilliant (!!)"
            : "Great Move (!)",
        tone: isGood
          ? "teal"
          : m.classification === "blunder"
          ? "red"
          : "yellow",
        evalText: m.evalText,
        summary: m.explainer,
        Icon: isGood ? Star : AlertTriangle,
      });
    }
  });

  if (moments.length === 0) {
    return (
      <div className="ms-km-empty">
        Clean game—no major blunders or repertoire deviations flagged.
      </div>
    );
  }

  return (
    <div className="ms-km-list">
      {moments.map((km) => {
        const Icon = km.Icon;
        return (
          <button
            key={km.id}
            type="button"
            className={`ms-km-item tone-${km.tone} ${
              currentPly === km.ply ? "active" : ""
            }`}
            onClick={() => onJumpToPly(km.ply)}
          >
            <div className="ms-km-head">
              <span className="ms-km-tag">
                <Icon size={14} /> {km.tag}
              </span>
              <span className="ms-km-move">
                {km.moveLabel} <em>({km.evalText})</em>
              </span>
            </div>
            <p>{km.summary}</p>
            <span className="ms-km-jump">
              Jump to board <ArrowRight size={13} />
            </span>
          </button>
        );
      })}
    </div>
  );
}