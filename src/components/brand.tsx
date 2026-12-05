import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { PawPrint } from "lucide-react";
import logo from "@/assets/pawsiya-logo.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <img
      className={`brand-logo ${className}`}
      src={logo}
      alt="PAWSIYA"
      width="1840"
      height="325"
    />
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  return (
    <div ref={ref} className={`parallax-photo ${className}`}>
      <motion.img src={src} alt={alt} loading="lazy" style={{ y: reduced ? 0 : y }} />
    </div>
  );
}

export function Pouch({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pouch-scene ${className}`}
      role="img"
      aria-label="Illustrative black-and-gold PAWSIYA 10 KG pouch, not final packaging"
    >
      <div className="pouch">
        <div className="pouch-seal" />
        <div className="pouch-topline">NATURAL COMFORT. THOUGHTFUL CARE.</div>
        <div className="pouch-brand">
          <Logo />
        </div>
        <div className="pouch-rule" />
        <p className="pouch-title">
          PREMIUM
          <br />
          BENTONITE
          <br />
          <span>CAT LITTER</span>
        </p>
        <PawPrint className="pouch-paw" strokeWidth={0.8} />
        <p className="pouch-natural">
          100% NATURAL
          <br />
          SODIUM BENTONITE
        </p>
        <div className="pouch-bottom">
          <span>
            STRONG CLUMPING
            <br />
            HIGH ABSORPTION · LOW DUST
          </span>
          <strong>
            10<small>KG</small>
          </strong>
        </div>
        <div className="pouch-reflection" />
      </div>
    </div>
  );
}
