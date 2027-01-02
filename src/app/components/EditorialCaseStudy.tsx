import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { Project } from "../data/projects";
import { Footer } from "./Footer";
import "./editorial-case.css";

type PaletteLabel = { hex: string; x: number; y: number; light?: boolean };
type Media = { src: string; alt: string; caption?: string; square?: boolean; poster?: string; paletteLabels?: PaletteLabel[]; loopPreview?: boolean; interactiveArt?: boolean; warmMedia?: boolean };
type SectionData = {
  label: string;
  title: string;
  copy: string;
  media?: Media[];
  featureArt?: Media;
  steps?: string[];
  phases?: {title:string; copy:string}[];
  swatches?: string[];
  layout?: "pair" | "feature" | "stack" | "split" | "portrait" | "campaign" | "web-showcase" | "social-trio" | "compact-duo" | "compact-side" | "system-trio";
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
        label: "Presentación del proyecto",
        title: "Una mirada integral al proyecto.",
        copy: "El video de presentación reúne el sitio web, el registro audiovisual en escuelas rurales, los recursos educativos animados y los contenidos para redes, como síntesis del trabajo presentado en Re|creación 26.",
        media: [{ ...media(fusl+"editorial/presentacion-web.mp4", "Video resumen del proyecto Uruguay Sin Límites", "Video de presentación / Re|creación 26"), poster: fusl+"editorial/presentacion-poster.webp", warmMedia: true }],
      },
      {
        label: "Diseño y desarrollo web",
        title: "Un punto de encuentro digital.",
        copy: "Diseñé y desarrollé el sitio en WordPress, con recursos interactivos como una línea de tiempo, un mapa de voluntarios y elementos animados. La navegación organiza la misión, los programas y las maneras de involucrarse, con contenidos en español e inglés.",
        tone: "pale",
        media: [media(fusl+"sitio web fusl.mp4", "Recorrido por el sitio web de la fundación", "Recorrido de la interfaz / diseño y desarrollo"), media(fusl+"IMAGEN_1.jpg", "Mockups móviles del sitio: inicio, testimonios y opciones para colaborar", "Diseño responsive / inicio, testimonios y colaboración")],
        layout: "web-showcase",
        link: { href: "https://uruguaysinlimites.org/", text: "Visitar el sitio publicado" },
      },
      {
        label: "Animación y contenido educativo",
        title: "Una identidad que también enseña.",
        copy: "Diseñé y animé a Emma y Max, dos personajes creados a partir de las formas y colores de la identidad. En la serie Around Us acompañan a los niños con diálogos, juegos y pausas para practicar inglés en el aula.",
        featureArt: { ...media(fusl+"editorial/emma-max-trazo-web.webp", "Emma y Max: animación de la construcción de sus cuerpos y rasgos"), poster: fusl+"editorial/emma-max-transparent-poster.webp", interactiveArt: true },
        media: [
          { ...media(fusl+"editorial/colors-loop.mp4", "Fragmento animado del video educativo Colors Around Us", "Colors Around Us"), poster: fusl+"editorial/colors-poster.webp", loopPreview: true },
          { ...media(fusl+"editorial/weather-loop.mp4", "Fragmento animado del video educativo Weather Around Us", "Weather Around Us"), poster: fusl+"editorial/weather-poster.webp", loopPreview: true },
        ],
        layout: "pair",
      },
      {
        label: "Contenido para redes sociales",
        title: "Distintos formatos, una misma voz.",
        copy: "A partir del sol como símbolo de Uruguay y del encuentro entre culturas, llevamos el lenguaje visual a contenidos para redes: publicaciones y plantillas reutilizables, historias y reels que combinan registro real, animación y datos culturales.",
        tone: "pale",
        layout: "social-trio",
        swatches: ["#041B54", "#85BCF9", "#FF6647", "#F9C006", "#FFF6F3", "#191919"],
        media: [
          { ...media(fusl+"editorial/emma-reel-video.mp4", "Reel con Emma animada sobre registro real en una escuela", "Personajes en situaciones reales"), poster: fusl+"editorial/emma-reel-video.webp" },
          { ...media(fusl+"editorial/fun-facts-video.mp4", "Reel Fun Facts Around the World sobre Canadá", "Fun Facts Around the World"), poster: fusl+"editorial/fun-facts-video.webp" },
          media(fusl+"IMAGEN_3.jpg", "Mockup de plantillas de Instagram de Uruguay Sin Límites", "Plantillas reutilizables para redes"),
        ],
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
    theme: { accent: "#951349", dark: "#951349", pale: "#E7DFD4", ink: "#2B1C10" },
    discipline: "UX/UI · Research · Sistema visual",
    title: ["¿Quién para?", "De la investigación al prototipo."],
    contextTitle: "Encontrar compañía también es parte del plan.",
    context: "Descubrir eventos es solo una parte del problema: a veces lo difícil es encontrar a alguien con quien ir. La propuesta explora una forma de conectar personas a partir de sus intereses y del entretenimiento local.",
    approach: "Desarrollé el proceso UX/UI de punta a punta: investigué la necesidad, definí la propuesta y los recorridos, diseñé el sistema visual, construí el prototipo interactivo en Figma y lo evalué con Maze para iterar sus decisiones de diseño.",
    role: "Investigación · UX/UI · Identidad visual · Prototipado",
    hero: qp+"editorial/hero-refined.webp",
    heroAlt: "Mockups de las pantallas refinadas de ¿Quién Para?",
    credit: "Luciana Scarpelli · Proyecto académico · 2024",
    sections: [
      {
        label: "Proceso UX/UI",
        title: "De la necesidad a una experiencia que se puede probar.",
        copy: "Más que resolver pantallas aisladas, el desafío fue construir y revisar un recorrido completo. La propuesta pasó por investigación, definición de flujos, diseño de interfaz y prototipado, con pruebas e iteraciones como parte del proceso.",
        tone: "pale",
        phases: [
          {title:"Investigar",copy:"Explorar la necesidad de encontrar compañía para asistir a eventos."},
          {title:"Definir",copy:"Organizar las acciones y recorridos principales de la aplicación."},
          {title:"Prototipar",copy:"Diseñar la interfaz y conectar las pantallas en Figma."},
          {title:"Probar e iterar",copy:"Validar los recorridos en Maze y revisar las decisiones de diseño."}
        ],
      },
      {
        label: "Sistema de diseño",
        title: "Un lenguaje visual para toda la app.",
        copy: "La identidad combina cinco colores base, escalas tonales y tipografía Poppins. Definí componentes reutilizables con variantes y estados para botones, inputs, tarjetas, navegación y perfiles.",
        layout: "pair",
        swatches: ["#951349", "#EABF7B", "#E7DFD4", "#2B1C10", "#DB9191"],
        media: [
          media(qp+"editorial/components-controls.webp", "Botones, campos, categorías y navegación del sistema visual refinado"),
          media(qp+"editorial/components-patterns.webp", "Tarjeta de evento, preferencias, perfil de acompañante y mensajes"),
        ],
      },
      {
        label: "Experiencia digital",
        title: "El evento como punto de partida.",
        copy: "La propuesta permite explorar eventos por interés, indicar si se busca pareja, amistades o ambos, y conectar con perfiles a partir de los planes. La identidad acompaña la experiencia desde el ingreso hasta el detalle de cada evento.",
        steps:["Elegir qué buscar", "Descubrir eventos", "Consultar el detalle", "Conectar con personas"],
        tone: "pale",
        media: [media(qp+"editorial/screens-explore.webp", "Preferencias de compañía y exploración de eventos en las pantallas refinadas", "Preferencias y exploración"), media(qp+"editorial/screens-connect.webp", "Detalle de un evento y perfil de acompañante", "Del evento a la conexión")],
        layout: "compact-duo",
      },
      {
        label: "Prototipado, testing e iteración",
        title: "Probar el recorrido, no solo las pantallas.",
        copy: "El prototipo original de alta fidelidad conectó las preferencias, los filtros, el detalle de eventos y la búsqueda de compañía. Las pruebas en Maze permitieron revisar los recorridos e iterar sus decisiones. Para esta presentación, retomé la interfaz con una revisión visual de espaciado, alineación y jerarquía, conservando la identidad y el concepto del proyecto.",
        layout: "compact-side",
        media: [{ ...media(qp+"editorial/quien-para-recorrido.mp4", "Demostración visual del prototipo de ¿Quién Para? desde preferencias hasta eventos y chat", "Recorrido visual de la versión refinada en Figma"), poster: qp+"editorial/demo-poster.webp" }],
      },
    ],
    takeaway: "Diseño digital para conexiones reales.",
    closing: "Este proyecto me permitió recorrer el proceso completo de diseño de producto, desde una necesidad de las personas hasta un prototipo interactivo iterado y evaluado. El resultado es una propuesta académica, no una aplicación lanzada.",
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
        swatches:["#4C8C5A","#F2B233","#2F4CAB","#C0392B","#F5EFE2"],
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
    contextTitle: "Diseño multimedia para una marca de gran escala.",
    context: "Experiencia profesional como diseñadora multimedia para Tigo Uruguay en Publicis. El trabajo incluyó el desembarco de la marca en el país y sus campañas de lanzamiento durante su primer año.",
    approach: "El alcance abarcó el desarrollo de contenidos orgánicos y de pauta para redes sociales, banners y piezas publicitarias digitales, animaciones, pantallas digitales, gráfica de vía pública y materiales de comunicación para puntos de venta. La variedad de canales y formatos requirió sostener la coherencia visual de una marca de alcance internacional.",
    role: "Diseñadora multimedia",
    heroAlt: "Selección visual de trabajos de Tigo Uruguay",
    credit: "Luciana Scarpelli · Publicis · Tigo Uruguay · 2026",
    sections: [
      {
        label: "Contenido digital",
        title: "Diseño para medios digitales.",
        copy: "Desarrollo de contenido orgánico y piezas para campañas de pauta digital, en formatos gráficos, animados y audiovisuales adaptados a las necesidades de comunicación de cada canal.",
        media: [media(tigo+"reels.mp4", "Selección de reels para Tigo Uruguay", "Selección de reels")],
      },
      {
        label: "Motion graphics",
        title: "Una identidad en movimiento.",
        copy: "Diseño y animación de contenidos para medios digitales, combinando ritmo, composición y jerarquía visual sin perder la consistencia del sistema de marca.",
        tone: "pale",
        media: [media(tigo+"verano.mp4", "Pieza animada de Tigo Uruguay para comunicación digital", undefined, true), media(tigo+"ecocanje.mp4", "Pieza animada de Tigo Uruguay para redes sociales", undefined, true)],
        layout: "pair",
      },
      {
        label: "Vía pública y puntos de venta",
        title: "Del entorno digital al espacio físico.",
        copy: "Diseño y adaptación de piezas para vía pública, pantallas digitales y materiales de comunicación en tiendas, considerando la escala, la legibilidad y el contexto de cada soporte.",
        media: [media(tigo+"via-publica.webp", "Aplicaciones gráficas de Tigo Uruguay en vía pública", "Gráfica de vía pública")],
      },
      {
        label: "Campañas destacadas / 01",
        title: "Lanzamiento de Tigo en Uruguay.",
        copy: "Abril de 2026. Una selección de la comunicación que acompañó el desembarco de la marca en el país, con presencia en medios digitales, tiendas y vía pública. Registro de la campaña publicado en el perfil oficial de Tigo Uruguay.",
        tone: "pale",
        layout: "campaign",
        media: [{ ...media(tigo+"lanzamiento-reel.mp4", "Video de lanzamiento con gráfica de vía pública y tiendas de Tigo Uruguay", "Reel publicado · 25 de abril de 2026"), poster: tigo+"lanzamiento-reel.webp" }],
        link: { href: "https://www.instagram.com/tigo_uruguay/reel/DXj4pp9joXp/", text: "Ver reel publicado en Instagram" },
      },
    ],
    takeaway: "Coherencia visual en cada punto de contacto.",
    closing: "Una experiencia de diseño multimedia a gran escala, que combinó el trabajo creativo y la producción gráfica y audiovisual con la necesidad de resolver múltiples formatos y mantener una identidad reconocible en todos los canales.",
  },
  "decia-hnos": {
    theme: { accent: "#315e55", dark: "#204b43", pale: "#e6efea" },
    discipline: "Desarrollo web · Front-end · Responsive",
    title: ["Decia Hnos.", "Una nueva forma de explorar propiedades."],
    contextTitle: "Presentar propiedades con claridad.",
    context: "El sitio de una inmobiliaria tiene que ayudar a orientarse entre propiedades y presentar la información de forma clara. El desafío fue implementar una experiencia web que funcione en distintos dispositivos y respete el lenguaje visual de la marca.",
    approach: "Desarrollé el front-end del sitio con HTML, CSS y JavaScript, implementando sus interfaces, navegación, listado de propiedades y adaptación a distintos tamaños de pantalla.",
    role: "Desarrollo front-end",
    heroAlt: "Presentación del diseño web para Decia Hnos",
    credit: "Luciana Scarpelli · Decia Hnos Inmobiliaria · 2026",
    sections: [
      {
        label: "Listado y fichas de propiedades",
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
        label: "Implementación responsive",
        title: "Una interfaz diseñada para funcionar.",
        copy: "Implementé el front-end y su adaptación responsive en HTML, CSS y JavaScript, trasladando los componentes visuales al navegador y cuidando que la experiencia sea consistente en desktop y mobile.",
        tone: "pale",
        media: [media(decia+"decia4.webp", "Listados y detalle de propiedades en mobile", "Listado y ficha / mobile"), media(decia+"decia6.webp", "Vista móvil de datos y mapa de una propiedad", "Detalle y ubicación")],
        layout: "pair",
        link: { href: "https://decia.uy/", text: "Visitar el sitio web" },
      },
    ],
    takeaway: "Del diseño al navegador.",
    closing: "Un proyecto de desarrollo front-end que lleva una interfaz visual a un sitio funcional, con una navegación clara, una estructura adaptable y componentes que respetan el diseño original.",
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

function LoopVideo({ item }: { item: Media }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const video = ref.current;
    if (!video || reducedMotion || !("IntersectionObserver" in window)) return;
    video.muted = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        video.play().catch(() => {});
      } else if (!video.paused) {
        video.pause();
      }
    }, { threshold: 0.35 });
    observer.observe(video);
    return () => { observer.disconnect(); video.pause(); };
  }, [reducedMotion]);
  return <video ref={ref} src={item.src} playsInline muted loop preload="metadata" poster={item.poster}
    disablePictureInPicture disableRemotePlayback aria-label={item.alt} className="ec-loop-preview" />;
}

function InteractiveArt({ item }: { item: Media }) {
  const poster = item.poster ?? item.src;
  const [src, setSrc] = useState(poster);
  const reduced = useReducedMotion();
  const blobPromise = useRef<Promise<Blob> | null>(null);
  const objectUrl = useRef<string | null>(null);
  const request = useRef(0);
  const hovering = useRef(false);
  const resetTimer = useRef<number | undefined>(undefined);
  const artRef = useRef<HTMLDivElement>(null);
  const fetchArt = () => {
    if (!blobPromise.current) {
      blobPromise.current = fetch(item.src).then(response => {
        if (!response.ok) throw new Error("No se pudo cargar la animación");
        return response.blob();
      }).catch(error => { blobPromise.current = null; throw error; });
    }
    return blobPromise.current;
  };
  const reset = () => {
    request.current += 1;
    window.clearTimeout(resetTimer.current);
    setSrc(poster);
    if (objectUrl.current) { URL.revokeObjectURL(objectUrl.current); objectUrl.current = null; }
  };
  const replay = async (once = false) => {
    if (reduced) return;
    const id = ++request.current;
    window.clearTimeout(resetTimer.current);
    try {
      const blob = await fetchArt();
      if (id !== request.current) return;
      const url = URL.createObjectURL(blob);
      if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
      objectUrl.current = url;
      setSrc(url);
      if (once) resetTimer.current = window.setTimeout(reset, 3600);
    } catch {
      if (id === request.current) {
        setSrc(item.src + "?replay=" + id);
        if (once) resetTimer.current = window.setTimeout(reset, 3600);
      }
    }
  };
  useEffect(() => {
    const target = artRef.current;
    if (!target || reduced || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { void fetchArt().catch(() => {}); observer.disconnect(); }
    }, { rootMargin: "450px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, [item.src, reduced]);
  useEffect(() => () => {
    request.current += 1;
    window.clearTimeout(resetTimer.current);
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
  }, []);
  return <div ref={artRef} className="ec-interactive-art">
    <button type="button" className="ec-art-trigger" aria-label="Ver cómo se construyen Emma y Max"
      onPointerEnter={event => { if (event.pointerType === "mouse" && !reduced && !hovering.current) { hovering.current = true; void replay(); } }}
      onPointerLeave={event => { if (event.pointerType === "mouse") { hovering.current = false; reset(); } }}
      onFocus={() => { void fetchArt().catch(() => {}); }}
      onClick={() => { if (!hovering.current) void replay(true); }}>
      <img src={src} alt={item.alt} width={1440} height={735} decoding="async" loading="lazy"/>
    </button>
    <p className="ec-art-hint"><span className="ec-art-hover">Pasá el cursor para ver cómo cobran vida</span><span className="ec-art-touch">Tocá los personajes para ver cómo cobran vida</span></p>
  </div>;
}

function MediaFigure({ item }: { item: Media }) {
  const video = /\.(mp4|mov|webm)$/i.test(item.src);
  return <figure className={"ec-media" + (item.square ? " ec-square" : "")}>
    {item.interactiveArt ? <InteractiveArt item={item}/> : video ? (item.loopPreview ? <LoopVideo item={item}/> : <video src={item.src + (item.poster ? "" : "#t=0.001")} controls playsInline preload={item.warmMedia || !item.poster ? "metadata" : "none"} poster={item.poster} aria-label={item.alt} />) :
      item.paletteLabels ? <div className="ec-palette-art">
        <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
        {item.paletteLabels.map(label=><span key={label.hex} className={"ec-palette-label"+(label.light?" ec-palette-light":"")} style={{left:label.x+"%",top:label.y+"%"}}>{label.hex}</span>)}
      </div> : <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />}
    {item.caption && <figcaption>{item.caption}</figcaption>}
  </figure>;
}

export function EditorialCaseStudy({ project }: { project: Project }) {
  const story = stories[project.id];
  const reduced = useReducedMotion();
  const theme = { "--ec-accent":story.theme.accent, "--ec-dark":story.theme.dark, "--ec-pale":story.theme.pale, "--ec-ink":story.theme.ink || "#19201f" } as CSSProperties;
  return <div className={"min-h-screen bg-[#faf9f6] text-neutral-900 ec-page-" + project.id} style={theme}>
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
          className={(section.tone ? "ec-panel ec-" + section.tone : "") + (section.layout==="campaign" ? " ec-campaign-panel" : section.layout==="compact-side" ? " ec-compact-side-panel" : "")}>
          {section.featureArt ? <div className="ec-education-intro">
            <Heading number={index+2} label={section.label} title={section.title} copy={section.copy}/>
            <MediaFigure item={section.featureArt}/>
          </div> : <Heading number={index+2} label={section.label} title={section.title} copy={section.copy}/>}
          {section.phases && <ol className="ec-phases">{section.phases.map((phase,i)=><li key={phase.title}><span>{String(i+1).padStart(2,"0")}</span><h3>{phase.title}</h3><p>{phase.copy}</p></li>)}</ol>}
          {section.steps && <ol className="ec-steps">{section.steps.map((step,i)=><li key={step}><span>{String(i+1).padStart(2,"0")}</span><p>{step}</p></li>)}</ol>}
          {section.swatches && <div className="ec-swatches" aria-label="Paleta cromática del proyecto">{section.swatches.map(color=><div key={color}><span style={{backgroundColor:color}}/><small>{color}</small></div>)}</div>}
          {section.media?.length ? <div className={"ec-gallery ec-"+(section.layout || (section.media.length===2?"pair":"stack"))}>{section.media.map(item=><MediaFigure key={item.src} item={item}/>)}</div> : null}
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
      </article>
    </main>
    <Footer/>
  </div>;
}
