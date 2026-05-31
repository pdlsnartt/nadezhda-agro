import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Trophy } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageProvider";
import GameBoard, { type FieldItem, type FeedbackItem } from "./game/GameBoard";
import GameResultModal from "./game/GameResultModal";

type Difficulty = "easy" | "medium" | "hard";
type GameState = "idle" | "playing" | "finished";

const difficultyConfig: Record<Difficulty, { cells: number; duration: number; startSpeed: number; minSpeed: number }> = {
  easy: { cells: 9, duration: 35, startSpeed: 1150, minSpeed: 650 },
  medium: { cells: 12, duration: 40, startSpeed: 900, minSpeed: 470 },
  hard: { cells: 16, duration: 45, startSpeed: 720, minSpeed: 320 },
};

const usefulTypes = [
  { kind: "wheat", label: "🌾", points: 10 },
  { kind: "beet", label: "🫜", points: 15 },
  { kind: "seeds", label: "🌻", points: 20 },
  { kind: "milk", label: "🥛", points: 15 },
  { kind: "sun", label: "☀️", points: 10 },
] as const;

const harmfulTypes = [
  { kind: "weed", label: "🌿", points: -10 },
  { kind: "rock", label: "🪨", points: -15 },
] as const;

const storageKey = "nadezhda-harvest-best";

const createItem = (cellCount: number): FieldItem => {
  const isUseful = Math.random() > 0.25;
  const source = isUseful
    ? usefulTypes[Math.floor(Math.random() * usefulTypes.length)]
    : harmfulTypes[Math.floor(Math.random() * harmfulTypes.length)];

  return {
    id: crypto.randomUUID(),
    cell: Math.floor(Math.random() * cellCount),
    kind: source.kind,
    label: source.label,
    points: source.points,
    useful: isUseful,
  };
};

const getGrade = (score: number, t: ReturnType<typeof useLanguage>["t"]) => {
  if (score < 50) return t.game.low;
  if (score < 150) return t.game.mid;
  return t.game.high;
};

export default function HarvestGame() {
  const { t } = useLanguage();
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [gameState, setGameState] = useState<GameState>("idle");
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => Number(sessionStorage.getItem(storageKey) ?? 0));
  const [timeLeft, setTimeLeft] = useState(difficultyConfig.easy.duration);
  const [items, setItems] = useState<FieldItem[]>([]);
  const [feedback, setFeedback] = useState<FeedbackItem[]>([]);
  const tickRef = useRef(0);

  const config = difficultyConfig[difficulty];
  const columns = config.cells === 9 ? 3 : 4;

  const difficultyOptions = useMemo(
    () =>
      (["easy", "medium", "hard"] as Difficulty[]).map((item) => ({
        id: item,
        label: t.game[item],
      })),
    [t],
  );

  const startGame = () => {
    tickRef.current = 0;
    setScore(0);
    setTimeLeft(config.duration);
    setItems([createItem(config.cells), createItem(config.cells)]);
    setFeedback([]);
    setGameState("playing");
  };

  const resetToSetup = () => {
    setGameState("idle");
    setItems([]);
    setFeedback([]);
    setScore(0);
    setTimeLeft(config.duration);
  };

  useEffect(() => {
    if (gameState !== "playing") return;
    const timer = window.setInterval(() => {
      setTimeLeft((current) => {
        if (current <= 1) {
          setGameState("finished");
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [gameState]);

  useEffect(() => {
    if (gameState !== "playing") return;
    const speed = Math.max(config.minSpeed, config.startSpeed - tickRef.current * 28);
    const spawner = window.setTimeout(() => {
      tickRef.current += 1;
      setItems((current) => {
        const next = [...current.slice(-Math.min(3, Math.ceil(config.cells / 5))), createItem(config.cells)];
        return next;
      });
    }, speed);
    return () => window.clearTimeout(spawner);
  }, [config.cells, config.minSpeed, config.startSpeed, gameState, items]);

  useEffect(() => {
    if (gameState !== "finished") return;
    setBestScore((current) => {
      const next = Math.max(current, score);
      sessionStorage.setItem(storageKey, String(next));
      return next;
    });
  }, [gameState, score]);

  const collectItem = (item: FieldItem) => {
    if (gameState !== "playing") return;
    setItems((current) => current.filter((candidate) => candidate.id !== item.id));
    setScore((current) => Math.max(0, current + item.points));
    const feedbackItem = {
      id: crypto.randomUUID(),
      cell: item.cell,
      value: item.points,
    };
    setFeedback((current) => [...current, feedbackItem]);
    window.setTimeout(() => {
      setFeedback((current) => current.filter((candidate) => candidate.id !== feedbackItem.id));
    }, 800);
  };

  return (
    <div className="on-dark harvest-game grid gap-8 rounded-[8px] p-6 text-white shadow-theme md:p-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">{t.game.eyebrow}</p>
        <h3 className="mt-4 text-3xl font-extrabold">{t.game.title}</h3>
        <p className="text-muted mt-4 leading-7">{t.game.intro}</p>

        <div className="mt-7 rounded-[8px] bg-white/8 p-5">
          <h4 className="font-extrabold">{t.game.rulesTitle}</h4>
          <ul className="mt-3 grid gap-2 text-sm leading-6 text-white/76">
            {t.game.rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {difficultyOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              disabled={gameState === "playing"}
              onClick={() => {
                setDifficulty(option.id);
                setTimeLeft(difficultyConfig[option.id].duration);
              }}
              className={[
                "rounded-full px-4 py-2 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-55",
                difficulty === option.id ? "bg-[var(--color-accent)] text-[#102f1d]" : "bg-white/10 text-white hover:bg-white/18",
              ].join(" ")}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="mt-7 grid grid-cols-3 gap-3">
          <div className="rounded-[8px] bg-white/8 p-4">
            <p className="text-xs uppercase tracking-[0.14em] text-white/54">{t.game.score}</p>
            <p className="mt-2 text-2xl font-extrabold">{score}</p>
          </div>
          <div className="rounded-[8px] bg-white/8 p-4">
            <p className="text-xs uppercase tracking-[0.14em] text-white/54">{t.game.best}</p>
            <p className="mt-2 text-2xl font-extrabold">{bestScore}</p>
          </div>
          <div className="rounded-[8px] bg-white/8 p-4">
            <p className="text-xs uppercase tracking-[0.14em] text-white/54">{t.game.time}</p>
            <p className="mt-2 text-2xl font-extrabold">{timeLeft}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {gameState !== "playing" && (
            <button type="button" onClick={startGame} className="btn-accent inline-flex items-center gap-2 rounded-full px-5 py-3 font-bold transition">
              <Trophy size={18} />
              {gameState === "finished" ? t.game.playAgain : t.game.start}
            </button>
          )}
          {gameState === "finished" && (
            <button
              type="button"
              onClick={resetToSetup}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 font-bold text-white transition hover:bg-white/12"
            >
              <RotateCcw size={18} />
              {t.game.changeDifficulty}
            </button>
          )}
        </div>
      </div>

      <GameBoard
        cells={config.cells}
        columns={columns}
        items={items}
        feedback={feedback}
        onCollect={collectItem}
        disabled={gameState !== "playing"}
        labels={{ useful: t.game.useful, harmful: t.game.harmful }}
      />

      <AnimatePresence>
        {gameState === "finished" && (
          <GameResultModal
            score={score}
            bestScore={Math.max(bestScore, score)}
            grade={getGrade(score, t)}
            onPlayAgain={startGame}
            onChangeDifficulty={resetToSetup}
            labels={{
              title: t.game.finalTitle,
              score: t.game.score,
              best: t.game.best,
              playAgain: t.game.playAgain,
              changeDifficulty: t.game.changeDifficulty,
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
