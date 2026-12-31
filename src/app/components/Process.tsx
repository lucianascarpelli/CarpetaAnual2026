import { motion, useMotionValue, useSpring, useInView, useReducedMotion, type Variant } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Play, Pause } from "lucide-react";

type ShapeType = "blob" | "square" | "rectangle" | "circle";

const shapeVariants: Record<ShapeType, Variant> = {
  blob: {
    width: 80,
    height: 80,
    borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
    rotate: 0,
    transition: {
      duration: 0.8,
    },
  },
  square: {
    width: 150,
    height: 150,
    borderRadius: "0%",
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 25,
    },
  },
  rectangle: {
    width: 220,
    height: 110,
    borderRadius: "0%",
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 25,
    },
  },
  circle: {
    width: 170,
    height: 170,
    borderRadius: "50%",
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 25,
    },
  },
};

// Four matching cubic segments allow the same shape to morph smoothly.
const mobilePaths = {
  circle: "M -27 -27 C -12 -42 12 -42 27 -27 C 42 -12 42 12 27 27 C 12 42 -12 42 -27 27 C -42 12 -42 -12 -27 -27 Z",
  rectangle: "M -47 -25 C -16 -25 16 -25 47 -25 C 47 -8 47 8 47 25 C 16 25 -16 25 -47 25 C -47 8 -47 -8 -47 -25 Z",
  square: "M -34 -34 C -11 -34 11 -34 34 -34 C 34 -11 34 11 34 34 C 11 34 -11 34 -34 34 C -34 11 -34 -11 -34 -34 Z",
  blob: "M -18 -24 C -3 -38 21 -26 27 -11 C 37 6 19 31 1 29 C -17 28 -33 15 -31 -3 C -29 -15 -25 -21 -18 -24 Z",
};
const steps = [
  [0,60,"circle"], [.10,60,"circle"], [.16,120,"blob"], [.24,180,"rectangle"],
  [.34,180,"rectangle"], [.40,240,"blob"], [.48,300,"square"], [.58,300,"square"],
  [.64,240,"blob"], [.72,180,"rectangle"], [.82,180,"rectangle"], [.88,120,"blob"],
  [1,60,"circle"],
] as const;
const keyTimes = steps.map(([time])=>time).join(";");
const keySplines = steps.slice(1).map(()=>"0.42 0 0.3 1").join(";");
const transformValues = steps.map(([,x])=>x+" 50").join(";");
const pathValues = steps.map(([, ,shape])=>mobilePaths[shape]).join(";");

function MobileShapes() {
  const ref = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);

  useEffect(()=>{
    const graphic = svg.current;
    if(!graphic) return;
    if(reduced || paused || !inView) graphic.pauseAnimations?.();
    else graphic.unpauseAnimations?.();
  },[inView,paused,reduced]);

  return (
    <div ref={ref} className="md:hidden w-full max-w-[420px] relative z-10">
      <svg ref={svg} viewBox="0 0 360 108" className="block w-full h-auto overflow-visible" role="img" aria-label="Una forma rosa se transforma en círculo, rectángulo y cuadrado sucesivamente">
        <g fill="#a3a3a3" fillOpacity=".1" stroke="#737373" strokeWidth="1">
          <circle cx="60" cy="50" r="38"/>
          <rect x="133" y="25" width="94" height="50"/>
          <rect x="266" y="16" width="68" height="68"/>
        </g>
        <g transform="translate(60 50)">
          {!reduced && <animateTransform attributeName="transform" type="translate" values={transformValues} keyTimes={keyTimes} keySplines={keySplines} calcMode="spline" dur="10s" repeatCount="indefinite"/>}
          <path fill="#fb7185" d={mobilePaths.circle} style={{filter:"drop-shadow(0 0 8px rgba(251,113,133,.24))"}}>
            {!reduced && <animate attributeName="d" values={pathValues} keyTimes={keyTimes} keySplines={keySplines} calcMode="spline" dur="10s" repeatCount="indefinite"/>}
          </path>
        </g>
      </svg>
      {!reduced && <button type="button" onClick={()=>setPaused(v=>!v)} aria-label={paused?"Reproducir animación":"Pausar animación"} className="absolute -bottom-2 right-0 p-2 rounded-full text-neutral-400 hover:text-rose-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-400">
        {paused?<Play size={14} aria-hidden="true"/>:<Pause size={14} aria-hidden="true"/>}
      </button>}
    </div>
  );
}

export function Process() {
  const containerRef = useRef<HTMLElement>(null);
  const [hoveredShape, setHoveredShape] = useState<ShapeType>("blob");
  const [isInside, setIsInside] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 30 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 30 });


  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();

    const inside =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;

    setIsInside(inside);

    if (inside) {
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    }
  };

  return (
<section
 id="process"
  ref={containerRef}
  onMouseMove={handleMouseMove}
  className="
    scroll-mt-20
    py-10 md:py-20
    px-6 md:px-12
    text-neutral-50
    relative
    flex flex-col lg:flex-row
    items-center justify-center
    gap-5
    cursor-auto
    min-h-auto lg:min-h-[70vh]
  "
  style={{
    background: "rgba(10,10,10,0.82)",
    backdropFilter: "blur(6px)",
    WebkitBackdropFilter: "blur(6px)",
  }}


>
      {/* Cursor custom (más liviano) */}
      {isInside && (
        <motion.div
          className="hidden md:block absolute top-0 left-0 w-4 h-4 bg-rose-400 rounded-full pointer-events-none z-50 mix-blend-screen"
          style={{
            x: smoothX,
            y: smoothY,
            translateX: "-50%",
            translateY: "-50%",
            boxShadow: "0 0 20px rgba(244,63,94,0.4)",
          }}
          animate={hoveredShape}
          variants={shapeVariants}
        />
      )}

      {/* TEXTO */}
      <div className="lg:w-1/2 relative z-10 max-w-2xl pointer-events-auto cursor-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-[2rem] md:text-5xl lg:text-6xl font-bold mb-4 md:mb-8 tracking-tight leading-tight text-white">
            Que cada proyecto
            <span className="text-rose-400 font-extrabold italic">
              <br />
              encuentre su forma.
            </span>
          </h2>

          <div className="text-base md:text-xl text-neutral-200 font-light space-y-6">
            <p>
              No parto siempre de las mismas herramientas ni de una única disciplina. Me interesa explorar diferentes maneras de abordar una idea y descubrir qué recursos pueden potenciarla.
         </p>

          </div>
        </motion.div>
      </div>

      {/* SHAPES */}
<MobileShapes/>
<div className="hidden md:flex lg:w-1/2 relative flex-col md:flex-row items-center justify-center gap-8 lg:gap-12 w-full max-w-[600px] h-auto z-10 pointer-events-auto">
  <div className="flex flex-col gap-8 items-center">
    <div
      className="w-[170px] h-[170px] rounded-full border border-neutral-600 bg-neutral-400/10 transition-colors hover:border-rose-400/50"
      onMouseEnter={() => setHoveredShape("circle")}
      onMouseLeave={() => setHoveredShape("blob")}
    />

    <div
      className="w-[220px] h-[110px] border border-neutral-600 bg-neutral-400/10 transition-colors hover:border-rose-400/50"
      onMouseEnter={() => setHoveredShape("rectangle")}
      onMouseLeave={() => setHoveredShape("blob")}
    />
  </div>

  <div className="flex flex-col gap-8 items-center mt-6 md:mt-24">
    <div
      className="w-[150px] h-[150px] border border-neutral-600 bg-neutral-400/10 transition-colors hover:border-rose-400/50"
      onMouseEnter={() => setHoveredShape("square")}
      onMouseLeave={() => setHoveredShape("blob")}
    />
  </div>

</div>

    </section>
  );
}
