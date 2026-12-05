import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Droplet, Layers, Plus, Shovel } from "lucide-react";
import { Button } from "@/components/ui/button";

const stages = [
  {
    title: "The natural beginning",
    detail: "Fine sodium bentonite granules, ready for everyday care.",
    label: "Granules",
    icon: Layers,
  },
  {
    title: "Absorb the everyday",
    detail: "High absorption — up to 350%. Moisture meets naturally powerful bentonite.",
    label: "Absorb",
    icon: Droplet,
  },
  {
    title: "A stronger little clump",
    detail: "Strong clumping brings the granules together for easier cleaning.",
    label: "Clump",
    icon: Plus,
  },
  {
    title: "Clean, with a simple scoop",
    detail: "Remove formed clumps and waste regularly. A little care goes a long way.",
    label: "Scoop",
    icon: Shovel,
  },
] as const;

export function LitterDemo() {
  const [stage, setStage] = useState(0);
  const reduced = useReducedMotion();
  const current = stages[stage] ?? stages[0];
  return (
    <div className="litter-experience">
      <div
        className={`litter-visual litter-stage-${stage}`}
        aria-label={`Illustrative demonstration: ${current.label}`}
      >
        <span className="demo-caption">THE BENTONITE EXPERIENCE</span>
        <div className="falling-granules" />
        <div className="litter-tray">
          <div className="granule-surface" />
          <AnimatePresence>
            {stage === 1 && (
              <motion.div
                key="drop"
                className="demo-drop"
                initial={{ y: -140, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.7 }}
              >
                <Droplet fill="currentColor" />
              </motion.div>
            )}
          </AnimatePresence>
          {stage >= 2 && <div className="litter-clump" />}
          {stage === 3 && <Shovel className="demo-scoop" strokeWidth={1} />}
        </div>
        <span className="demo-note">Illustrative product demonstration</span>
      </div>
      <div className="demo-controls">
        <div className="demo-tabs" role="tablist" aria-label="Bentonite demonstration">
          {stages.map((s, i) => (
            <Button
              key={s.label}
              variant="ghost"
              role="tab"
              aria-selected={stage === i}
              aria-controls="demo-panel"
              id={`demo-tab-${i}`}
              onClick={() => setStage(i)}
              className={stage === i ? "demo-tab selected" : "demo-tab"}
            >
              <s.icon size={18} />
              <span>{s.label}</span>
            </Button>
          ))}
        </div>
        <div
          id="demo-panel"
          role="tabpanel"
          aria-labelledby={`demo-tab-${stage}`}
          className="demo-panel"
        >
          <span className="eyebrow">0{stage + 1} / 04</span>
          <h3>{current.title}</h3>
          <p>{current.detail}</p>
          <Button variant="editorial" onClick={() => setStage((stage + 1) % stages.length)}>
            Next moment <ArrowRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
