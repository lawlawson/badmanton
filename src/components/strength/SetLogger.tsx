import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Plus, Minus, ExternalLink } from "lucide-react";
import type { Exercise } from "@/data/exercises";

export function SetLogger({ exercise }: { exercise: Exercise }) {
  const [logged, setLogged] = useState(0);
  const [showDetail, setShowDetail] = useState(false);

  return (
    <motion.div
      layout
      className="bg-card rounded-2xl p-4 shadow-layered"
      transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
    >
      <div className="flex justify-between items-start">
        <div className="flex-1 min-w-0">
          <button
            onClick={() => setShowDetail(!showDetail)}
            className="flex items-center gap-1.5 group"
          >
            <p className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
              {exercise.name}
            </p>
            <ChevronDown
              className={`h-3 w-3 text-muted-foreground transition-transform duration-200 ${
                showDetail ? "rotate-180" : ""
              }`}
            />
          </button>
          <p className="text-xs text-muted-foreground">{exercise.muscle} · {exercise.reps}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLogged(Math.max(0, logged - 1))}
            className="h-8 w-8 rounded-lg bg-secondary flex items-center justify-center press-effect"
          >
            <Minus className="h-3 w-3 text-foreground" />
          </button>
          <span className="text-sm font-semibold tabular w-8 text-center text-foreground">
            {logged}/{exercise.sets}
          </span>
          <button
            onClick={() => setLogged(Math.min(exercise.sets, logged + 1))}
            className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center press-effect"
          >
            <Plus className="h-3 w-3" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showDetail && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-3 pt-3 border-t border-border space-y-2.5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                  How to perform
                </p>
                <p className="text-sm text-foreground leading-relaxed">{exercise.description}</p>
              </div>
              <div className="bg-primary/5 rounded-xl p-3">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-primary mb-1">
                  Why it helps your game
                </p>
                <p className="text-sm text-foreground leading-relaxed">{exercise.badmintonBenefit}</p>
              </div>
              <a
                href={exercise.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-semibold text-primary hover:underline press-effect"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Watch video tutorial
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-3 h-1 bg-secondary rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-primary rounded-full"
          initial={false}
          animate={{ width: `${(logged / exercise.sets) * 100}%` }}
          transition={{ ease: [0.2, 0, 0, 1], duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
}
