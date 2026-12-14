import { useCallback, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { playLampClickSound } from "../lib/lampSound";
import styles from "./LampThemeSwitch.module.css";

interface LampThemeSwitchProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export default function LampThemeSwitch({
  theme,
  onToggleTheme,
}: LampThemeSwitchProps) {
  const shouldReduceMotion = useReducedMotion();
  const [pullOffset, setPullOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const startYRef = useRef<number | null>(null);
  const triggeredDuringDragRef = useRef(false);

  const triggerSwitch = useCallback(() => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    playLampClickSound(nextTheme);
    onToggleTheme();
  }, [theme, onToggleTheme]);

  const handleClickToggle = useCallback(() => {
    if (triggeredDuringDragRef.current) {
      triggeredDuringDragRef.current = false;
      return;
    }

    if (!shouldReduceMotion) {
      setPullOffset(16);
      window.setTimeout(() => {
        setPullOffset(0);
      }, 150);
    }
    triggerSwitch();
  }, [shouldReduceMotion, triggerSwitch]);

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    startYRef.current = event.clientY;
    triggeredDuringDragRef.current = false;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDragging || startYRef.current === null) {
      return;
    }
    const delta = Math.max(0, Math.min(26, event.clientY - startYRef.current));
    setPullOffset(delta);

    if (delta >= 15 && !triggeredDuringDragRef.current) {
      triggeredDuringDragRef.current = true;
      triggerSwitch();
    }
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    startYRef.current = null;
    setIsDragging(false);
    setPullOffset(0);
  };

  const isLight = theme === "light";
  const activeOffset = shouldReduceMotion ? 0 : pullOffset;

  return (
    <div className={styles.lampWrapper}>
      <button
        type="button"
        role="switch"
        aria-checked={isLight}
        aria-label={
          isLight
            ? "Pull lamp cord to switch to dark mode"
            : "Pull lamp cord to switch to light mode"
        }
        title={
          isLight
            ? "Pull or click lamp to switch to Dark Mode"
            : "Pull or click lamp to switch to Light Mode"
        }
        onClick={handleClickToggle}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={styles.lampButton}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 64 76"
          className={styles.lampSvg}
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="portfolio-lamp-shade-dark"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#18181b" />
              <stop offset="32%" stopColor="#52525b" />
              <stop offset="68%" stopColor="#27272a" />
              <stop offset="100%" stopColor="#09090b" />
            </linearGradient>
            <linearGradient
              id="portfolio-lamp-shade-light"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#27272a" />
              <stop offset="32%" stopColor="#71717a" />
              <stop offset="68%" stopColor="#27272a" />
              <stop offset="100%" stopColor="#18181b" />
            </linearGradient>

            <radialGradient
              id="portfolio-bulb-lit"
              cx="45%"
              cy="40%"
              r="60%"
            >
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#f59e0b" />
            </radialGradient>
            <radialGradient
              id="portfolio-bulb-off"
              cx="40%"
              cy="35%"
              r="65%"
            >
              <stop offset="0%" stopColor="#71717a" />
              <stop offset="65%" stopColor="#3f3f46" />
              <stop offset="100%" stopColor="#18181b" />
            </radialGradient>

            <linearGradient
              id="portfolio-light-cone"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#fde047" stopOpacity="0.34" />
              <stop offset="60%" stopColor="#fef08a" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
            </linearGradient>

            <linearGradient
              id="portfolio-knob-metal"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#f4f4f5" />
              <stop offset="50%" stopColor="#a1a1aa" />
              <stop offset="100%" stopColor="#52525b" />
            </linearGradient>
          </defs>

          <polygon
            points="16,30 48,30 62,74 2,74"
            fill="url(#portfolio-light-cone)"
            className={styles.lightCone}
            style={{ opacity: isLight ? 1 : 0 }}
          />

          <line
            x1="32"
            y1="0"
            x2="32"
            y2="11"
            stroke="#71717a"
            strokeWidth="2"
          />
          <rect
            x="27.5"
            y="8"
            width="9"
            height="5"
            rx="1.5"
            fill="url(#portfolio-knob-metal)"
            stroke="#27272a"
            strokeWidth="0.8"
          />

          <path
            d="M 24 13 C 24 11, 40 11, 40 13 L 50 28 C 51 29.5, 49.5 31, 48 31 L 16 31 C 14.5 31, 13 29.5, 14 28 Z"
            fill={
              isLight
                ? "url(#portfolio-lamp-shade-light)"
                : "url(#portfolio-lamp-shade-dark)"
            }
            stroke={isLight ? "#18181b" : "#52525b"}
            strokeWidth="1.1"
          />
          <ellipse
            cx="32"
            cy="30.5"
            rx="16.5"
            ry="2.2"
            fill={isLight ? "#fef9c3" : "#18181b"}
            stroke="#3f3f46"
            strokeWidth="0.7"
          />

          <circle
            cx="32"
            cy="32"
            r="5.5"
            fill={
              isLight
                ? "url(#portfolio-bulb-lit)"
                : "url(#portfolio-bulb-off)"
            }
            stroke={isLight ? "#eab308" : "#52525b"}
            strokeWidth="0.8"
          />

          <motion.g
            animate={{ y: activeOffset }}
            transition={{
              duration: isDragging ? 0 : 0.16,
              ease: [0.2, 0, 0, 1],
            }}
          >
            <line
              x1="44.5"
              y1={29 - activeOffset}
              x2="44.5"
              y2="56"
              stroke="#a1a1aa"
              strokeWidth="1.5"
              strokeDasharray="2 2"
              className={styles.chainLine}
            />
            <circle
              cx="44.5"
              cy="56"
              r="1.8"
              fill="#d4d4d8"
              stroke="#3f3f46"
              strokeWidth="0.6"
            />
            <rect
              x="41.5"
              y="57.5"
              width="6"
              height="9.5"
              rx="2.5"
              fill="url(#portfolio-knob-metal)"
              stroke="#27272a"
              strokeWidth="0.9"
            />
            <line
              x1="42.5"
              y1="61"
              x2="46.5"
              y2="61"
              stroke="#52525b"
              strokeWidth="0.7"
            />
          </motion.g>
        </svg>
      </button>
    </div>
  );
}
