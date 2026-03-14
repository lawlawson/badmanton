import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Plus, Trash2 } from "lucide-react";
import { defaultPrograms, type Program } from "@/data/exercises";
import { RestTimer } from "@/components/strength/RestTimer";
import { SetLogger } from "@/components/strength/SetLogger";
import { CreateProgram } from "@/components/strength/CreateProgram";

export default function StrengthPage() {
  const [selectedProgram, setSelectedProgram] = useState<string | null>(null);
  const [customPrograms, setCustomPrograms] = useState<Program[]>([]);
  const [showCreate, setShowCreate] = useState(false);

  const allPrograms = [...defaultPrograms, ...customPrograms];

  const handleSaveProgram = (program: Program) => {
    setCustomPrograms((prev) => [...prev, program]);
    setShowCreate(false);
  };

  const handleDeleteProgram = (id: string) => {
    setCustomPrograms((prev) => prev.filter((p) => p.id !== id));
    if (selectedProgram === id) setSelectedProgram(null);
  };

  return (
    <div className="px-5 pt-14">
      <p className="text-section mb-1">Training</p>
      <h1 className="text-display text-foreground">Strength</h1>

      <div className="mt-6">
        <RestTimer />
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-section">Programs</p>
          <button
            onClick={() => setShowCreate(!showCreate)}
            className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center press-effect"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <AnimatePresence>
          {showCreate && (
            <CreateProgram
              onSave={handleSaveProgram}
              onCancel={() => setShowCreate(false)}
            />
          )}
        </AnimatePresence>

        {allPrograms.map((prog) => (
          <div key={prog.id}>
            <button
              onClick={() =>
                setSelectedProgram(selectedProgram === prog.id ? null : prog.id)
              }
              className="w-full bg-card rounded-2xl p-4 flex items-center justify-between shadow-layered press-effect"
            >
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-sm text-foreground">{prog.name}</p>
                  {prog.isCustom && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-primary/10 text-primary">
                      Custom
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  {prog.exercises.length} exercises
                </p>
              </div>
              <div className="flex items-center gap-2">
                {prog.isCustom && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteProgram(prog.id);
                    }}
                    className="h-7 w-7 rounded-lg bg-destructive/10 flex items-center justify-center press-effect"
                  >
                    <Trash2 className="h-3 w-3 text-destructive" />
                  </button>
                )}
                <ChevronRight
                  className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                    selectedProgram === prog.id ? "rotate-90" : ""
                  }`}
                />
              </div>
            </button>
            <AnimatePresence>
              {selectedProgram === prog.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ ease: [0.2, 0, 0, 1], duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-3 pt-3">
                    {prog.exercises.map((ex, idx) => (
                      <motion.div
                        key={ex.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: idx * 0.06,
                          duration: 0.35,
                          ease: [0.2, 0, 0, 1],
                        }}
                      >
                        <SetLogger exercise={ex} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
      <div className="h-8" />
    </div>
  );
}
