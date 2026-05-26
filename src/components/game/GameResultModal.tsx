import { motion } from "framer-motion";
import { RotateCcw, Trophy } from "lucide-react";

type GameResultModalProps = {
  score: number;
  bestScore: number;
  grade: string;
  onPlayAgain: () => void;
  onChangeDifficulty: () => void;
  labels: {
    title: string;
    score: string;
    best: string;
    playAgain: string;
    changeDifficulty: string;
  };
};

export default function GameResultModal({
  score,
  bestScore,
  grade,
  onPlayAgain,
  onChangeDifficulty,
  labels,
}: GameResultModalProps) {
  return (
    <motion.div
      className="modal-backdrop fixed inset-0 z-[70] grid place-items-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md rounded-[8px] bg-surface p-6 text-primary shadow-theme"
        initial={{ y: 20, scale: 0.96 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 20, scale: 0.96 }}
      >
        <div className="flex items-center gap-3 text-[var(--color-accent-strong)]">
          <Trophy size={28} />
          <p className="text-sm font-bold uppercase tracking-[0.18em]">{labels.title}</p>
        </div>
        <h3 className="mt-4 text-3xl font-extrabold">{grade}</h3>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-[8px] bg-surface-soft p-4">
            <p className="text-muted text-sm">{labels.score}</p>
            <p className="mt-2 text-3xl font-extrabold">{score}</p>
          </div>
          <div className="rounded-[8px] bg-surface-soft p-4">
            <p className="text-muted text-sm">{labels.best}</p>
            <p className="mt-2 text-3xl font-extrabold">{bestScore}</p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={onPlayAgain} className="btn-primary rounded-full px-5 py-3 font-bold transition">
            {labels.playAgain}
          </button>
          <button
            type="button"
            onClick={onChangeDifficulty}
            className="inline-flex items-center gap-2 rounded-full border border-soft px-5 py-3 font-bold transition hover:bg-[var(--color-brand-soft)]"
          >
            <RotateCcw size={18} />
            {labels.changeDifficulty}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
