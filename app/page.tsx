"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const StarBackground = React.memo(() => {
  const [stars, setStars] = useState<
    Array<{
      id: number;
      x: number;
      y: number;
      targetX: number;
      targetY: number;
      size: number;
      opacity: number;
      animationDuration: number;
      color: string;
    }>
  >([]);

  const [constellations, setConstellations] = useState<
    Array<{
      id: number;
      offsetX: number;
      offsetY: number;
      stars: Array<{ id: number; x: number; y: number; size: number }>;
      lines: Array<[number, number]>;
      scale: number;
      rotation: number;
    }>
  >([]);

  const [fallingStars, setFallingStars] = useState<
    Array<{
      id: number;
      startX: number;
      startY: number;
      moveX: number;
      moveY: number;
      delay: number;
      duration: number;
      size: number;
      angle: number;
    }>
  >([]);

  const [nebulas, setNebulas] = useState<
    Array<{
      id: number;
      x: number;
      y: number;
      width: number;
      height: number;
      color: string;
      animationDuration: number;
      scale: number[];
      opacity: number[];
    }>
  >([]);

  const [comets, setComets] = useState<
    Array<{
      id: number;
      startX: number;
      startY: number;
      moveX: number;
      moveY: number;
      duration: number;
      delay: number;
      size: number;
      angle: number;
      tailColor: string;
    }>
  >([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const generatedStars = Array.from({ length: 150 }).map((_, i) => {
        const rand = Math.random();
        let color = "#ffffff";
        if (rand < 0.33) {
          color = "#aaccff";
        } else if (rand < 0.43) {
          color = "#fff4cc";
        } else if (rand < 0.5) {
          color = "#ffd2a1";
        } else if (rand < 0.55) {
          color = "#ffccbb";
        } else {
          color = "#ffffff";
        }

        return {
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          targetX: Math.random() * 10 - 5,
          targetY: Math.random() * 20 - 10,
          size: Math.random() * 2 + 1,
          opacity: Math.random() * 0.8 + 0.2,
          animationDuration: Math.random() * 10 + 20,
          color,
        };
      });

      setStars(generatedStars);

      const templates = [
        {
          stars: [
            { x: 0, y: 0 },
            { x: 5, y: -2 },
            { x: 10, y: 0 },
            { x: 15, y: 2 },
            { x: 18, y: 8 },
            { x: 25, y: 7 },
            { x: 24, y: 2 },
          ],
          lines: [
            [0, 1],
            [1, 2],
            [2, 3],
            [3, 4],
            [4, 5],
            [5, 6],
            [6, 3],
          ],
        },
        {
          stars: [
            { x: 0, y: 0 },
            { x: 4, y: 5 },
            { x: 8, y: 2 },
            { x: 12, y: 6 },
            { x: 16, y: -1 },
          ],
          lines: [
            [0, 1],
            [1, 2],
            [2, 3],
            [3, 4],
          ],
        },
        {
          stars: [
            { x: 0, y: 0 },
            { x: 8, y: 2 },
            { x: 3, y: 6 },
            { x: 5, y: 7 },
            { x: 7, y: 8 },
            { x: 2, y: 14 },
            { x: 10, y: 12 },
          ],
          lines: [
            [0, 2],
            [1, 4],
            [2, 3],
            [3, 4],
            [2, 5],
            [4, 6],
          ],
        },
        {
          stars: [
            { x: 5, y: 0 },
            { x: 5, y: 5 },
            { x: 0, y: 6 },
            { x: 10, y: 4 },
            { x: 5, y: 10 },
            { x: 7, y: 15 },
          ],
          lines: [
            [0, 1],
            [1, 2],
            [1, 3],
            [1, 4],
            [4, 5],
          ],
        },
      ];

      const newConstellations = Array.from({ length: 4 }).map((_, i) => {
        const template = templates[i % templates.length];
        return {
          id: i,
          offsetX: Math.random() * 60 + 10,
          offsetY: Math.random() * 60 + 10,
          scale: Math.random() * 0.3 + 0.6,
          rotation: Math.random() * 360,
          stars: template.stars.map((s, idx) => ({
            id: idx,
            x: s.x,
            y: s.y,
            size: Math.random() * 1.5 + 1.5,
          })),
          lines: template.lines as Array<[number, number]>,
        };
      });

      setConstellations(newConstellations);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFallingStars(
        Array.from({ length: 15 }).map((_, i) => {
          const angle = Math.random() * 360;
          const rad = (angle * Math.PI) / 180;
          const distance = 150;
          const startX = Math.random() * 100;
          const startY = Math.random() * 100;

          return {
            id: i,
            startX,
            startY,
            moveX: Math.cos(rad) * distance,
            moveY: Math.sin(rad) * distance,
            delay: Math.random() * 20,
            duration: Math.random() * 7 + 4,
            size: Math.random() * 1.5 + 0.5,
            angle,
          };
        }),
      );
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setComets(
        Array.from({ length: 5 }).map((_, i) => {
          const angle = Math.random() * 360;
          const rad = (angle * Math.PI) / 180;
          const distance = 150;
          const startX = Math.random() * 100;
          const startY = Math.random() * 100;

          const tailColors = ["100, 200, 255", "255, 150, 50", "150, 255, 100"];

          return {
            id: i,
            startX,
            startY,
            moveX: Math.cos(rad) * distance,
            moveY: Math.sin(rad) * distance,
            duration: Math.random() * 8 + 4,
            delay: Math.random() * 15 + i * 5,
            size: Math.random() * 0.8 + 0.4,
            angle,
            tailColor: tailColors[i % tailColors.length],
          };
        }),
      );
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setNebulas(
        Array.from({ length: 4 }).map((_, i) => {
          const colors = [
            "rgba(100, 50, 200, 0.35)",
            "rgba(50, 100, 255, 0.2)",
            "rgba(255, 50, 100, 0.2)",
            "rgba(50, 200, 200, 0.2)",
          ];
          return {
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            width: Math.random() * 40 + 30,
            height: Math.random() * 40 + 30,
            color: colors[i % colors.length],
            animationDuration: Math.random() * 20 + 30,
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          };
        }),
      );
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="fixed inset-0 bg-black overflow-hidden"
      style={{ zIndex: -1 }}
    >
      {nebulas.map((nebula) => (
        <motion.div
          key={`nebula-${nebula.id}`}
          className="absolute rounded-full mix-blend-screen pointer-events-none"
          style={{
            zIndex: 1,
            backgroundColor: nebula.color,
            left: `${nebula.x}%`,
            top: `${nebula.y}%`,
            width: `${nebula.width}vw`,
            height: `${nebula.height}vh`,
            filter: "blur(80px)",
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            scale: nebula.scale,
            opacity: nebula.opacity,
          }}
          transition={{
            duration: nebula.animationDuration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full origin-center"
          style={{
            zIndex: 10,
            backgroundColor: star.color,
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
          }}
          animate={{
            opacity: [star.opacity, star.opacity / 2, star.opacity],
            x: [0, `${star.targetX}vw`, 0],
            y: [0, `${star.targetY}vh`, 0],
          }}
          transition={{
            duration: star.animationDuration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      <svg
        className="fixed inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 11 }}
      >
        {constellations.map((constellation) => (
          <g
            key={`constellation-${constellation.id}`}
            style={{
              transform: `translate(${constellation.offsetX}vw, ${constellation.offsetY}vh) scale(${constellation.scale}) rotate(${constellation.rotation}deg)`,
              transformOrigin: "0 0",
            }}
          >
            {constellation.lines.map((line, idx) => {
              const star1 = constellation.stars[line[0]];
              const star2 = constellation.stars[line[1]];
              if (!star1 || !star2) return null;

              return (
                <line
                  key={`line-${constellation.id}-${idx}`}
                  x1={`${star1.x}vw`}
                  y1={`${star1.y}vh`}
                  x2={`${star2.x}vw`}
                  y2={`${star2.y}vh`}
                  stroke="rgba(255, 255, 255, 0.2)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
              );
            })}
            {constellation.stars.map((star) => (
              <circle
                key={`star-${constellation.id}-${star.id}`}
                cx={`${star.x}vw`}
                cy={`${star.y}vh`}
                r={star.size}
                fill="#ffffff"
                style={{
                  filter: "drop-shadow(0px 0px 3px rgba(255,255,255,0.8))",
                }}
              />
            ))}
          </g>
        ))}
      </svg>{" "}
      {fallingStars.map((fallingStar) => (
        <motion.div
          key={`falling-${fallingStar.id}`}
          className="absolute bg-white"
          style={{
            zIndex: 20,
            width: `${fallingStar.size * 50}px`,
            height: `${fallingStar.size}px`,
            borderRadius: "9999px",
            background:
              "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 100%)",
            transformOrigin: "right",
            rotate: `${fallingStar.angle}deg`,
          }}
          initial={{
            opacity: 0,
            left: `${fallingStar.startX}vw`,
            top: `${fallingStar.startY}vh`,
            x: 0,
            y: 0,
          }}
          animate={{
            opacity: [0, 1, 0],
            x: [0, `${fallingStar.moveX}vw`],
            y: [0, `${fallingStar.moveY}vw`],
          }}
          transition={{
            duration: fallingStar.duration,
            repeat: Infinity,
            repeatDelay: fallingStar.delay,
            ease: "linear",
          }}
        />
      ))}
      {comets.map((comet) => (
        <motion.div
          key={`comet-${comet.id}`}
          className="absolute"
          style={{
            zIndex: 5,
            width: `${comet.size * 60}px`,
            height: `${comet.size * 1.5}px`,
            borderRadius: "9999px",
            background: `linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(${comet.tailColor}, 0.2) 40%, rgba(${comet.tailColor}, 0.6) 80%, rgba(255,255,255,1) 100%)`,
            boxShadow: `0 0 ${comet.size * 4}px ${comet.size}px rgba(${comet.tailColor}, 0.4)`,
            transformOrigin: "right",
            rotate: `${comet.angle}deg`,
          }}
          initial={{
            opacity: 0,
            left: `${comet.startX}vw`,
            top: `${comet.startY}vh`,
            x: 0,
            y: 0,
          }}
          animate={{
            opacity: [0, 0.8, 1, 0.8, 0],
            x: [0, `${comet.moveX}vw`],
            y: [0, `${comet.moveY}vw`],
          }}
          transition={{
            duration: comet.duration,
            repeat: Infinity,
            repeatDelay: comet.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
});

StarBackground.displayName = "StarBackground";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [isFastForwardIntro, setIsFastForwardIntro] = useState(false);
  const [isIdle, setIsIdle] = useState(false);
  const [idlePath, setIdlePath] = useState({
    x: ["0vw"],
    y: ["0vh"],
    rotate: [0],
  });
  const [isPushed, setIsPushed] = useState(false);
  const [pushOffset, setPushOffset] = useState({ x: 0, y: 0, rotate: 90 });

  const [displayValue, setDisplayValue] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const inputDigit = (digit: string) => {
    if (waitingForNewValue) {
      setDisplayValue(digit);
      setWaitingForNewValue(false);
    } else {
      setDisplayValue(displayValue === "0" ? digit : displayValue + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplayValue("0.");
      setWaitingForNewValue(false);
      return;
    }
    if (!displayValue.includes(".")) {
      setDisplayValue(displayValue + ".");
    }
  };

  const clearAll = () => {
    setDisplayValue("0");
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNewValue(false);
  };

  const toggleSign = () => {
    setDisplayValue(String(parseFloat(displayValue) * -1));
  };

  const inputPercent = () => {
    setDisplayValue(String(parseFloat(displayValue) / 100));
  };

  const performOperation = (nextOperator: string) => {
    const inputValue = parseFloat(displayValue);

    if (previousValue == null) {
      setPreviousValue(inputValue);
    } else if (operator) {
      const currentValue = previousValue || 0;
      let result = inputValue;
      if (operator === "+") result = currentValue + inputValue;
      else if (operator === "-") result = currentValue - inputValue;
      else if (operator === "×") result = currentValue * inputValue;
      else if (operator === "÷") result = currentValue / inputValue;

      result = parseFloat(result.toFixed(10));
      setDisplayValue(String(result));
      setPreviousValue(result);
    }

    setWaitingForNewValue(true);
    setOperator(nextOperator);
  };

  const calculateResult = () => {
    if (!operator || previousValue == null) return;
    const inputValue = parseFloat(displayValue);
    let result = inputValue;
    if (operator === "+") result = previousValue + inputValue;
    else if (operator === "-") result = previousValue - inputValue;
    else if (operator === "×") result = previousValue * inputValue;
    else if (operator === "÷") result = previousValue / inputValue;

    result = parseFloat(result.toFixed(10));
    setDisplayValue(String(result));
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNewValue(true);
  };

  const handleBackgroundClick = () => {
    if (isIdle || isPushed) return;

    setPushOffset({
      x: (Math.random() - 0.5) * 400,
      y: (Math.random() - 0.5) * 400,
      rotate: (Math.random() - 0.5) * 180,
    });

    setIsPushed(true);
    setTimeout(() => {
      setIsPushed(false);
    }, 2000);
  };

  const handleIntroClick = () => {
    if (isFastForwardIntro) return;
    setIsFastForwardIntro(true);
    setTimeout(() => {
      setShowIntro(false);
    }, 1000);
  };

  useEffect(() => {
    if (isFastForwardIntro) return;
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 16000);
    return () => clearTimeout(timer);
  }, [isFastForwardIntro]);

  useEffect(() => {
    if (showIntro) return;

    let idleTimer: NodeJS.Timeout;
    let throttleTimer: NodeJS.Timeout | null = null;

    const resetIdleTimer = () => {
      setIsIdle(false);

      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        const randomX = Array.from(
          { length: 4 },
          () => `${Math.random() * 60 - 30}vw`,
        );
        const randomY = Array.from(
          { length: 4 },
          () => `${Math.random() * 80 - 40}vh`,
        );
        const randomRotate = Array.from(
          { length: 4 },
          () => Math.random() * 90 - 45,
        );

        setIdlePath({
          x: ["0vw", ...randomX],
          y: ["0vh", ...randomY],
          rotate: [0, ...randomRotate],
        });
        setIsIdle(true);
      }, 15000);
    };

    const handleUserActivity = () => {
      if (throttleTimer) return;
      throttleTimer = setTimeout(() => {
        resetIdleTimer();
        throttleTimer = null;
      }, 200); // Throttle activity checks to every 200ms
    };

    window.addEventListener("mousemove", handleUserActivity);
    window.addEventListener("keydown", handleUserActivity);
    window.addEventListener("touchstart", handleUserActivity);

    resetIdleTimer();

    return () => {
      clearTimeout(idleTimer);
      if (throttleTimer) clearTimeout(throttleTimer);
      window.removeEventListener("mousemove", handleUserActivity);
      window.removeEventListener("keydown", handleUserActivity);
      window.removeEventListener("touchstart", handleUserActivity);
    };
  }, [showIntro]);

  return (
    <>
      <StarBackground />
      {showIntro ? (
        <div
          className="relative h-screen w-full overflow-hidden flex justify-center perspective-[400px] cursor-pointer"
          onClick={handleIntroClick}
        >
          <div className="absolute top-0 w-full h-1/3 bg-linear-to-b from-transparent z-10 pointer-events-none" />

          <motion.div
            initial={{ y: "100%", rotateX: 45, scale: 1, opacity: 1 }}
            animate={{ y: "-70%", rotateX: 45, scale: 0, opacity: 0 }}
            transition={{
              duration: isFastForwardIntro ? 2 : 15,
              ease: isFastForwardIntro ? "easeIn" : "easeInOut",
            }}
            style={{
              textShadow:
                "0 0 3px rgba(254, 218, 74), 0 0 30px rgba(254, 218, 74)",
            }}
            className="text-[#feda4a] font-bold text-center w-full max-w-2xl px-4 mt-auto mb-auto text-2xl sm:text-4xl leading-relaxed origin-bottom"
          >
            <h1 className="text-5xl sm:text-6xl mb-8 font-black uppercase tracking-wider">
              Calculator App
            </h1>
            <p className="mb-6">
              Welcome to the Calculator App! This is a simple calculator built
              with React and Next.js.
            </p>
            <p className="mb-6">
              You can perform basic arithmetic operations like addition,
              subtraction, multiplication, and division.
            </p>
          </motion.div>
        </div>
      ) : (
        <main className="flex min-h-screen flex-col items-center p-8 sm:p-24 text-white relative overflow-hidden perspective-midrange">
          <div
            className="absolute inset-0 z-0 opacity-60"
            onClick={handleBackgroundClick}
          />

          <motion.div
            className="flex flex-col items-center"
            animate={
              isIdle
                ? {
                    y: idlePath.y,
                    x: idlePath.x,
                    rotate: idlePath.rotate,
                    rotateX: 60,
                    scale: [1, 0.4, 0.4, 0.4, 0.4],
                    opacity: [0.8, 0.6, 0.4, 0.2, 0.1],
                  }
                : isPushed
                  ? {
                      y: pushOffset.y,
                      x: pushOffset.x,
                      rotate: pushOffset.rotate,
                      rotateX: 80,
                      scale: 0.05,
                      opacity: 0.05,
                    }
                  : {
                      y: 0,
                      x: 0,
                      rotate: 0,
                      rotateX: 0,
                      scale: 1,
                      opacity: 0.8,
                    }
            }
            transition={
              isIdle
                ? {
                    duration: 45,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatType: "mirror",
                  }
                : isPushed
                  ? { duration: 1.5, ease: "easeIn" }
                  : { duration: 2, ease: "easeOut" }
            }
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="w-full max-w-md h-150 rounded-3xl border border-white/20 p-8 flex flex-col transition-all ease-in-out duration-1000 items-center justify-between shadow-[0_8px_32px_0_rgba(255,255,255,0.2)] hover:shadow-[0_8px_32px_0_rgba(255,255,255,0.4)] bg-white/10 backdrop-blur-md"
            >
              <div className="w-full h-28 mb-6 rounded-2xl border border-white/20 bg-transparent flex items-end justify-end p-5 inset-shadow-sm inset-shadow-white/20 shadow-white/20 shadow-lg overflow-hidden">
                <span className="text-6xl text-white font-light tracking-wider truncate">
                  {displayValue}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-4 w-full">
                <button
                  onClick={clearAll}
                  className="h-16 rounded-full border border-white/20 inset-shadow-sm inset-shadow-white/40 bg-transparent text-white/80 hover:bg-white/20 hover:text-white transition-all hover:scale-105 active:scale-95 active:shadow-white/40 active:shadow-lg active:bg-white/10 text-xl"
                >
                  {displayValue === "0" ? "AC" : "C"}
                </button>
                <button
                  onClick={toggleSign}
                  className="h-16 rounded-full border border-white/20 inset-shadow-sm inset-shadow-white/40 bg-transparent text-white/80 hover:bg-white/20 hover:text-white transition-all hover:scale-105 active:scale-95 active:shadow-white/40 active:shadow-lg active:bg-white/10 text-xl"
                >
                  +/-
                </button>
                <button
                  onClick={inputPercent}
                  className="h-16 rounded-full border border-white/20 inset-shadow-sm inset-shadow-white/40 bg-transparent text-white/80 hover:bg-white/20 hover:text-white transition-all hover:scale-105 active:scale-95 active:shadow-white/40 active:shadow-lg active:bg-white/10 text-xl"
                >
                  %
                </button>
                <button
                  onClick={() => performOperation("÷")}
                  className="h-16 rounded-full border border-yellow-400/30 inset-shadow-sm inset-shadow-yellow-400/50 bg-transparent text-yellow-400 hover:bg-yellow-400/20 hover:text-yellow-300 transition-all hover:scale-105 active:scale-95 active:shadow-yellow-400/40 active:shadow-lg active:bg-yellow-400/10 text-2xl"
                >
                  ÷
                </button>

                <button
                  onClick={() => inputDigit("7")}
                  className="h-16 rounded-full border border-white/20 inset-shadow-sm inset-shadow-white/40 bg-transparent text-white text-2xl hover:bg-white/20 hover:text-white transition-all hover:scale-105 active:scale-95 active:shadow-white/40 active:shadow-lg active:bg-white/10"
                >
                  7
                </button>
                <button
                  onClick={() => inputDigit("8")}
                  className="h-16 rounded-full border border-white/20 inset-shadow-sm inset-shadow-white/40 bg-transparent text-white text-2xl hover:bg-white/20 hover:text-white transition-all hover:scale-105 active:scale-95 active:shadow-white/40 active:shadow-lg active:bg-white/10"
                >
                  8
                </button>
                <button
                  onClick={() => inputDigit("9")}
                  className="h-16 rounded-full border border-white/20 inset-shadow-sm inset-shadow-white/40 bg-transparent text-white text-2xl hover:bg-white/20 hover:text-white transition-all hover:scale-105 active:scale-95 active:shadow-white/40 active:shadow-lg active:bg-white/10"
                >
                  9
                </button>
                <button
                  onClick={() => performOperation("×")}
                  className="h-16 rounded-full border border-yellow-400/30 inset-shadow-sm inset-shadow-yellow-400/50 bg-transparent text-yellow-400 hover:bg-yellow-400/20 hover:text-yellow-300 transition-all hover:scale-105 active:scale-95 active:shadow-yellow-400/40 active:shadow-lg active:bg-yellow-400/10 text-2xl"
                >
                  ×
                </button>

                <button
                  onClick={() => inputDigit("4")}
                  className="h-16 rounded-full border border-white/20 inset-shadow-sm inset-shadow-white/40 bg-transparent text-white text-2xl hover:bg-white/20 hover:text-white transition-all hover:scale-105 active:scale-95 active:shadow-white/40 active:shadow-lg active:bg-white/10"
                >
                  4
                </button>
                <button
                  onClick={() => inputDigit("5")}
                  className="h-16 rounded-full border border-white/20 inset-shadow-sm inset-shadow-white/40 bg-transparent text-white text-2xl hover:bg-white/20 hover:text-white transition-all hover:scale-105 active:scale-95 active:shadow-white/40 active:shadow-lg active:bg-white/10"
                >
                  5
                </button>
                <button
                  onClick={() => inputDigit("6")}
                  className="h-16 rounded-full border border-white/20 inset-shadow-sm inset-shadow-white/40 bg-transparent text-white text-2xl hover:bg-white/20 hover:text-white transition-all hover:scale-105 active:scale-95 active:shadow-white/40 active:shadow-lg active:bg-white/10"
                >
                  6
                </button>
                <button
                  onClick={() => performOperation("-")}
                  className="h-16 rounded-full border border-yellow-400/30 inset-shadow-sm inset-shadow-yellow-400/50 bg-transparent text-yellow-400 hover:bg-yellow-400/20 hover:text-yellow-300 transition-all hover:scale-105 active:scale-95 active:shadow-yellow-400/40 active:shadow-lg active:bg-yellow-400/10 text-2xl"
                >
                  -
                </button>

                <button
                  onClick={() => inputDigit("1")}
                  className="h-16 rounded-full border border-white/20 inset-shadow-sm inset-shadow-white/40 bg-transparent text-white text-2xl hover:bg-white/20 hover:text-white transition-all hover:scale-105 active:scale-95 active:shadow-white/40 active:shadow-lg active:bg-white/10"
                >
                  1
                </button>
                <button
                  onClick={() => inputDigit("2")}
                  className="h-16 rounded-full border border-white/20 inset-shadow-sm inset-shadow-white/40 bg-transparent text-white text-2xl hover:bg-white/20 hover:text-white transition-all hover:scale-105 active:scale-95 active:shadow-white/40 active:shadow-lg active:bg-white/10"
                >
                  2
                </button>
                <button
                  onClick={() => inputDigit("3")}
                  className="h-16 rounded-full border border-white/20 inset-shadow-sm inset-shadow-white/40 bg-transparent text-white text-2xl hover:bg-white/20 hover:text-white transition-all hover:scale-105 active:scale-95 active:shadow-white/40 active:shadow-lg active:bg-white/10"
                >
                  3
                </button>
                <button
                  onClick={() => performOperation("+")}
                  className="h-16 rounded-full border border-yellow-400/30 inset-shadow-sm inset-shadow-yellow-400/50 bg-transparent text-yellow-400 hover:bg-yellow-400/20 hover:text-yellow-300 transition-all hover:scale-105 active:scale-95 active:shadow-yellow-400/40 active:shadow-lg active:bg-yellow-400/10 text-2xl"
                >
                  +
                </button>

                <button
                  onClick={() => inputDigit("0")}
                  className="col-span-2 h-16 rounded-full border border-white/20 inset-shadow-sm inset-shadow-white/40 bg-transparent text-white text-2xl hover:bg-white/20 hover:text-white transition-all hover:scale-105 active:scale-95 active:shadow-white/40 active:shadow-lg active:bg-white/10 flex items-center pl-8"
                >
                  0
                </button>
                <button
                  onClick={inputDecimal}
                  className="h-16 rounded-full border border-white/20 inset-shadow-sm inset-shadow-white/40 bg-transparent text-white text-2xl hover:bg-white/20 hover:text-white transition-all hover:scale-105 active:scale-95 active:shadow-white/40 active:shadow-lg active:bg-white/10"
                >
                  .
                </button>
                <button
                  onClick={calculateResult}
                  className="h-16 rounded-full border border-yellow-400/30 inset-shadow-sm inset-shadow-yellow-400/50 bg-transparent text-yellow-400 hover:bg-yellow-400/20 hover:text-yellow-300 transition-all hover:scale-105 active:scale-95 active:shadow-yellow-400/40 active:shadow-lg active:bg-yellow-400/10 text-2xl"
                >
                  =
                </button>
              </div>
            </motion.div>
          </motion.div>
        </main>
      )}
    </>
  );
}
