import { useState, useEffect } from "react";

interface TypingEffectProps {
  text: string;
  delay?: number;
  speed?: number;
}

export default function TypingEffect({
  text,
  delay = 0,
  speed = 100,
}: TypingEffectProps) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    if (displayed.length >= text.length) return;

    const timeout = setTimeout(() => {
      setDisplayed(text.slice(0, displayed.length + 1));
    }, speed);

    return () => clearTimeout(timeout);
  }, [started, displayed, text, speed]);

  return (
    <span>
      {displayed}
      <span className="inline-block w-[3px] h-[0.8em] bg-primary ml-1 align-baseline animate-[blink_1s_step-end_infinite]" />
    </span>
  );
}
