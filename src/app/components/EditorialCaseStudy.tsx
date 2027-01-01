import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Maximize2, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { Project } from "../data/projects";
import { Footer } from "./Footer";
import "./editorial-case.css";

type Media = { src: string; alt: string; caption?: string; square?: boolean };
type SectionData = {
  label: string;
  title: string;
  copy: string;
  media?: Media[];
  steps?: string[];
  swatches?: string[];
  layout?: "pair" | "feature" | "stack" | "split" | "portrait";
  tone?: "pale" | "dark";
  link?: { href: string; text: string };
};
type Story = {
  theme: { accent: string; dark: string; pale: string; ink?: string };
  discipline: string;
  title: [string, string];
  context: string;
  contextTitle: string;
  approach: string;
  role: string;
  heroAlt: string;
  hero?: string;
  credit: string;
  sections: SectionData[];
  takeaway: string;
  closing: string;
  link?: { href: string; text: string };
};

const media = (src: string, alt: string, caption?: string, square?: boolean): Media => ({ src, alt, caption, square });
const fusl = "/img/fusl/";
const qp = "/img/quienpara/";
const camino = "/img/caminodelacosecha/";
const tigo = "/img/tigo/";
const decia = "/img/decia/";

const stories: Record<string, Story> = {
  "fundacion-usl": {
    theme: { accent: "#184384", dark: "#041b54", pale: "#e6f0ff" },
    discipline: "Identidad visual · Web · Motion",
    title: ["Uruguay Sin Límites.", "Aprender sin fronteras."],
    contextTitle: "Dar visibilidad a una causa real.",
    context: "Una fundación que conecta a niños y niñas de escuelas rurales de Uruguay con voluntarios de distintos lugares del mundo, a través del aprendizaje del inglés y el intercambio cultural.",
    approach: "En Re|creación 26 de ORT trabajamos con una contraparte real. La propuesta unificó la comunicación institucional, el sitio web, las redes sociales y los recursos educativos en un sistema reconocible.",
    role: "Diseño multimedia · Desarrollo web · Animación · Edición",
    hero: fusl+"editorial/hero.webp",
    heroAlt: "Aplicaciones de la identidad y comunicación de Fundación Uruguay Sin Límites",
    credit: "Luciana Scarpelli (Diseño Multimedia) · Natalia Méndez (Diseño Gráfico) · ORT Uruguay",
    sections: [
      {
        label: "Comunicación institucional",
        title: "Una historia que cruza fronteras.",
        copy: "El video institucional presenta el trabajo de la fundación a través de testimonios y escenas registradas en dos escuelas rurales. La edición y los motion graphics conectan el alcance del programa con las personas que participan en él.",
        media: [media(fusl+"VIDEO PRESENTACION .mp4", "Video institucional de la fundación", "Video institucional / edición y motion graphics")],
      },
      {
        label: "Diseño y desarrollo web",
        title: "Un punto de encuentro digital.",
        copy: "Diseñé y desarrollé el sitio en WordPress, con recursos interactivos como una línea de tiempo, un mapa de voluntarios y elementos animados. La navegación organiza la misión, los programas y las maneras de involucrarse, con contenidos en español e inglés.",
        tone: "pale",
        media: [media(fusl+"sitio web fusl.mp4", "Recorrido por el sitio web de la fundación", "Recorrido de la interfaz / diseño y desarrollo"), media(fusl+"IMAGEN_1.jpg", "Mockups móviles del sitio: inicio, testimonios y opciones para colaborar", "Diseño responsive / inicio, testimonios y colaboración")],
        layout: "stack",
        link: { href: "https://uruguaysinlimites.org/", text: "Visitar el sitio publicado" },
      },
      {
        label: "Contenido educativo",
        title: "Una identidad que también enseña.",
        copy: "La serie Around Us utiliza personajes, diálogos y juegos para acercar contenidos de inglés a los niños. Emma y Max guían las actividades, con pausas pensadas para escuchar, repetir y practicar dentro del aula.",
        media: [media(fusl+"editorial/colors.webp", "Título del video educativo Colors Around Us", "Colors Around Us"), media(fusl+"editorial/weather.webp", "Título del video educativo Weather Around Us", "Weather Around Us")],
        layout: "pair",
      },
      {
        label: "Sistema de comunicación",
        title: "Distintos formatos, una misma voz.",
        copy: "La identidad desarrollada por Natalia Méndez parte del sol como símbolo de Uruguay y del encuentro entre culturas. Extendimos este lenguaje a publicaciones, historias y recursos institucionales, con plantillas reutilizables para sostener la comunicación.",
        swatches: ["#041B54", "#85BCF9", "#FF6647", "#F9C006", "#FFF6F3", "#191919"],
        media: [media(fusl+"IMAGEN_3.jpg", "Mockup de plantillas de Instagram de Uruguay Sin Límites", "Plantillas reutilizables para redes")],
      },
      {
        label: "Reels y redes sociales",
        title: "Historias que salen del aula.",
        copy: "Piezas que combinan registro real, animación y datos culturales: desde la adaptación del video institucional hasta las apariciones de Emma y Max y los Fun Facts. Estos fotogramas pertenecen a la carpeta original del proyecto.",
        tone: "pale",
        layout: "portrait",
        media: [media(fusl+"editorial/emma-reel.webp", "Fotograma de un reel con personajes animados", "Personajes en situaciones reales"), media(fusl+"editorial/fun-facts.webp", "Fotograma del reel Fun Facts Around the World", "Fun Facts Around the World")],
        link: { href: "https://www.instagram.com/uruguaysinlimitesuy/", text: "Ver perfil oficial de la fundación" },
      },
      {
        label: "El proyecto en uso",
        title: "De la universidad a una organización real.",
        copy: "El proyecto fue seleccionado entre los trabajos destacados de Re|creación 26 de ORT. La fundación presentó oficialmente su trabajo en noviembre de 2026 y su sitio está publicado. El logro aquí es que la propuesta trascendió la entrega académica.",
        tone: "pale",
        media: [media(fusl+"IMAGEN_4.jpg", "Registro fotográfico de un alumno con el símbolo del sol en una escuela rural", "La identidad en su contexto educativo")],
        link: { href: "https://fd.ort.edu.uy/novedades/recreacion-26-la-edicion-con-mayor-participacion-hasta-la-fecha", text: "Ver la publicación de ORT" },
      },
    ],
    takeaway: "Diseñar para que una causa pueda llegar más lejos.",
    closing: "Un proyecto integral en el que el diseño visual, la tecnología y el audiovisual se complementan para darle a una organización herramientas de comunicación que puede seguir utilizando.",
    link: { href: "https://uruguaysinlimites.org/", text: "Explorar el sitio web" },
  },
  "quien-para": {
    theme: { accent: "#9a3e66", dark: "#59273f", pale: "#f8e8ef" },
    discipline: "UX/UI · Research · Sistema visual",
    title: ["¿Quién para?", "Encontrar con quién compartir un plan."],
    contextTitle: "Encontrar compañía también es parte del plan.",
    context: "Descubrir eventos es solo una parte del problema: a veces lo difícil es encontrar a alguien con quien ir. La propuesta explora una forma de conectar personas a partir de sus intereses y del entretenimiento local.",
    approach: "El proyecto combina investigación de usuarios, exploración visual y diseño de una aplicación social. El resultado es un prototipo de alta fidelidad en Figma, con validaciones a través de Maze.",
    role: "Investigación · UX/UI · Identidad visual · Prototipado",
    heroAlt: "Presentación visual del proyecto ¿Quién Para?",
    credit: "Luciana Scarpelli · Proyecto académico · 2024",
    sections: [
      {
        label: "Concepto y lenguaje visual",
        title: "Que el primer paso sea más fácil.",
        copy: "La identidad propone una experiencia cercana y dinámica. El lenguaje visual busca acompañar la intención del producto: pasar del interés por un evento al encuentro con otras personas.",
        media: [media(qp+"Quienpara2.webp", "Paleta e iconografía de ¿Quién Para?", "Sistema visual / paleta e iconografía")],
      },
      {
        label: "Experiencia digital",
        title: "El evento como punto de partida.",
        copy: "La propuesta permite explorar eventos por interés, indicar si se busca pareja, amistades o ambos, y conectar con perfiles a partir de los planes. La identidad acompaña la experiencia desde el ingreso hasta el detalle de cada evento.",
        steps:["Elegir qué buscar", "Descubrir eventos", "Consultar el detalle", "Conectar con personas"],
        tone: "pale",
        media: [media(qp+"Quienpara4.webp", "Ingreso, selección de preferencias y listado de eventos", "Ingreso y exploración"), media(qp+"Quienpara1.webp", "Detalle de evento, agenda y perfil de contacto", "Evento, agenda y conexión")],
        layout: "stack",
      },
      {
        label: "Prototipo interactivo",
        title: "Una propuesta para explorar y validar.",
        copy: "El trabajo llegó a un prototipo de alta fidelidad trabajado en Figma y evaluado con Maze. Lo presento como una propuesta académica de producto, no como una aplicación lanzada.",
        media: [media(qp+"Quienpara3.webp", "Mockup de la lista de descubrimiento de eventos", "Pantalla de descubrimiento")],
      },
    ],
    takeaway: "Diseño digital para conexiones reales.",
    closing: "Una exploración académica de cómo las interfaces pueden acompañar la interacción social, desde una idea inicial hasta un prototipo que se puede recorrer y evaluar.",
  },
  "camino-de-la-cosecha": {
    theme: { accent: "#3e6b45", dark: "#244f38", pale: "#eaf2e3" },
    discipline: "Diseño interactivo · Arduino · Identidad",
    title: ["Camino de la Cosecha.", "Aprender jugando."],
    contextTitle: "Transformar la visita en aprendizaje.",
    context: "Un juego pensado para niños de 8 a 12 años al final del recorrido de una fábrica de arroz. El desafío fue transformar los contenidos del recorrido en una experiencia de aprendizaje física e interactiva.",
    approach: "Trabajamos junto a estudiantes de Diseño Industrial. Mi aporte principal fue integrar el cableado y la programación del sistema con Arduino, además de la identidad inicial y la producción del video promocional.",
    role: "Electrónica y programación · Diseño visual · Video",
    heroAlt: "Visualización del juego educativo Camino de la Cosecha",
    credit: "Luciana Scarpelli · Proyecto interdisciplinario · 2025",
    sections: [
      {
        label: "Interacción física",
        title: "El diseño también ocurre fuera de la pantalla.",
        copy: "El juego propone memorizar una secuencia de luces y repetirla antes de 90 segundos. Trabajé en la programación y la electrónica que conectan las acciones físicas con las respuestas del sistema, junto al equipo de Diseño Industrial.",
        steps:["Observar la secuencia", "Memorizar las luces", "Repetir el orden", "Avanzar de nivel"],
        tone: "pale",
        media: [media(camino+"camino1.webp", "Versión de mesa del juego Camino de la Cosecha", "Versión de mesa"), media(camino+"camino3.webp", "Controlador portátil del proyecto", "Versión portátil")],
        layout: "pair",
      },
      {
        label: "Identidad visual",
        title: "El universo gráfico del recorrido.",
        copy: "El logo y los colores fueron parte del proyecto original. Para esta presentación desarrollé además una propuesta gráfica que amplía ese lenguaje visual, sin confundirla con las piezas realizadas durante la producción.",
        swatches:["#528B59","#B42817","#3B4BA6"],
        media: [media(camino+"camino2.webp", "Exploración gráfica de logo, paleta e iconografía", "Exploración gráfica para el portfolio"), media(camino+"camino4.webp", "Instrucciones ilustradas del juego", "Instrucciones de juego")],
        layout: "pair",
      },
      {
        label: "Video promocional",
        title: "La experiencia en movimiento.",
        copy: "Además del desarrollo técnico y visual, realicé el video promocional para comunicar la dinámica y el concepto del juego.",
        media: [media(camino+"camino7.mp4", "Video promocional de Camino de la Cosecha", "Video promocional")],
      },
    ],
    takeaway: "Conectar lo visual con lo tangible.",
    closing: "Un proyecto que me permitió trabajar entre disciplinas y unir comunicación, programación e interacción física en una experiencia educativa.",
  },
  "tigo-uruguay": {
    theme: { accent: "#001eb4", dark: "#00167e", pale: "#e4f4ff" },
    discipline: "Motion graphics · Diseño digital · Campañas",
    title: ["Tigo Uruguay.", "Una marca, múltiples formatos."],
    contextTitle: "Una selección de trabajo profesional.",
    context: "Una selección de trabajos realizados como diseñadora multimedia en Publicis para Tigo Uruguay. Las piezas acompañan campañas y comunicaciones digitales e institucionales dentro de un sistema de marca establecido.",
    approach: "Mi trabajo combina composición, edición y animación para adaptar mensajes a distintos formatos y contextos, desde contenidos para redes hasta gráfica de vía pública.",
    role: "Diseño multimedia · Motion graphics · Adaptaciones",
    heroAlt: "Selección visual de trabajos de Tigo Uruguay",
    credit: "Luciana Scarpelli · Publicis · Tigo Uruguay · 2026",
    sections: [
      {
        label: "Contenido digital",
        title: "Diseñar para captar la atención.",
        copy: "En redes, las decisiones de ritmo, composición y tipografía ayudan a que el mensaje se entienda rápido. Esta selección reúne piezas animadas desarrolladas dentro de las campañas de la marca.",
        media: [media(tigo+"reels.mp4", "Selección de reels para Tigo Uruguay", "Selección de reels")],
      },
      {
        label: "Campañas en movimiento",
        title: "Una identidad, distintas historias.",
        copy: "Dos ejemplos de cómo el sistema visual se adapta a comunicaciones diferentes: la campaña de verano y Ecocanje, con sus propias necesidades de narrativa y formato.",
        tone: "pale",
        media: [media(tigo+"verano.mp4", "Pieza animada de la campaña de verano de Tigo", "Verano", true), media(tigo+"ecocanje.mp4", "Pieza animada de Ecocanje de Tigo", "Ecocanje", true)],
        layout: "pair",
      },
      {
        label: "Vía pública",
        title: "Del feed a la calle.",
        copy: "El diseño también se lleva a soportes físicos, adaptando la jerarquía, la legibilidad y la composición al lugar y a la escala de cada pieza.",
        media: [media(tigo+"via-publica.webp", "Aplicaciones gráficas de Tigo Uruguay en vía pública", "Gráfica de vía pública")],
      },
    ],
    takeaway: "Coherencia visual en cada punto de contacto.",
    closing: "Trabajar con un sistema de marca consolidado supone adaptar ideas a muchos formatos sin perder de vista el mensaje. Esta selección refleja mi aporte de diseño y motion dentro de un equipo creativo.",
  },
  "decia-hnos": {
    theme: { accent: "#315e55", dark: "#204b43", pale: "#e6efea" },
    discipline: "UI design · Diseño web · Front-end",
    title: ["Decia Hnos.", "Una nueva forma de explorar propiedades."],
    contextTitle: "Presentar propiedades con claridad.",
    context: "El sitio de una inmobiliaria tiene que ayudar a orientarse entre propiedades y presentar la información de forma clara. El desafío fue diseñar una interfaz y llevarla a código, con una estética alineada a la marca.",
    approach: "Diseñé la interfaz completa en Figma y desarrollé el front-end con HTML, CSS y JavaScript, organizando la búsqueda, la información y la navegación para distintos tamaños de pantalla.",
    role: "Diseño de interfaz · Desarrollo front-end",
    heroAlt: "Presentación del diseño web para Decia Hnos",
    credit: "Luciana Scarpelli · Decia Hnos Inmobiliaria · 2026",
    sections: [
      {
        label: "Diseño de interfaz",
        title: "Las propiedades como protagonistas.",
        copy: "La dirección visual privilegia las imágenes, mientras que los filtros por zona, tipo, precio y ambientes permiten orientar la búsqueda. Las fichas organizan fotografías, características y ubicación de cada propiedad.",
        media: [media(decia+"decia5.webp", "Composición desktop con listado, galería y ficha de propiedad", "Búsqueda y detalle / desktop")],
      },
      {
        label: "Conectar con el usuario",
        title: "De explorar a consultar.",
        copy: "Además de presentar propiedades destacadas, el sitio dispone de una entrada para vender o alquilar una propiedad. Los formularios y llamados a la acción acompañan los distintos motivos de visita.",
        media: [media(decia+"decia2.webp", "Carrusel de propiedades y formulario para contactar a la inmobiliaria", "Destacados y formulario de contacto")],
      },
      {
        label: "De Figma al navegador",
        title: "Una interfaz diseñada para funcionar.",
        copy: "El trabajo no terminó en los mockups: implementé el front-end y su adaptación responsive en HTML, CSS y JavaScript. La estructura visual permite mostrar las propiedades y navegar entre contenidos de forma consistente.",
        tone: "pale",
        media: [media(decia+"decia4.webp", "Listados y detalle de propiedades en mobile", "Listado y ficha / mobile"), media(decia+"decia6.webp", "Vista móvil de datos y mapa de una propiedad", "Detalle y ubicación")],
        layout: "pair",
        link: { href: "https://decia.uy/", text: "Visitar el sitio web" },
      },
    ],
    takeaway: "Del criterio visual a la implementación.",
    closing: "Una experiencia que conecta diseño y desarrollo: pensar una interfaz, definir cómo se organiza su contenido y convertirla en un sitio web funcional.",
    link: { href: "https://decia.uy/", text: "Ver el sitio publicado" },
  },
};

function Reveal({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  const reduced = useReducedMotion();
  return <motion.section id={id} className={"ec-section " + className}
    initial={reduced ? false : { opacity: .3, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: "some" }} transition={{ duration: reduced ? 0 : .5, ease: [0.22,1,.36,1] }}>
    {children}
  </motion.section>;
}

function Heading({ number, label, title, copy }: { number: number; label: string; title: string; copy?: string }) {
  return <div className={"ec-heading" + (copy ? " ec-heading-split" : "")}>
    <div><p className="ec-eyebrow">{String(number).padStart(2,"0")} / {label}</p><h2>{title}</h2></div>
    {copy && <p className="ec-heading-copy">{copy}</p>}
  </div>;
}

function MediaFigure({ item, onOpen }: { item: Media; onOpen: (item:Media)=>void }) {
  const video = /\.(mp4|mov|webm)$/i.test(item.src);
  return <figure className={"ec-media" + (item.square ? " ec-square" : "")}>
    {video ? <video src={item.src + "#t=0.001"} controls playsInline preload="metadata" aria-label={item.alt} /> :
      <button type="button" className="ec-image-button" aria-label={"Ampliar " + item.alt} aria-haspopup="dialog" onClick={()=>onOpen(item)}>
        <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
        <span className="ec-zoom" aria-hidden="true"><Maximize2 size={17}/></span>
      </button>}
    {item.caption && <figcaption>{item.caption}</figcaption>}
  </figure>;
}

function ImageDialog({ item, onClose }: { item:Media|null; onClose:()=>void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const d=ref.current;
    if (d && item && !d.open) d.showModal();
    if (d && !item && d.open) d.close();
  },[item]);
  return <dialog ref={ref} className="ec-dialog" aria-label={item?.alt ?? "Imagen ampliada"} onClose={onClose}
      onClick={e=>{if(e.target===e.currentTarget)ref.current?.close()}}>
    {item && <div className="ec-dialog-inner">
      <div className="ec-dialog-top"><p>{item.caption || item.alt}</p><button type="button" aria-label="Cerrar imagen" onClick={()=>ref.current?.close()}><X size={22}/></button></div>
      <img src={item.src} alt={item.alt}/>
    </div>}
  </dialog>;
}

export function EditorialCaseStudy({ project }: { project: Project }) {
  const story = stories[project.id];
  const reduced = useReducedMotion();
  const [image,setImage] = useState<Media|null>(null);
  const theme = { "--ec-accent":story.theme.accent, "--ec-dark":story.theme.dark, "--ec-pale":story.theme.pale, "--ec-ink":story.theme.ink || "#19201f" } as CSSProperties;
  return <div className="min-h-screen bg-[#faf9f6] text-neutral-900" style={theme}>
    <nav className="fixed top-0 w-full z-50 bg-gradient-to-b from-[#faf9f6] via-[#faf9f6]/90 to-[#faf9f6]/0 md:bg-none md:bg-[#faf9f6]/85 md:backdrop-blur-xl md:border-b md:border-neutral-900/5">
      <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center">
        <Link to="/#projects" className="group inline-flex items-center gap-3 rounded-full border border-neutral-900/10 bg-white/90 md:bg-white/70 px-4 py-2.5 text-sm font-medium text-neutral-800 transition-colors hover:border-rose-400 hover:text-rose-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-400"><ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1"/>Volver a proyectos</Link>
      </div>
    </nav>
    <main className="pt-16 md:pt-20">
      <article className={"ec ec-" + project.id} aria-label={project.title}>
        <motion.header className="ec-hero" initial={reduced ? false : {opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.5}}>
          <div className="ec-meta"><span>{story.discipline}</span><span>{project.year}</span></div>
          <h1>{story.title[0]}<span>{story.title[1]}</span></h1>
          <div className="ec-hero-image"><img src={story.hero ?? project.img} alt={story.heroAlt} fetchPriority="high" decoding="async"/></div>
          <p className="ec-credit">{story.credit}</p>
        </motion.header>
        <Reveal id="contexto">
          <Heading number={1} label="Contexto" title={story.contextTitle} copy={story.context}/>
          <p className="ec-approach">{story.approach}</p>
          <dl className="ec-details">
            <div><dt>Mi rol</dt><dd>{story.role}</dd></div>
            <div><dt>Alcance</dt><dd>{project.pieces}</dd></div>
            <div><dt>Herramientas</dt><dd>{project.tools.join(" · ")}</dd></div>
          </dl>
        </Reveal>
        {story.sections.map((section,index)=><Reveal key={section.label} id={"seccion-"+(index+2)}
          className={section.tone ? "ec-panel ec-" + section.tone : ""}>
          <Heading number={index+2} label={section.label} title={section.title} copy={section.copy}/>
          {section.steps && <ol className="ec-steps">{section.steps.map((step,i)=><li key={step}><span>{String(i+1).padStart(2,"0")}</span><p>{step}</p></li>)}</ol>}
          {section.swatches && <div className="ec-swatches" aria-label="Paleta cromática del proyecto">{section.swatches.map(color=><div key={color}><span style={{backgroundColor:color}}/><small>{color}</small></div>)}</div>}
          {section.media?.length ? <div className={"ec-gallery ec-"+(section.layout || (section.media.length===2?"pair":"stack"))}>{section.media.map(item=><MediaFigure key={item.src} item={item} onOpen={setImage}/>)}</div> : null}
          {section.link && <a className="ec-inline-link" href={section.link.href} target="_blank" rel="noopener noreferrer">{section.link.text} <ArrowUpRight size={18} aria-hidden="true"/></a>}
        </Reveal>)}
        <Reveal id="cierre" className="ec-close">
          <Heading number={story.sections.length+2} label="Síntesis" title={story.takeaway}/>
          <p>{story.closing}</p>
          <div className="ec-close-bottom">
            {story.link ? <a href={story.link.href} target="_blank" rel="noopener noreferrer">{story.link.text} <ArrowUpRight size={19}/></a> :
            <Link to="/#projects">Ver otros proyectos <ArrowUpRight size={19}/></Link>}
            <span>{story.credit}</span>
          </div>
        </Reveal>
        <ImageDialog item={image} onClose={()=>setImage(null)}/>
      </article>
    </main>
    <Footer/>
  </div>;
}
