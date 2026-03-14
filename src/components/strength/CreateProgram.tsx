import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, Check, ChevronDown } from "lucide-react";
import { exerciseLibrary, type Exercise, type Program } from "@/data/exercises";

interface CreateProgramProps {
  onSave: (program: Program) => void;
  onCancel: () => void;
}

export function CreateProgram({ onSave, onCancel }: CreateProgramProps) {
  const [name, setName] = useState("");
  const [selected, setSelected] = useState<Exercise[]>([]);
  const [filterMuscle, setFilterMuscle] = useState<string>("All");

  const muscles = ["All", ...Array.from(new Set(exerciseLibrary.map((e) => e.muscle)))];

  const filtered =
    filterMuscle === "All"
      ? exerciseLibrary
      : exerciseLibrary.filter((e) => e.muscle === filterMuscle);

  const toggle = (exercise: Exercise) => {
    setSelected((prev) =>
      prev.find((e) => e.id === exercise.id)
        ? prev.filter((e) => e.id !== exercise.id)
        : [...prev, exercise]
    );
  };

  const handleSave = () => {
    if (!name.trim() || selected.length === 0) return;
    onSave({
      id: `custom-${Date.now()}`,
      name: name.trim(),
      exercises: selected,
      isCustom: true,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
      className="bg-card rounded-2xl p-5 shadow-layered space-y-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-sm text-foreground">New Programme</h2>
        <button onClick={onCancel} className="press-effect">
          <X className="h-4 w-4 text-muted-foreground" />
        </button>
      </div>

      {/* Name input */}
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Programme name…"
        className="w-full bg-secondary rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30"
      />

      {/* Muscle filter */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
        {muscles.map((m) => (
          <button
            key={m}
            onClick={() => setFilterMuscle(m)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap press-effect transition-colors ${
              filterMuscle === m
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-muted-foreground"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Exercise list */}
      <div className="space-y-2 max-h-64 overflow-y-auto hide-scrollbar">
        {filtered.map((ex) => {
          const isSelected = selected.some((s) => s.id === ex.id);
          return (
            <button
              key={ex.id}
              onClick={() => toggle(ex)}
              className={`w-full flex items-center gap-3 rounded-xl p-3 text-left press-effect transition-colors ${
                isSelected ? "bg-primary/10 ring-1 ring-primary/30" : "bg-secondary"
              }`}
            >
              <div
                className={`h-5 w-5 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                  isSelected ? "bg-primary text-primary-foreground" : "bg-muted"
                }`}
              >
                {isSelected && <Check className="h-3 w-3" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{ex.name}</p>
                <p className="text-xs text-muted-foreground">
                  {ex.muscle} · {ex.sets}×{ex.reps}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected count + save */}
      <div className="flex items-center justify-between pt-1">
        <p className="text-xs text-muted-foreground">
          {selected.length} exercise{selected.length !== 1 ? "s" : ""} selected
        </p>
        <button
          onClick={handleSave}
          disabled={!name.trim() || selected.length === 0}
          className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold press-effect disabled:opacity-40"
        >
          Save Programme
        </button>
      </div>
    </motion.div>
  );
}
