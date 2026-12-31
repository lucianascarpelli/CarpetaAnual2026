import { motion, useScroll, useReducedMotion } from "framer-motion";
import { useLayoutEffect, useRef } from "react";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import "./projects-shapes.css";

// All six real project cards travel from the composition to their own grid slots.
// Coordinates intentionally overlap a little; images retain their proportions via object-fit.
const shapes = [
  // The same three geometric silhouettes: square, rectangle, circle.
  { x: .30, y: .26, w: .40, ratio: 1, rotate: -3, circle: false, layer: 6 },
  { x: .15, y: .23, w: .48, ratio: 1.62, rotate: -7, circle: false, layer: 1 },
  { x: .47, y: .16, w: .34, ratio: 1, rotate: 6, circle: false, layer: 2 },
  { x: .12, y: .42, w: .32, ratio: 1, rotate: -3, circle: true, layer: 4 },
  { x: .58, y: .41, w: .33, ratio: 1, rotate: 4, circle: true, layer: 5 },
  { x: .40, y: .51, w: .46, ratio: 1.6, rotate: 5, circle: false, layer: 3 },
];
const thumbnail: Record<string, string> = {
  "fundacion-usl": "/img/covers/fundacion-usl.webp",
  "decia-hnos": "/img/covers/decia-hnos.webp",
};
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

export function Projects() {
  const section = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLElement>(null);
  const pile = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: intro, offset: ["start -80px", "end 80px"] });

  useLayoutEffect(() => {
    const root = section.current;
    const stage = pile.current;
    if (!root || !stage || reduceMotion) return;
    let geometry: { element: HTMLElement; startX: number; startY: number; w: number; h: number; targetW: number; targetH: number; i: number }[] = [];
    let frame = 0;
    const draw = (progress: number) => {
      const p = clamp(progress);
      root.style.setProperty("--grid-reveal", String(smooth(clamp((p - .62) / .38))));
      root.classList.toggle("is-unfolded", p >= .98);
      for (const g of geometry) {
        const s = shapes[g.i];
        // A slight stagger gives the composition room to breathe without delaying navigation.
        const delay = g.i * .018;
        const t = smooth(clamp((p - delay) / (1 - delay)));
        const el = g.element;
        el.style.width = mix(g.w, g.targetW, t) + "px";
        el.style.height = mix(g.h, g.targetH, t) + "px";
        el.style.transform = `translate3d(${mix(g.startX, 0, t)}px,${mix(g.startY, 0, t)}px,0) rotate(${s.rotate * (1 - t)}deg)`;
        el.style.borderRadius = s.circle ? `calc(${50*(1-t)}% + ${12*t}px)` : "12px";
        el.style.zIndex = p >= .98 ? "0" : String(s.layer + 10);
        el.style.setProperty("--shape-shadow", String(1 - t));
      }
    };
    const measure = () => {
      const a = stage.getBoundingClientRect();
      const slots = root.querySelectorAll<HTMLElement>("[data-cover-slot]");
      geometry = Array.from(slots).flatMap(slot => {
        const i = Number(slot.dataset.coverSlot);
        const s = shapes[i];
        const el = slot.querySelector<HTMLElement>("[data-shape-cover]");
        if (!s || !el || !a.width || !a.height) return [];
        const b = slot.getBoundingClientRect();
        return [{ element: el, startX: a.left + a.width*s.x - b.left, startY: a.top + a.height*s.y - b.top,
          w: a.width*s.w, h: a.width*s.w/s.ratio, targetW:b.width, targetH:b.height, i }];
      });
      if (geometry.length) root.classList.add("is-animated");
      draw(scrollYProgress.get());
    };
    const queueMeasure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    // Masonry can rearrange its column wrappers on resize; observe the whole layout.
    const observer = new ResizeObserver(queueMeasure);
    observer.observe(root);
    observer.observe(stage);
    root.querySelectorAll<HTMLElement>("[data-cover-slot]").forEach(slot => observer.observe(slot));
    window.addEventListener("resize", queueMeasure);
    document.fonts?.ready.then(queueMeasure);
    measure();
    const unsubscribe = scrollYProgress.on("change", draw);
    return () => {
      unsubscribe();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", queueMeasure);
      observer.disconnect();
      root.classList.remove("is-animated", "is-unfolded");
      root.style.removeProperty("--grid-reveal");
      root.querySelectorAll<HTMLElement>("[data-shape-cover]").forEach(el => el.removeAttribute("style"));
    };
  }, [scrollYProgress, reduceMotion]);

  return (
    <div ref={section} className="shape-portfolio relative isolate">
      <section id="process" ref={intro} className="shape-intro scroll-mt-20">
        <div className="shape-intro-inner max-w-7xl mx-auto">
          <div className="shape-text">
            <p className="text-xs uppercase tracking-[0.22em] text-neutral-300 mb-5">Mi enfoque</p>
            <h2 className="text-[2.3rem] md:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.05] text-white">
              Cada proyecto pide{" "}
              <span className="text-rose-400 italic font-extrabold block">una forma distinta.</span>
            </h2>
            <p className="mt-6 text-base md:text-xl text-neutral-200 font-light max-w-[470px] leading-relaxed">
              Combino diseño visual, motion, UX/UI y desarrollo para encontrar la mejor manera de dar vida a cada idea.
            </p>
            <a href="#projects" className="inline-flex items-center gap-3 mt-8 text-sm font-medium text-white hover:text-rose-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-400 transition-colors">
              Ver proyectos <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
          <div ref={pile} className="shape-pile" aria-hidden="true" />
        </div>
      </section>
      <section id="projects" className="shape-grid scroll-mt-20 py-20 px-6 md:px-12 bg-white min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="shape-grid-heading mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 mb-4">
              Proyectos <span className="text-rose-400 italic">seleccionados</span>
            </h2>
            <p className="text-xl text-neutral-700 max-w-2xl font-light">
              Una selección de trabajos académicos y profesionales en diseño visual, experiencias digitales y desarrollo web.
            </p>
          </div>
          <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 900: 3 }}>
            <Masonry gutter="1.5rem">
              {projects.map((project, index) => (
                <Link to={`/proyecto/${project.id}`} key={project.id} aria-label={`Ver proyecto: ${project.title}`}
                  className="shape-project group block w-full rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900">
                  <div data-cover-slot={index}
                    className={`shape-slot relative w-full ${index % 2 === 0 ? "aspect-[41/42] md:aspect-auto md:h-[420px]" : "aspect-[41/30] md:aspect-auto md:h-[300px]"}`}>
                    <div data-shape-cover className="shape-cover">
                      <motion.div layoutId={`card-container-${project.id}`} className="relative w-full h-full overflow-hidden cursor-pointer bg-neutral-100" style={{borderRadius:"inherit"}}>
                        <motion.img layoutId={`card-img-${project.id}`} src={thumbnail[project.id] ?? project.imgcover} alt={project.title} loading="eager" decoding="async"
                          className="block w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out" />
                        <div className="shape-simple-label">{project.title}</div>
                        <div className="shape-grid-overlay absolute inset-0 bg-neutral-900/50 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 z-10 flex flex-col justify-end p-6 backdrop-blur-[1px]">
                          <div className="flex flex-wrap gap-2 mb-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 transition-all duration-500">
                            {project.tools.map(tool => <span key={tool} className="px-2 py-1 bg-black/50 text-white text-xs rounded-md">{tool}</span>)}
                          </div>
                          <div className="flex items-center gap-2 text-rose-400 text-sm font-semibold mt-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 transition-all duration-500 delay-200">
                            Ver el proyecto <ArrowRight size={16} />
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                  <div className="shape-caption pt-3 pb-2 flex justify-between items-start gap-3">
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
                      <p className="mt-1 text-xs font-medium tracking-wide leading-relaxed text-neutral-600">{project.category.replace(/\s*\|\s*/g, " · ")}</p>
                    </div>
                    <ArrowRight size={20} className="shrink-0 mt-1 text-rose-400 transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </Masonry>
          </ResponsiveMasonry>
        </div>
      </section>
    </div>
  );
}
