"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

// Faint brand-blue status lights inside the drawer label plates of one corridor wall.
// Tile = 150x104, label plate at x64 y26, 22x10. Each light slowly glows and fades;
// after each fade it moves to another random drawer, so the pattern never repeats.
const COLS = 5;
const ROWS = [1, 10] as const;
const COUNT = 14;

type Led = { id: number; col: number; row: number; dur: number; delay: number };

const rand = (a: number, b: number) => a + Math.random() * (b - a);

function freeSpot(taken: Led[]) {
  for (let i = 0; i < 40; i++) {
    const col = Math.floor(Math.random() * COLS);
    const row = ROWS[0] + Math.floor(Math.random() * (ROWS[1] - ROWS[0] + 1));
    if (!taken.some((l) => l.col === col && l.row === row)) return { col, row };
  }
  return { col: 0, row: ROWS[0] };
}

export default function DrawerLeds({ side }: { side: "left" | "right" }) {
  const reduce = useReducedMotion();
  const [leds, setLeds] = useState<Led[]>([]);

  // Positions are random, so they are only made in the browser (no server/client mismatch).
  useEffect(() => {
    const list: Led[] = [];
    for (let id = 0; id < COUNT; id++) list.push({ id, ...freeSpot(list), dur: rand(5, 9), delay: rand(0, 8) });
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off random layout after mount
    setLeds(list);
  }, []);

  const move = (id: number) =>
    setLeds((cur) => cur.map((l) => (l.id === id ? { ...l, ...freeSpot(cur), dur: rand(5, 9), delay: 0 } : l)));

  return (
    <>
      {leds.map((l) => (
        <span
          key={`${l.id}-${l.col}-${l.row}`}
          onAnimationIteration={() => move(l.id)}
          className={`absolute h-[10px] w-[22px] rounded-[1px] bg-signal ${reduce ? "opacity-20" : "animate-led-soft opacity-0"}`}
          style={{
            [side]: l.col * 150 + 64,
            top: l.row * 104 + 26,
            boxShadow: "0 0 4px rgb(58 160 209 / .7), 0 0 12px rgb(58 160 209 / .35)",
            animationDuration: `${l.dur}s`,
            animationDelay: `${l.delay}s`,
          }}
        />
      ))}
    </>
  );
}
