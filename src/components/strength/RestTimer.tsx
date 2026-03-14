import { useState } from "react";
import { Timer } from "lucide-react";

export function RestTimer() {
  const [seconds, setSeconds] = useState(60);
  const [active, setActive] = useState(false);

  const startTimer = () => {
    setActive(true);
    setSeconds(60);
    const id = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          clearInterval(id);
          setActive(false);
          return 60;
        }
        return s - 1;
      });
    }, 1000);
  };

  return (
    <div className="bg-card rounded-2xl p-4 shadow-layered flex items-center justify-between">
      <div>
        <p className="text-section">Rest Timer</p>
        <p className="text-display tabular mt-1">{seconds}s</p>
      </div>
      <button
        onClick={startTimer}
        disabled={active}
        className="h-12 w-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center press-effect disabled:opacity-50"
      >
        <Timer className="h-5 w-5" />
      </button>
    </div>
  );
}
