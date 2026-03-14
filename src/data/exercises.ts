export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  muscle: string;
  description: string;
  badmintonBenefit: string;
  videoUrl: string;
}

export interface Program {
  id: string;
  name: string;
  exercises: Exercise[];
  isCustom?: boolean;
}

export const exerciseLibrary: Exercise[] = [
  {
    id: "bulgarian-split-squats",
    name: "Bulgarian Split Squats",
    sets: 4,
    reps: "8 each",
    muscle: "Legs",
    description: "Rear foot elevated on a bench, lower into a deep single-leg squat. Drive through the front heel to stand.",
    badmintonBenefit: "Builds unilateral leg power for explosive lunges to the net and rear court. Mimics the deep lunge position used in net kills and low retrieves.",
    videoUrl: "https://www.youtube.com/results?search_query=bulgarian+split+squat+form+tutorial",
  },
  {
    id: "box-jumps",
    name: "Box Jumps",
    sets: 3,
    reps: "10",
    muscle: "Plyometric",
    description: "From a quarter squat, explode upward onto a box. Step down and reset between reps.",
    badmintonBenefit: "Develops fast-twitch muscle fibers for jump smashes and intercepting high shuttles. Improves vertical leap and court explosiveness.",
    videoUrl: "https://www.youtube.com/results?search_query=box+jump+technique+tutorial",
  },
  {
    id: "single-leg-deadlift",
    name: "Single-Leg Deadlift",
    sets: 3,
    reps: "10 each",
    muscle: "Posterior Chain",
    description: "Hinge at the hip on one leg, extending the other behind you. Keep your back flat and core braced.",
    badmintonBenefit: "Strengthens hamstrings and glutes for deceleration after lunges. Improves balance critical for off-balance shot recovery.",
    videoUrl: "https://www.youtube.com/results?search_query=single+leg+deadlift+form",
  },
  {
    id: "lateral-lunges",
    name: "Lateral Lunges",
    sets: 3,
    reps: "12 each",
    muscle: "Adductors",
    description: "Step wide to the side, sitting into one hip while keeping the other leg straight. Push back to center.",
    badmintonBenefit: "Targets the adductors and lateral movement pattern used in sideline defense and wide forehand retrieves.",
    videoUrl: "https://www.youtube.com/results?search_query=lateral+lunge+exercise+tutorial",
  },
  {
    id: "overhead-press",
    name: "Overhead Press",
    sets: 4,
    reps: "8",
    muscle: "Shoulders",
    description: "Press a barbell or dumbbells from shoulder height to full lockout overhead. Control the descent.",
    badmintonBenefit: "Strengthens the deltoids and triceps for powerful overhead clears, smashes, and high serves. Builds shoulder stability to prevent rotator cuff injuries.",
    videoUrl: "https://www.youtube.com/results?search_query=overhead+press+form+tutorial",
  },
  {
    id: "pull-ups",
    name: "Pull-Ups",
    sets: 4,
    reps: "8",
    muscle: "Back",
    description: "Hang from a bar with palms facing away. Pull your chin above the bar, squeezing your shoulder blades together.",
    badmintonBenefit: "Develops lat strength for the pulling phase of a smash and steep angle shots. Improves grip endurance for long rallies.",
    videoUrl: "https://www.youtube.com/results?search_query=pull+up+proper+form+tutorial",
  },
  {
    id: "cable-rotations",
    name: "Cable Rotations",
    sets: 3,
    reps: "12 each",
    muscle: "Core",
    description: "Stand perpendicular to a cable machine. Rotate your torso away from the anchor with arms extended at chest height.",
    badmintonBenefit: "Mirrors the rotational mechanics of every overhead stroke. Builds the core power that transfers force from your legs through to the racket.",
    videoUrl: "https://www.youtube.com/results?search_query=cable+rotation+exercise+core",
  },
  {
    id: "wrist-curls",
    name: "Wrist Curls",
    sets: 3,
    reps: "15",
    muscle: "Forearms",
    description: "Rest forearms on your thighs, palms up. Curl a light barbell or dumbbells using only your wrists.",
    badmintonBenefit: "Strengthens wrist flexors for tight net shots, deceptive flick serves, and last-second changes of direction on the shuttle.",
    videoUrl: "https://www.youtube.com/results?search_query=wrist+curl+exercise+forearm",
  },
  {
    id: "shadow-footwork",
    name: "Shadow Footwork",
    sets: 3,
    reps: "60s",
    muscle: "Conditioning",
    description: "Move through all six court corners in sequence without a shuttle, focusing on clean footwork patterns and recovery to base.",
    badmintonBenefit: "Ingrains correct movement patterns so footwork becomes automatic during match play. Builds court-specific cardio endurance.",
    videoUrl: "https://www.youtube.com/results?search_query=badminton+shadow+footwork+drill",
  },
  {
    id: "split-step-drills",
    name: "Split Step Drills",
    sets: 4,
    reps: "20",
    muscle: "Reaction",
    description: "Perform a small hop landing on both feet simultaneously, then react to a visual or audio cue by moving in a random direction.",
    badmintonBenefit: "The split step is the foundation of badminton movement — it pre-loads your legs to react in any direction the moment your opponent hits the shuttle.",
    videoUrl: "https://www.youtube.com/results?search_query=badminton+split+step+drill",
  },
  {
    id: "shuttle-runs",
    name: "Shuttle Runs",
    sets: 5,
    reps: "10m x 4",
    muscle: "Speed",
    description: "Sprint 10 meters, touch the line, sprint back. Repeat 4 times per set with full effort.",
    badmintonBenefit: "Develops acceleration and deceleration — the two most important speed qualities on a 13.4m court where rallies demand constant direction changes.",
    videoUrl: "https://www.youtube.com/results?search_query=shuttle+run+sprint+drill",
  },
  {
    id: "calf-raises",
    name: "Calf Raises",
    sets: 3,
    reps: "20",
    muscle: "Lower Leg",
    description: "Stand on the edge of a step. Lower heels below the platform, then rise to full extension. Pause at the top.",
    badmintonBenefit: "Strengthens the calf-ankle complex for the push-off phase of every lunge and jump. Reduces risk of Achilles injuries common in badminton.",
    videoUrl: "https://www.youtube.com/results?search_query=calf+raise+exercise+tutorial",
  },
  {
    id: "goblet-squats",
    name: "Goblet Squats",
    sets: 3,
    reps: "12",
    muscle: "Legs",
    description: "Hold a dumbbell or kettlebell at chest height. Squat deep with an upright torso, elbows inside knees.",
    badmintonBenefit: "Builds foundational leg strength and mobility for deep court lunges and maintaining a low ready position during rallies.",
    videoUrl: "https://www.youtube.com/results?search_query=goblet+squat+form+tutorial",
  },
  {
    id: "plank-variations",
    name: "Plank Variations",
    sets: 3,
    reps: "45s",
    muscle: "Core",
    description: "Hold a forearm plank, then rotate into side planks. Keep hips level and core braced throughout.",
    badmintonBenefit: "A stable core is essential for balance during lunges, jump smashes, and rapid direction changes on court.",
    videoUrl: "https://www.youtube.com/results?search_query=plank+variations+core+workout",
  },
  {
    id: "resistance-band-rotator-cuff",
    name: "Rotator Cuff Work",
    sets: 3,
    reps: "15 each",
    muscle: "Shoulders",
    description: "Using a resistance band, perform internal and external rotation with elbow at 90°. Slow, controlled movements.",
    badmintonBenefit: "Prevents the rotator cuff injuries that plague badminton players from repetitive overhead smashing and clears.",
    videoUrl: "https://www.youtube.com/results?search_query=rotator+cuff+band+exercise+badminton",
  },
  {
    id: "depth-jumps",
    name: "Depth Jumps",
    sets: 3,
    reps: "8",
    muscle: "Plyometric",
    description: "Step off a box, land briefly, then immediately explode upward as high as possible. Minimize ground contact time.",
    badmintonBenefit: "Trains reactive strength for explosive jump smashes and quick push-offs when the shuttle is played tight to the net.",
    videoUrl: "https://www.youtube.com/results?search_query=depth+jump+plyometric+tutorial",
  },
];

export const defaultPrograms: Program[] = [
  {
    id: "explosive-power-a",
    name: "Explosive Power A",
    exercises: exerciseLibrary.filter((e) =>
      ["bulgarian-split-squats", "box-jumps", "single-leg-deadlift", "lateral-lunges"].includes(e.id)
    ),
  },
  {
    id: "upper-body-power",
    name: "Upper Body Power",
    exercises: exerciseLibrary.filter((e) =>
      ["overhead-press", "pull-ups", "cable-rotations", "wrist-curls"].includes(e.id)
    ),
  },
  {
    id: "court-agility",
    name: "Court Agility",
    exercises: exerciseLibrary.filter((e) =>
      ["shadow-footwork", "split-step-drills", "shuttle-runs", "calf-raises"].includes(e.id)
    ),
  },
];
