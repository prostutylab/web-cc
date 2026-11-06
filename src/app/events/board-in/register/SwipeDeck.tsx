"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from "framer-motion";
import { ArrowLeft, ArrowRight, Undo2 } from "lucide-react";
import type { Swipe, SwipeCard } from "@/content/boardInExpress";

const SWIPE_DISTANCE = 110; // px dragged before a release counts as a swipe
const SWIPE_VELOCITY = 600; // or a quick flick

type Fly = (dir: Swipe) => void;

function TopCard({
  card,
  onDone,
  registerFly,
}: {
  card: SwipeCard;
  onDone: (dir: Swipe) => void;
  registerFly: (fly: Fly | null) => void;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-240, 240], [-14, 14]);
  const rightStamp = useTransform(x, [20, 110], [0, 1]);
  const leftStamp = useTransform(x, [-110, -20], [1, 0]);
  const flying = useRef(false);

  const fly = useCallback<Fly>(
    async (dir) => {
      if (flying.current) return;
      flying.current = true;
      if (!reduce) {
        const width = typeof window === "undefined" ? 500 : window.innerWidth;
        await animate(x, dir === "right" ? width : -width, {
          duration: 0.28,
          ease: "easeIn",
        });
      }
      onDone(dir);
    },
    [onDone, reduce, x]
  );

  useEffect(() => {
    registerFly(fly);
    return () => registerFly(null);
  }, [fly, registerFly]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY) fly("right");
    else if (info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY) fly("left");
    else animate(x, 0, { type: "spring", stiffness: 400, damping: 30 });
  };

  const isChoice = Boolean(card.left && card.right);

  return (
    <motion.div
      drag="x"
      dragMomentum={false}
      onDragEnd={onDragEnd}
      style={{ x, rotate, touchAction: "pan-y" }}
      initial={reduce ? false : { scale: 0.96, y: 10, opacity: 0.6 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="bx-ticket absolute inset-0 z-10 flex cursor-grab select-none flex-col rounded-[var(--radius-2xl)] p-6 active:cursor-grabbing sm:p-8"
    >
      {/* Stamps that appear while dragging */}
      <motion.span
        style={{ opacity: rightStamp }}
        aria-hidden="true"
        className="absolute right-5 top-5 rotate-12 rounded-md border-2 border-primary px-2.5 py-1 text-sm font-extrabold uppercase tracking-wider text-primary"
      >
        {isChoice ? card.right : "This is me"}
      </motion.span>
      <motion.span
        style={{ opacity: leftStamp }}
        aria-hidden="true"
        className="absolute left-5 top-5 -rotate-12 rounded-md border-2 border-error px-2.5 py-1 text-sm font-extrabold uppercase tracking-wider text-error"
      >
        {isChoice ? card.left : "Not me"}
      </motion.span>

      <div className="flex flex-1 flex-col justify-center">
        <p className="font-heading text-xl font-bold leading-snug text-heading sm:text-2xl">
          {card.text}
        </p>
        {isChoice && (
          <div className="mt-6 grid grid-cols-2 gap-3 text-sm font-semibold">
            <span className="flex items-center gap-1.5 rounded-[var(--radius-md)] bg-surface-subtle px-3 py-2.5 text-body">
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              {card.left}
            </span>
            <span className="flex items-center justify-end gap-1.5 rounded-[var(--radius-md)] bg-surface-subtle px-3 py-2.5 text-right text-body">
              {card.right}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </span>
          </div>
        )}
      </div>
      <p className="mt-4 text-center text-micro font-medium uppercase tracking-widest text-subtle">
        Drag the card or use the buttons
      </p>
    </motion.div>
  );
}

export default function SwipeDeck({
  cards,
  answers,
  onAnswer,
  onUndo,
}: {
  cards: SwipeCard[]; // in the shuffled order
  answers: Record<string, Swipe>;
  onAnswer: (id: string, dir: Swipe) => void;
  onUndo: () => void;
}) {
  const remaining = cards.filter((c) => !answers[c.id]);
  const top = remaining[0];
  const done = cards.length - remaining.length;
  const flyRef = useRef<Fly | null>(null);
  const [announce, setAnnounce] = useState("");

  const registerFly = useCallback((fly: Fly | null) => {
    flyRef.current = fly;
  }, []);

  const handleDone = useCallback(
    (dir: Swipe) => {
      if (!top) return;
      onAnswer(top.id, dir);
      setAnnounce(dir === "right" ? "Swiped right." : "Swiped left.");
    },
    [onAnswer, top]
  );

  const swipe = (dir: Swipe) => flyRef.current?.(dir);

  // Arrow keys on a keyboard, unless the user is typing somewhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      if (e.key === "ArrowRight") flyRef.current?.("right");
      if (e.key === "ArrowLeft") flyRef.current?.("left");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isChoice = Boolean(top?.left && top?.right);

  return (
    <div>
      {/* Journey progress: a train moving along the track */}
      <div className="mb-5">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-semibold text-white">
            Stop {Math.min(done + 1, cards.length)}{" "}
            <span className="text-on-dark-muted">of {cards.length}</span>
          </span>
          <button
            type="button"
            onClick={onUndo}
            disabled={done === 0}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-primary-light transition-colors hover:bg-white/10 disabled:opacity-40"
          >
            <Undo2 className="h-4 w-4" aria-hidden="true" />
            Undo
          </button>
        </div>
        <div
          className="bx-track relative h-2 rounded-full"
          role="progressbar"
          aria-label="Cards answered"
          aria-valuemin={0}
          aria-valuemax={cards.length}
          aria-valuenow={done}
        >
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-primary to-primary-light transition-[width] duration-300"
            style={{ width: `${(done / cards.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="relative mx-auto h-[22rem] w-full max-w-md sm:h-[24rem]">
        {/* The two cards waiting behind */}
        {remaining.slice(1, 3).map((c, i) => (
          <div
            key={c.id}
            aria-hidden="true"
            className="bx-ticket absolute inset-0 rounded-[var(--radius-2xl)] opacity-60"
            style={{
              transform: `translateY(${(i + 1) * 12}px) scale(${1 - (i + 1) * 0.05})`,
              zIndex: 5 - i,
            }}
          />
        ))}
        {top && (
          <TopCard
            key={top.id}
            card={top}
            onDone={handleDone}
            registerFly={registerFly}
          />
        )}
      </div>

      {top && (
        <div className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => swipe("left")}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="truncate">{isChoice ? top.left : "Not me"}</span>
          </button>
          <button
            type="button"
            onClick={() => swipe("right")}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-white shadow-[var(--shadow-primary)] transition-colors hover:bg-primary-hover"
          >
            <span className="truncate">{isChoice ? top.right : "This is me"}</span>
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </div>
  );
}
