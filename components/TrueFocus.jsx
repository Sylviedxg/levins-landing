import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import "./TrueFocus.css";

const HERO_SECOND_LINE = "问题不在预算，在于找错了人";

function splitSentence(sentence, separator) {
  if (sentence.includes("\u200b")) {
    return sentence.split("\u200b");
  }
  if (sentence === HERO_SECOND_LINE) {
    return ["问题不在预算，", "在于", "找错了人"];
  }
  return sentence.split(separator);
}

const TrueFocus = ({
  sentence = "True Focus",
  separator = " ",
  manualMode = false,
  blurAmount = 5,
  borderColor = "green",
  glowColor = "rgba(0, 255, 0, 0.6)",
  animationDuration = 0.5,
  pauseBetweenAnimations = 1,
  className = "",
}) => {
  const words = useMemo(
    () => splitSentence(sentence, separator),
    [sentence, separator]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [lastActiveIndex, setLastActiveIndex] = useState(null);
  const [settled, setSettled] = useState(false);
  const containerRef = useRef(null);
  const wordRefs = useRef([]);
  const [focusRect, setFocusRect] = useState({ x: 0, y: 0, width: 0, height: 0 });

  const hideFrame =
    borderColor === "transparent" ||
    borderColor === "rgba(0,0,0,0)" ||
    borderColor === "#00000000";

  useEffect(() => {
    if (manualMode) {
      setSettled(false);
      const interval = setInterval(
        () => {
          setCurrentIndex((prev) => (prev + 1) % words.length);
        },
        (animationDuration + pauseBetweenAnimations) * 1000
      );
      return () => clearInterval(interval);
    }

    const delayMs = (animationDuration + pauseBetweenAnimations) * 1000;
    const timers = [];
    setSettled(false);
    setCurrentIndex(0);

    let acc = 0;
    for (let i = 1; i < words.length; i++) {
      acc += delayMs;
      timers.push(
        window.setTimeout(() => {
          setCurrentIndex(i);
        }, acc)
      );
    }
    acc += delayMs;
    timers.push(
      window.setTimeout(() => {
        setSettled(true);
      }, acc)
    );

    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [manualMode, animationDuration, pauseBetweenAnimations, words.length, sentence]);

  useEffect(() => {
    if (settled || hideFrame) return;
    if (currentIndex === null || currentIndex === -1) return;
    if (!wordRefs.current[currentIndex] || !containerRef.current) return;

    const parentRect = containerRef.current.getBoundingClientRect();
    const activeRect = wordRefs.current[currentIndex].getBoundingClientRect();

    setFocusRect({
      x: activeRect.left - parentRect.left,
      y: activeRect.top - parentRect.top,
      width: activeRect.width,
      height: activeRect.height,
    });
  }, [currentIndex, words.length, settled, hideFrame]);

  const handleMouseEnter = (index) => {
    if (manualMode) {
      setLastActiveIndex(index);
      setCurrentIndex(index);
    }
  };

  const handleMouseLeave = () => {
    if (manualMode) {
      setCurrentIndex(lastActiveIndex);
    }
  };

  const lastIndex = words.length - 1;

  return (
    <div
      className={`focus-container ${hideFrame ? "no-focus-frame" : ""} ${className}`.trim()}
      ref={containerRef}
    >
      {words.map((word, index) => {
        const isLast = index === lastIndex;
        const isActive = manualMode
          ? index === currentIndex
          : settled
            ? false
            : index === currentIndex;

        const showAccent = isLast && (settled || index === currentIndex);

        const blurred = settled ? false : manualMode ? !isActive : !isActive;

        return (
          <span
            key={index}
            ref={(el) => {
              wordRefs.current[index] = el;
            }}
            className={`focus-word ${manualMode ? "manual" : ""} ${isActive && !manualMode ? "active" : ""}`}
            style={{
              filter: blurred ? `blur(${blurAmount}px)` : "blur(0px)",
              "--border-color": borderColor,
              "--glow-color": glowColor,
              transition: `filter ${animationDuration}s ease`,
            }}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
          >
            {showAccent ? (
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
                  {word}
                </span>
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-indigo-300/80"
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M0 5 Q 50 10 100 5"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                </svg>
              </span>
            ) : (
              <span className={isActive && !settled ? "text-gray-900" : undefined}>{word}</span>
            )}
          </span>
        );
      })}

      {!hideFrame && (
        <motion.div
          className="focus-frame"
          animate={{
            x: focusRect.x,
            y: focusRect.y,
            width: focusRect.width,
            height: focusRect.height,
            opacity: currentIndex >= 0 && !settled ? 1 : 0,
          }}
          transition={{
            duration: animationDuration,
          }}
          style={{
            "--border-color": borderColor,
            "--glow-color": glowColor,
          }}
        >
          <span className="corner top-left" />
          <span className="corner top-right" />
          <span className="corner bottom-left" />
          <span className="corner bottom-right" />
        </motion.div>
      )}
    </div>
  );
};

export default TrueFocus;
