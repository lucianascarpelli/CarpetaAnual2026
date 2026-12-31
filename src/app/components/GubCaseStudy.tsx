import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Footer } from "./Footer";
import "./gub-case.css";

const base = "/img/gubuy/";
const proto = "https://www.figma.com/proto/tSHkzSnp4rrqDN4oIToDXJ/gub.uy?node-id=2001-29";

function Image({ name, alt, className = "", eager = false }: { name: string; alt: string; className?: string; eager?: boolean }) {
  return <img src={base + name + ".webp"} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className={"gc-image " + className}/>;
}

function Section({ children, className = "", id }: { children: ReactNode; className?: string; id: string }) {
  const reduced = useReducedMotion();
  return <motion.section id={id} className={"gc-section " + className}
    initial={reduced ? false : { opacity: .25, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: "some" }}
    transition={{ duration: reduced ? 0 : .55, ease: [0.22, 1, 0.36, 1] }}>
    {children}
  </motion.section>;
}

function Heading({ number, label, children, description }: { number: string; label: string; children: ReactNode; description?: string }) {
  return <div className={"gc-heading" + (description ? " gc-heading-split" : "")}>
    <div><p className="gc-eyebrow">{number} / {label}</p><h2>{children}</h2></div>
    {description && <p className="gc-heading-copy">{description}</p>}
  </div>;
}

const comparisons = [
  { title: "Trámites y servicios", key: "home", detail: "El buscador gana protagonismo; el listado alfabético tiene un acceso claro y los recursos secundarios dejan de competir con la búsqueda." },
  { title: "Ficha de renovación", key: "ficha", detail: "Reorganicé la información en pasos y aclaraciones, con un botón visible para consultar los requisitos de cada situación." },
  { title: "Selección de situación", key: "situation", detail: "Agrupé los casos según el lugar de nacimiento y simplifiqué los títulos, manteniendo los términos legales necesarios para identificar cada situación." },
];

type Comparison = typeof comparisons[number];
type CompareSide = "before" | "after";

function ComparisonImage({ type, item, onOpen }: { type: CompareSide; item: Comparison; onOpen: (item: Comparison, side: CompareSide) => void }) {
  return <button type="button" className={"gc-compare-image gc-compare-" + type}
    onClick={() => onOpen(item, type)} aria-haspopup="dialog"
    aria-label={(type === "before" ? "Ampliar diseño original: " : "Ampliar rediseño: ") + item.title}>
    <span>{type === "before" ? "Antes / original" : "Después / rediseño"} <ArrowUpRight size={13} aria-hidden="true" /></span>
    <Image name={type + "-" + item.key} alt={(type === "before" ? "Sitio original: " : "Rediseño: ") + item.title} />
  </button>;
}

function ComparisonDialog({ selection, side, onSide, onClose }: { selection: Comparison | null; side: CompareSide; onSide: (side: CompareSide) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (selection && !node.open) node.showModal();
    if (!selection && node.open) node.close();
  }, [selection]);
  return <dialog ref={dialog} className="gc-dialog" aria-labelledby="gc-dialog-heading" onClose={onClose}
    onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
    {selection && <div className="gc-dialog-inner">
      <div className="gc-dialog-top">
        <div><p className="gc-eyebrow">Comparación / gub.uy</p><h2 id="gc-dialog-heading">{selection.title}</h2></div>
        <button type="button" className="gc-dialog-close" onClick={() => dialog.current?.close()} aria-label="Cerrar comparación"><X size={20} aria-hidden="true"/></button>
      </div>
      <div className="gc-switch" role="group" aria-label="Elegir versión de la interfaz">
        <button type="button" aria-pressed={side === "before"} onClick={() => onSide("before")}>Antes</button>
        <button type="button" aria-pressed={side === "after"} onClick={() => onSide("after")}>Después</button>
      </div>
      <Image name={side + "-" + selection.key} alt={(side === "before" ? "Sitio original: " : "Rediseño: ") + selection.title} className="gc-dialog-image" eager />
      <p>{selection.detail}</p>
    </div>}
  </dialog>;
}

function CaseContent() {
  const reduced = useReducedMotion();
  const [selection, setSelection] = useState<Comparison | null>(null);
  const [side, setSide] = useState<CompareSide>("before");
  const openComparison = (item: Comparison, selectedSide: CompareSide) => {
    setSide(selectedSide);
    setSelection(item);
  };
  return <article className="gc" aria-label="Case study de gub.uy">
    <motion.header className="gc-hero" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .6 }}>
      <div className="gc-hero-meta"><span>Product design / UX/UI</span><span>GUB.UY / 2026</span></div>
      <h1>Renovar tu cédula,<span>con menos vueltas.</span></h1>
      <div className="gc-hero-composition">
        <div className="gc-hero-caption"><strong>gub.uy</strong><p>Rediseño del recorrido de renovación de cédula de identidad.</p></div>
        <Image name="mac-hero" alt="MacBook con la página de trámites y servicios del prototipo de gub.uy" className="gc-hero-mac" eager />
      </div>
      <p className="gc-credit">Luciana Scarpelli · Proyecto académico · Coderhouse</p>
    </motion.header>

    <Section id="desafio" className="gc-context">
      <Heading number="01" label="El desafío" description="gub.uy reúne miles de trámites. El desafío fue simplificar una situación cotidiana: encontrar la renovación del documento, saber qué llevar y acceder al sistema de reservas sin perderse en el camino.">
        Un trámite público debería ser fácil de usar.
      </Heading>
      <dl className="gc-meta-grid">
        <div><dt>Mi rol</dt><dd>UX/UI · Research · Prototipado</dd></div>
        <div><dt>Alcance</dt><dd>Desktop · Renovación de cédula</dd></div>
        <div><dt>Herramientas</dt><dd>Figma · FigJam · Maze</dd></div>
      </dl>
    </Section>

    <Section id="investigacion" className="gc-tinted">
      <Heading number="02" label="Investigación" description="Auditoría heurística, mapa de experiencia y tree testing de la arquitectura original.">
        El problema empieza antes de la reserva.
      </Heading>
      <div className="gc-research-grid">
        <div className="gc-card gc-navy gc-time"><strong>2 min<br/> 49 s</strong><p>Tiempo mediano de la primera tarea. Solo 4 de 8 llegaron al destino; todas volvieron atrás.</p></div>
        <div className="gc-card gc-alphabet">
          <h3>El listado alfabético no alcanzaba.</h3>
          <div className="gc-alphabet-body"><div><strong>C · R · U</strong><p className="gc-semibold">4 de 8 probaron otras letras.</p></div><p>En un catálogo con miles de trámites, había que anticipar el nombre oficial: Documento Nacional de Identidad.</p></div>
        </div>
      </div>
      <p className="gc-note">Tree testing sobre un árbol acotado, sin buscador. Prioricé una entrada directa al trámite y una navegación más clara.</p>
    </Section>

    <Section id="arquitectura">
      <Heading number="03" label="Arquitectura y exploración">De la búsqueda a la acción.</Heading>
      <p className="gc-lead">Una ruta principal por el buscador y una alternativa por el listado alfabético. El recorrido termina al acceder a la reserva.</p>
      <ol className="gc-flow">
        {["Buscar trámite", "Elegir renovación", "Seleccionar situación", "Consultar requisitos", "Acceder a reserva"].map((step,i)=><li key={step}><span>{i+1}</span><p>{step}</p></li>)}
      </ol>
      <div className="gc-pair">
        <figure className="gc-card gc-explore"><Image name="wire" alt="Wireframe de selección de situación" /><figcaption><h3>Wireframe de exploración</h3><p>Probé distintas formas de agrupar los casos.</p></figcaption></figure>
        <figure className="gc-card gc-explore gc-pale"><Image name="situation" alt="Diseño de alta fidelidad de la selección de situación" /><figcaption><h3>La situación de cada persona</h3><p>Requisitos específicos sin mezclar situaciones.</p></figcaption></figure>
      </div>
    </Section>

    <Section id="interfaz">
      <Heading number="04" label="Diseño de interfaz" description="Una identidad institucional reconocible, con una navegación más enfocada en cada tarea.">
        Lo importante,<br className="gc-desktop-break"/> en el momento justo.
      </Heading>
      <div className="gc-interface">
        <figure className="gc-mac-photo"><Image name="mac-2" alt="MacBook con la página de requisitos y acceso a reserva" /></figure>
        <figure className="gc-card gc-navy gc-detail gc-search"><h3 className="gc-detail-label">01 / Buscar</h3><Image name="search" alt="Acercamiento al buscador del rediseño"/><figcaption>Una acción principal evidente.</figcaption></figure>
        <figure className="gc-card gc-pale gc-detail gc-reserve"><h3 className="gc-detail-label">02 / Reservar</h3><Image name="reserve" alt="Acercamiento a la tarjeta Reservá tu audiencia" /></figure>
        <figure className="gc-card gc-brand gc-ficha"><Image name="ficha" alt="Ficha de renovación del documento" /><figcaption><h3>Entendé cómo seguir.</h3><p>Pasos y requisitos antes de continuar.</p></figcaption></figure>
        <figure className="gc-card gc-info"><h3>Información que evita malentendidos</h3><Image name="access" alt="Aviso de presencialidad en la página de requisitos" /><figcaption>Aclaraciones junto a la acción, en lenguaje directo.</figcaption></figure>
      </div>
    </Section>

    <Section id="cambios">
      <Heading number="05" label="Antes y después">Algunos cambios clave.</Heading>
      <p className="gc-lead">Tres ejemplos de cómo el rediseño ayuda a orientarse antes de iniciar la reserva.</p>
      <div className="gc-comparisons">
        {comparisons.map((item,i)=><div className="gc-comparison" key={item.key}>
          <h3><span>0{i+1}.</span> {item.title}</h3>
          <div className="gc-compare-pair"><ComparisonImage type="before" item={item} onOpen={openComparison}/><ComparisonImage type="after" item={item} onOpen={openComparison}/></div>
          <p>{item.detail}</p>
        </div>)}
      </div>
      <p className="gc-note">Seleccioná una captura para ampliarla y alternar entre las dos versiones.</p>
    </Section>

    <Section id="sistema" className="gc-dark-section">
      <Heading number="06" label="Design system y accesibilidad">Una interfaz, un lenguaje.</Heading>
      <p className="gc-lead">Variables y componentes con estados consistentes, microcopy en voseo uruguayo y una auditoría de contraste, foco visible y activación por teclado.</p>
      <div className="gc-palette" aria-label="Paleta azul del diseño">
        {["#B6C1DA","#92A3C7","#6D84B4","#4965A2","#24468F","#1E3A77","#182F5F","#122348","#0C1730"].map(c=><div key={c}><span style={{background:c}}/><small>{c}</small></div>)}
      </div>
      <div className="gc-pair">
        <figure className="gc-card gc-white"><h3>Estados de interacción</h3><Image name="button" alt="Botones en sus estados default, hover, focus y disabled"/><figcaption>Default · Hover · Focus · Disabled</figcaption></figure>
        <figure className="gc-card gc-white"><h3>Feedback y UX Writing</h3><Image name="alert" alt="Variantes de alertas informativa, advertencia, error y éxito"/></figure>
      </div>
    </Section>

    <Section id="validacion">
      <Heading number="07" label="Validación con usuarios">El recorrido funcionó.</Heading>
      <p className="gc-lead">Prueba no moderada en Maze, con siete participantes y tres tareas sobre el prototipo de escritorio.</p>
      <div className="gc-validation">
        <div className="gc-card gc-result"><strong>21/21</strong><h3>tareas completadas</h3><div className="gc-result-meta"><span>7 personas</span><span>0% abandono</span></div></div>
        <figure className="gc-card gc-heatmap"><Image name="heat" alt="Heatmap de los resultados de búsqueda: clics concentrados en la tarjeta de renovación"/><figcaption><h3>Encontraron lo que buscaban.</h3><p>Las 7 personas llegaron a la ficha correcta. Los clics se concentraron en la tarjeta de renovación.</p></figcaption></figure>
      </div>
      <p className="gc-note">Las tres tareas terminaban al llegar a la información o al sistema de reservas. No se evaluaron el pago ni la reserva efectivos.</p>
    </Section>

    <Section id="conclusion" className="gc-conclusion">
      <Heading number="08" label="Conclusión">Diseñar para que la tecnología no sea una barrera.</Heading>
      <p className="gc-lead">Este proyecto me permitió pasar de observar un problema a tomar decisiones fundamentadas y probarlas con personas reales. Comprendí que un servicio público requiere claridad, confianza y respeto por distintos contextos de uso.</p>
      <div className="gc-conclusion-bottom">
        <a href={proto} target="_blank" rel="noopener noreferrer">Ver prototipo interactivo <ArrowUpRight size={20} aria-hidden="true"/></a>
        <span>Luciana Scarpelli / 2026</span>
      </div>
    </Section>
    <ComparisonDialog selection={selection} side={side} onSide={setSide} onClose={() => setSelection(null)} />
  </article>;
}

export function GubCaseStudy() {
  return <div className="min-h-screen bg-[#faf9f6] text-neutral-900">
    <nav className="fixed top-0 w-full z-50 bg-gradient-to-b from-[#faf9f6] via-[#faf9f6]/90 to-[#faf9f6]/0 md:bg-none md:bg-[#faf9f6]/85 md:backdrop-blur-xl md:border-b md:border-neutral-900/5">
      <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center">
        <Link to="/#projects" className="group inline-flex items-center gap-3 rounded-full border border-neutral-900/10 bg-white/90 md:bg-white/70 px-4 py-2.5 text-sm font-medium text-neutral-800 transition-colors hover:border-rose-400 hover:text-rose-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-400">
          <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" /> Volver a proyectos
        </Link>
      </div>
    </nav>
    <main className="pt-16 md:pt-20"><CaseContent/></main>
    <Footer/>
  </div>;
}
