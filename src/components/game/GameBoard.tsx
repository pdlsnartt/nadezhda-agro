import { AnimatePresence, motion } from "framer-motion";

export type FieldItem = {
  id: string;
  cell: number;
  kind: string;
  label: string;
  points: number;
  useful: boolean;
};

export type FeedbackItem = {
  id: string;
  cell: number;
  value: number;
};

type GameBoardProps = {
  cells: number;
  columns: number;
  items: FieldItem[];
  feedback: FeedbackItem[];
  onCollect: (item: FieldItem) => void;
  disabled: boolean;
  labels: {
    useful: string;
    harmful: string;
  };
};

export default function GameBoard({ cells, columns, items, feedback, onCollect, disabled, labels }: GameBoardProps) {
  return (
    <div
      className="harvest-board grid gap-3 self-center rounded-[8px] p-3 md:p-4"
      style={{
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
      }}
    >
      {Array.from({ length: cells }, (_, cell) => {
        const item = items.find((candidate) => candidate.cell === cell);
        const cellFeedback = feedback.filter((candidate) => candidate.cell === cell);

        return (
          <div key={cell} className="harvest-cell relative aspect-square min-h-20 rounded-[8px] border border-white/10 p-1">
            <AnimatePresence>
              {item && (
                <motion.button
                  key={item.id}
                  type="button"
                  disabled={disabled}
                  data-testid={`harvest-object-${cell}`}
                  aria-label={item.useful ? labels.useful : labels.harmful}
                  onClick={() => onCollect(item)}
                  initial={{ scale: 0.35, opacity: 0, rotate: -8 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  exit={{ scale: 0.2, opacity: 0, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  className={[
                    "absolute inset-2 flex items-center justify-center rounded-[8px] text-3xl font-extrabold shadow-lg transition md:text-4xl",
                    item.useful
                      ? "bg-[var(--color-accent)] text-[#102f1d] shadow-black/20"
                      : "bg-[#8b2f2f] text-white shadow-black/24",
                  ].join(" ")}
                >
                  {item.label}
                </motion.button>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {cellFeedback.map((feedbackItem) => (
                <motion.span
                  key={feedbackItem.id}
                  className={[
                    "pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 rounded-full px-2 py-1 text-sm font-extrabold shadow",
                    feedbackItem.value > 0 ? "bg-white text-[#1e4b2b]" : "bg-[#8b2f2f] text-white",
                  ].join(" ")}
                  initial={{ opacity: 0, y: 8, scale: 0.7 }}
                  animate={{ opacity: 1, y: -30, scale: 1 }}
                  exit={{ opacity: 0, y: -44, scale: 0.92 }}
                >
                  {feedbackItem.value > 0 ? `+${feedbackItem.value}` : feedbackItem.value}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
