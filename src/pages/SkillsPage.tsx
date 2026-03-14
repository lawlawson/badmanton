import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ExternalLink } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.2, 0, 0, 1] as const } },
};

const categories = ["Offense", "Defense", "Footwork", "Serve"] as const;

interface Tip {
  title: string;
  category: typeof categories[number];
  content: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  videoUrl: string;
}

const tips: Tip[] = [
  {
    title: "Backhand Clear Height",
    category: "Offense",
    level: "Intermediate",
    content: "Rotate your torso fully before initiating the swing. The power comes from the hip-to-shoulder kinetic chain, not the wrist. Contact the shuttle at the highest point above your non-racket shoulder.",
    videoUrl: "https://www.youtube.com/results?search_query=badminton+backhand+clear+technique",
  },
  {
    title: "Deceptive Drop Shot",
    category: "Offense",
    level: "Advanced",
    content: "Use the same preparation as a full smash — big backswing, full body rotation. At the last moment, decelerate the racket head and angle the face to produce a tumbling net drop.",
    videoUrl: "https://www.youtube.com/results?search_query=badminton+deceptive+drop+shot+tutorial",
  },
  {
    title: "Split Step Timing",
    category: "Footwork",
    level: "Beginner",
    content: "Land your split step exactly as your opponent makes contact with the shuttle. This loads your legs for explosive movement in any direction. Practice by watching the opponent's racket, not the shuttle.",
    videoUrl: "https://www.youtube.com/results?search_query=badminton+split+step+timing+tutorial",
  },
  {
    title: "Net Kill Technique",
    category: "Offense",
    level: "Intermediate",
    content: "Keep your racket head above the net tape at all times when approaching. Use a short, punching motion with minimal backswing. Aim for the body or the sideline tramlines.",
    videoUrl: "https://www.youtube.com/results?search_query=badminton+net+kill+technique",
  },
  {
    title: "Defensive Stance",
    category: "Defense",
    level: "Beginner",
    content: "Position slightly behind mid-court with feet wider than shoulder width. Racket at chest height, slightly to the backhand side. Weight on the balls of your feet, knees bent.",
    videoUrl: "https://www.youtube.com/results?search_query=badminton+defensive+stance+position",
  },
  {
    title: "Flick Serve",
    category: "Serve",
    level: "Advanced",
    content: "Disguise the flick serve with the same preparation as a low serve. Use a quick wrist flick at the last moment to send the shuttle to the back of the service box. Vary placement between center and wide.",
    videoUrl: "https://www.youtube.com/results?search_query=badminton+flick+serve+technique",
  },
  {
    title: "Recovery Footwork",
    category: "Footwork",
    level: "Intermediate",
    content: "After every shot, prioritize returning to base position. Use a scissor kick after rear-court shots to maintain balance. The recovery step should begin before your shot lands.",
    videoUrl: "https://www.youtube.com/results?search_query=badminton+recovery+footwork+drill",
  },
  {
    title: "Lift Defense",
    category: "Defense",
    level: "Advanced",
    content: "When under pressure, lift to the deep corners rather than cross-court. A high, deep lift buys recovery time. Use a compact swing with a firm grip to generate height without telegraphing direction.",
    videoUrl: "https://www.youtube.com/results?search_query=badminton+defensive+lift+technique",
  },
];

export default function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState<typeof categories[number] | "All">("All");
  const [expandedTip, setExpandedTip] = useState<string | null>(null);

  const filtered = activeCategory === "All" ? tips : tips.filter((t) => t.category === activeCategory);

  const levelColor = (level: string) => {
    if (level === "Beginner") return "bg-primary/10 text-primary";
    if (level === "Intermediate") return "bg-amber-100 text-amber-700";
    return "bg-red-50 text-red-600";
  };

  return (
    <motion.div className="px-5 pt-14" initial="initial" animate="animate" variants={{ animate: { transition: { staggerChildren: 0.05 } } }}>
      <motion.div variants={fadeUp}>
        <p className="text-section mb-1">Knowledge</p>
        <h1 className="text-display text-foreground">Skills</h1>
      </motion.div>

      {/* Filter pills */}
      <motion.div variants={fadeUp} className="mt-6 flex gap-2 overflow-x-auto hide-scrollbar pb-1">
        {["All", ...categories].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat as typeof activeCategory)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap press-effect transition-colors ${
              activeCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground shadow-soft"
            }`}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Tips */}
      <motion.div variants={fadeUp} className="mt-6 space-y-3 pb-4">
        {filtered.map((tip) => (
          <button
            key={tip.title}
            onClick={() => setExpandedTip(expandedTip === tip.title ? null : tip.title)}
            className="w-full bg-card rounded-2xl p-4 shadow-layered press-effect text-left"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${levelColor(tip.level)}`}>
                    {tip.level}
                  </span>
                  <span className="text-[10px] text-muted-foreground">{tip.category}</span>
                </div>
                <p className="font-semibold text-sm text-foreground">{tip.title}</p>
              </div>
              <ChevronDown
                className={`h-4 w-4 text-muted-foreground transition-transform duration-200 mt-1 ${
                  expandedTip === tip.title ? "rotate-180" : ""
                }`}
              />
            </div>
            {expandedTip === tip.title && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-3 space-y-2.5"
              >
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {tip.content}
                </p>
                <a
                  href={tip.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Watch video tutorial
                </a>
              </motion.div>
            )}
          </button>
        ))}
      </motion.div>
    </motion.div>
  );
}
