import { Hero } from "../components/Hero";
import { Process } from "../components/Process";
import { Projects } from "../components/Projects";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { About } from "../components/About";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** The incoming panel rises slightly over the previous edge, then settles in normal document flow. */
function RisingSection({ children }: { children: ReactNode }) {
  const section = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "start center"] });
  const y = useTransform(scrollYProgress, (progress) => {
    const distance = typeof window !== "undefined" && window.innerWidth < 768 ? 28 : 64;
    return -distance * (1 - progress);
  });
  return <div ref={section} className="relative z-[1]">
    <motion.div style={{ y: reduceMotion ? 0 : y }}>
      {children}
    </motion.div>
  </div>;
}

export function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="text-neutral-900 min-h-screen selection:bg-neutral-900 selection:text-neutral-50 font-sans">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-neutral-900 origin-left z-50"
        style={{ scaleX }}
      />
      <Navbar />
      <main>
        <Hero />
        <div style={{ position: "relative", zIndex: 3 }}>
          <RisingSection><Process /></RisingSection>
          <RisingSection><About /></RisingSection>
          <RisingSection><Projects /></RisingSection>
        </div>
      </main>
      <Footer />
    </div>
  );
}
