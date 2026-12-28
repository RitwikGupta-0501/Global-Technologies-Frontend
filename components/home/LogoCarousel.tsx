"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";

export interface LogoCarouselItem {
  id: string;
  name: string;
  logoPath: string;
}

interface LogoCarouselProps {
  items: LogoCarouselItem[];
  slotsPerWave?: number;
  intervalMs?: number;
  enterStaggerMs?: number;
  exitStaggerMs?: number;
  offsetPx?: number;
  ariaLabel?: string;
}

interface SpringSample {
  offset: number;
  progress: number;
}

const SPRING_STIFFNESS = 80;
const SPRING_DAMPING = 25;
const SPRING_MASS = 0.2;

function sampleOverdampedSpring(
  stiffness: number,
  damping: number,
  mass: number,
  durationSec: number,
  steps = 60
): SpringSample[] {
  const disc = damping * damping - 4 * stiffness * mass;
  const sqrtDisc = Math.sqrt(Math.max(disc, 0.0001));
  const r1 = (-damping + sqrtDisc) / (2 * mass);
  const r2 = (-damping - sqrtDisc) / (2 * mass);
  const points: SpringSample[] = [];

  for (let i = 0; i <= steps; i++) {
    const frac = i / steps;
    const t = frac * durationSec;
    const remaining =
      i === steps
        ? 0
        : (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1);
    points.push({ offset: frac, progress: 1 - remaining });
  }

  return points;
}

const subscribeReducedMotion = (callback: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
};

const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getReducedMotionServerSnapshot = () => false;

export default function LogoCarousel({
  items,
  slotsPerWave = 4,
  intervalMs = 2000,
  enterStaggerMs = 140,
  exitStaggerMs = 110,
  offsetPx = 40,
  ariaLabel = "Logo carousel",
}: LogoCarouselProps) {
  const waveCount = Math.max(1, Math.ceil(items.length / slotsPerWave));
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [waveIndex, setWaveIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const playing = !reducedMotion && !userPaused;

  const stageRef = useRef<HTMLDivElement | null>(null);
  const currentRowRef = useRef<HTMLDivElement | null>(null);
  const waveIndexRef = useRef(0);
  const playingRef = useRef(playing);
  const reducedMotionRef = useRef(reducedMotion);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    playingRef.current = playing;
    reducedMotionRef.current = reducedMotion;
  }, [playing, reducedMotion]);

  const getWaveItems = useCallback(
    (index: number) => {
      if (items.length === 0) return [];
      const slice: LogoCarouselItem[] = [];
      for (let i = 0; i < slotsPerWave; i++) {
        slice.push(items[(index * slotsPerWave + i) % items.length]);
      }
      return slice;
    },
    [items, slotsPerWave]
  );

  const createRowElement = useCallback((waveItems: LogoCarouselItem[]) => {
    const row = document.createElement("div");
    row.className =
      "col-start-1 row-start-1 w-full grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-6 sm:gap-x-12 items-center";

    waveItems.forEach((item) => {
      const slot = document.createElement("div");
      slot.className =
        "flex items-center justify-center h-14 sm:h-16 will-change-[transform,opacity,filter]";

      const img = document.createElement("img");
      img.src = item.logoPath;
      img.alt = item.name;
      img.decoding = "async";
      img.draggable = false;
      img.className =
        "block w-full max-w-[142px] h-10 sm:h-11 object-contain select-none grayscale contrast-125 mix-blend-multiply opacity-85 hover:grayscale-0 hover:mix-blend-normal hover:opacity-100 transition-[filter,opacity] duration-200";

      slot.appendChild(img);
      row.appendChild(slot);
    });

    return row;
  }, []);

  const animateExit = useCallback(
    (row: HTMLDivElement, direction: number, startTime: number | null) => {
      const slots = Array.from(row.children) as HTMLElement[];
      const isReduced = reducedMotionRef.current;
      const durationSec = isReduced ? 0.2 : 1.55;
      const duration = durationSec * 1000;
      const stagger = isReduced ? 0 : exitStaggerMs;
      const targetOffset = isReduced ? 0 : offsetPx * -direction;
      const maxBlur = isReduced ? 0 : offsetPx / 8;

      row.style.pointerEvents = "none";
      row.setAttribute("aria-hidden", "true");

      const springCurve = isReduced
        ? []
        : sampleOverdampedSpring(
            SPRING_STIFFNESS,
            SPRING_DAMPING,
            SPRING_MASS,
            durationSec,
            60
          );

      const animations: Animation[] = [];

      slots.forEach((slot, index) => {
        if (isReduced) {
          const anim = slot.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration,
            easing: "ease-out",
            fill: "forwards",
          });
          if (startTime !== null) anim.startTime = startTime;
          animations.push(anim);
          return;
        }

        const exitKeyframes: Keyframe[] = springCurve.map(
          ({ offset, progress }) => {
            const y = targetOffset * progress;
            const blur = maxBlur * progress;
            const opacity =
              progress < 0.05 ? 1 : Math.max(0, 1 - (progress - 0.05) / 0.53);
            return {
              offset,
              transform: `translateY(${y.toFixed(3)}px) translateZ(0)`,
              filter: `blur(${blur.toFixed(3)}px)`,
              opacity,
            };
          }
        );

        const anim = slot.animate(exitKeyframes, {
          duration,
          delay: index * stagger,
          easing: "linear",
          fill: "forwards",
        });
        if (startTime !== null) anim.startTime = startTime;
        animations.push(anim);
      });

      Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) =>
          window.setTimeout(resolve, duration + stagger * slots.length + 250)
        ),
      ]).then(() => {
        row.remove();
      });
    },
    [exitStaggerMs, offsetPx]
  );

  const animateEnter = useCallback(
    (row: HTMLDivElement, direction: number, startTime: number | null) => {
      const slots = Array.from(row.children) as HTMLElement[];
      const isReduced = reducedMotionRef.current;
      const durationSec = isReduced ? 0.22 : 1.8;
      const duration = durationSec * 1000;
      const stagger = isReduced ? 0 : enterStaggerMs;
      const startOffset = isReduced ? 0 : offsetPx * direction;
      const maxBlur = isReduced ? 0 : offsetPx / 8;

      const springCurve = isReduced
        ? []
        : sampleOverdampedSpring(
            SPRING_STIFFNESS,
            SPRING_DAMPING,
            SPRING_MASS,
            durationSec,
            60
          );

      slots.forEach((slot, index) => {
        if (isReduced) {
          const anim = slot.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration,
            easing: "ease-out",
            fill: "both",
          });
          if (startTime !== null) anim.startTime = startTime;
          return;
        }

        const enterKeyframes: Keyframe[] = springCurve.map(
          ({ offset, progress }) => {
            const remaining = 1 - progress;
            const y = startOffset * remaining;
            const blur = maxBlur * remaining;
            const opacity =
              progress < 0.08
                ? 0
                : Math.min(1, (progress - 0.08) / 0.52);
            return {
              offset,
              transform: `translateY(${y.toFixed(3)}px) translateZ(0)`,
              filter: `blur(${blur.toFixed(3)}px)`,
              opacity,
            };
          }
        );

        const anim = slot.animate(enterKeyframes, {
          duration,
          delay: index * stagger,
          easing: "linear",
          fill: "both",
        });
        if (startTime !== null) anim.startTime = startTime;
      });
    },
    [enterStaggerMs, offsetPx]
  );

  const transitionToWave = useCallback(
    (nextIndex: number, direction = 1, skipAnimation = false) => {
      const stage = stageRef.current;
      if (!stage || items.length === 0) return;

      const targetIndex = ((nextIndex % waveCount) + waveCount) % waveCount;
      const previousRow = currentRowRef.current;

      waveIndexRef.current = targetIndex;
      setWaveIndex(targetIndex);

      const nextRow = createRowElement(getWaveItems(targetIndex));
      stage.appendChild(nextRow);
      currentRowRef.current = nextRow;

      if (skipAnimation) {
        if (previousRow) previousRow.remove();
        return;
      }

      const rawTime = document.timeline?.currentTime;
      const startTime = typeof rawTime === "number" ? rawTime : null;
      if (previousRow) animateExit(previousRow, direction, startTime);
      animateEnter(nextRow, direction, startTime);
    },
    [animateEnter, animateExit, createRowElement, getWaveItems, items.length, waveCount]
  );

  const stopTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    stopTimer();
    if (!playingRef.current || waveCount <= 1) return;
    timerRef.current = window.setInterval(() => {
      transitionToWave(waveIndexRef.current + 1, 1);
    }, intervalMs);
  }, [intervalMs, stopTimer, transitionToWave, waveCount]);

  useEffect(() => {
    const stage = stageRef.current;
    if (stage && !currentRowRef.current && items.length > 0) {
      const initialRow = createRowElement(getWaveItems(0));
      stage.appendChild(initialRow);
      currentRowRef.current = initialRow;
    }
  }, [createRowElement, getWaveItems, items.length]);

  useEffect(() => {
    if (playing) {
      startTimer();
    } else {
      stopTimer();
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopTimer();
      } else if (playingRef.current) {
        startTimer();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stopTimer();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [playing, startTimer, stopTimer]);

  const handleTogglePlay = () => {
    setUserPaused((prev) => !prev);
  };

  const handleSelectWave = (index: number) => {
    if (index === waveIndexRef.current) return;
    transitionToWave(index, index < waveIndexRef.current ? -1 : 1);
    if (playingRef.current) {
      startTimer();
    }
  };

  return (
    <div
      className="w-full"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <div className="w-full py-12 sm:py-16 px-6 bg-slate-50/80 border-y border-slate-100 overflow-hidden">
        <div
          ref={stageRef}
          aria-live="off"
          className="max-w-4xl mx-auto grid place-items-center min-h-[120px] sm:min-h-[72px]"
        />
      </div>

      {waveCount > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3">
          <div className="flex items-center gap-1.5" aria-label="Logo groups">
            {Array.from({ length: waveCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectWave(idx)}
                aria-label={`Show logo group ${idx + 1}`}
                aria-current={idx === waveIndex ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                  idx === waveIndex
                    ? "w-5 bg-slate-800"
                    : "w-1.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={
              playing
                ? reducedMotion
                  ? "Pause logo rotation"
                  : "Pause logo animation"
                : "Play logo animation"
            }
            className="inline-flex items-center justify-center h-6 w-6 rounded-full text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            {playing ? (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </div>
  );
}
