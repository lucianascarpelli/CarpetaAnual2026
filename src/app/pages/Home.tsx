import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, X, Mail } from "lucide-react";
import { projects } from "../data/projects";
import { Hero } from "../components/Hero";
import "./immersive-home.css";

const links = [
  ["projects", "Proyectos"],
  ["about", "Sobre mí"],
  ["contacto", "Contacto"],
] as const;

function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    let queued = false;
    const update = () => {
      const y = window.innerHeight * .32;
      let current = "hero";
      for (const [id] of links) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= y) current = id;
      }
      setActive(current);
      queued = false;
    };
    const onScroll = () => { if(!queued) { queued = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, {passive:true});
    window.addEventListener("resize", onScroll);
    return () => {window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll);};
  },[]);
  useEffect(()=>{
    if(!open) return;
    const onKey = (e: KeyboardEvent) => { if(e.key==="Escape") {setOpen(false);buttonRef.current?.focus();}};
    window.addEventListener("keydown",onKey);
    return ()=>window.removeEventListener("keydown",onKey);
  },[open]);

  return <nav className="ih-nav" aria-label="Navegación principal">
    <a className="ih-name" href="#inicio" onClick={()=>setOpen(false)}><span className="ih-nav-dot"/>Luciana Scarpelli</a>
    <div className="ih-nav-links">{links.map(([id,label])=><a key={id} href={"#"+id} aria-current={active===id?"location":undefined}>{label}</a>)}</div>
    <button ref={buttonRef} className="ih-menu-toggle" type="button" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-controls="ih-mobile-menu" aria-label={open?"Cerrar menú":"Abrir menú"}>{open?<X size={22}/>:<Menu size={22}/>}</button>
    {open&&<motion.div id="ih-mobile-menu" className="ih-mobile-menu" initial={reduced?false:{opacity:0,y:-8}} animate={{opacity:1,y:0}}>
      {links.map(([id,label])=><a key={id} href={"#"+id} onClick={()=>setOpen(false)} aria-current={active===id?"location":undefined}>{label}<ArrowUpRight size={18}/></a>)}
    </motion.div>}
    <motion.div aria-hidden="true" className="ih-progress" style={{scaleX:scrollYProgress}}/>
  </nav>;
}

function Intro() {
  return <><div id="inicio" aria-hidden="true"/><div className="ih-hero-stage"><Hero/></div></>;
}

function ChapterHeading({num,label,children,copy}: {num:string;label:string;children:React.ReactNode;copy?:string}) {
  const reduced = useReducedMotion();
  return <motion.header className="ih-chapter-heading" initial={reduced?false:{opacity:.55,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.55,ease:[.22,1,.36,1]}}>
    <div><p className="ih-kicker ih-chapter-kicker"><span>{num}</span> {label}</p><h2>{children}</h2></div>
    {copy&&<p className="ih-chapter-copy">{copy}</p>}
  </motion.header>;
}

const disciplines = [
  {id:"all",label:"Todos",shape:"all",projects:[]},
  {id:"ux",label:"UX/UI",shape:"screen",projects:["gub-uy","quien-para","decia-hnos"]},
  {id:"web",label:"Web",shape:"rect",projects:["fundacion-usl","decia-hnos"]},
  {id:"motion",label:"Motion / audiovisual",shape:"circle",projects:["fundacion-usl","camino-de-la-cosecha","tigo-uruguay"]},
  {id:"visual",label:"Diseño visual",shape:"square",projects:["fundacion-usl","quien-para","camino-de-la-cosecha","tigo-uruguay"]},
] as const;

function ProjectGallery() {
  const [discipline,setDiscipline] = useState<(typeof disciplines)[number]["id"]>("all");
  const reduced = useReducedMotion();
  const selection = disciplines.find(d=>d.id===discipline)!;
  const visible = projects.filter(p=>discipline==="all" || (selection.projects as readonly string[]).includes(p.id));
  return <section id="projects" className="ih-panel ih-work">
    <div className="ih-shell">
      <ChapterHeading num="01" label="Portfolio" copy="Una selección de trabajos académicos y profesionales en diseño visual, experiencias digitales y desarrollo web.">Proyectos <em>seleccionados.</em></ChapterHeading>
      <div className="ih-filter-area" id="process">
        <div className="ih-filter-copy">
          <h3>Que cada proyecto encuentre su forma.</h3>
          <p>No parto siempre de las mismas herramientas ni de una única disciplina. Me interesa explorar diferentes maneras de abordar una idea.</p>
        </div>
        <div className="ih-discipline-controls" role="group" aria-label="Explorar proyectos por disciplina">
          <span className="ih-filter-label">Explorar por disciplina</span>
          <div className="ih-filters">
            {disciplines.map(d=><button key={d.id} type="button" onClick={()=>setDiscipline(d.id)} aria-pressed={discipline===d.id} className="ih-filter">
              <span className={"ih-filter-icon ih-shape-"+d.shape} aria-hidden="true">
                {discipline===d.id&&<motion.span layoutId="discipline-form" className="ih-active-form" transition={reduced?{duration:0}:{type:"spring", stiffness:260,damping:26}} />}
              </span>{d.label}
            </button>)}
          </div>
        </div>
      </div>
      <div className={"ih-gallery"+(discipline==="all"?"":" ih-gallery-filtered")} aria-label="Galería de proyectos">
        {visible.map(project=>{
          const index=projects.findIndex(p=>p.id===project.id);
          return <motion.article key={project.id} className="ih-tile" layout={!reduced} transition={{duration:reduced?0:.32}} initial={reduced?false:{opacity:.65,y:12}} animate={{opacity:1,y:0}}>
            <Link to={"/proyecto/"+project.id} className="ih-tile-link" aria-label={"Ver el proyecto "+project.title}>
              <div className={"ih-tile-visual "+(index%2?"ih-wide":"ih-tall")}>
                <img src={project.imgcover} alt={project.title} loading={index===0?"eager":"lazy"} decoding="async" />
                <span className="ih-tile-hover"><span>{project.category.replace(/\s*\|\s*/g," · ")}</span><span className="ih-tile-arrow"><ArrowUpRight size={23}/></span></span>
              </div>
              <div className="ih-tile-caption"><span>{project.title}</span><span className="ih-tile-year">{project.year}</span></div>
            </Link>
          </motion.article>;
        })}
      </div>
      <p className="ih-end-note" aria-live="polite"><span>{String(visible.length).padStart(2,"0")} / {String(projects.length).padStart(2,"0")}</span><span>{discipline==="all"?"Diseño, tecnología y comunicación visual.":selection.label+" · Proyectos relacionados"}</span></p>
    </div>
  </section>;
}

const experience = [
  {title:"Publicis Ímpetu",date:"2026 — Actualidad",detail:"Diseñadora multimedia · Desarrollo de piezas gráficas y audiovisuales para campañas publicitarias en distintos medios y formatos."},
  {title:"Freelance",date:"2023 — Actualidad",detail:"Diseño visual, diseño y desarrollo web, contenido audiovisual."},
  {title:"Improfit",date:"2025",detail:"Diseñadora multimedia"},
];

function AboutChapter() {
  const reduced=useReducedMotion();
  return <section id="about" className="ih-panel ih-about">
    <div className="ih-shell">
      <div className="ih-about-intro">
        <div>
          <ChapterHeading num="02" label="Sobre mí">Disfruto combinar la <em>exploración visual</em> con la tecnología y el diseño digital.</ChapterHeading>
          <p className="ih-about-copy">Soy licenciada en Diseño Multimedia, con una formación que combina diseño visual, motion graphics, UX/UI y desarrollo front-end. Disfruto explorar distintas disciplinas, aprender nuevas herramientas y descubrir cómo pueden complementarse entre sí.</p>
        </div>
        <motion.figure className="ih-portrait" initial={reduced?false:{opacity:.55,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.18}} transition={{duration:.55}}>
          <img src="/img/yo sola.png" alt="Luciana Scarpelli" loading="lazy"/>
        </motion.figure>
      </div>
      <div className="ih-about-detail">
        <div className="ih-experience">
          <p className="ih-kicker">Experiencia</p>
          {experience.map(item=><div className="ih-experience-row" key={item.title}><div><h3>{item.title}</h3><p>{item.detail}</p></div><span>{item.date}</span></div>)}
        </div>
        <div className="ih-credentials">
          <div><p className="ih-kicker">Formación</p><strong>Licenciatura en Diseño Multimedia</strong><p>Universidad ORT Uruguay · 2022 — 2026</p><strong>Diseño UX/UI Avanzado</strong><p>Coderhouse · En curso</p></div>
          <div><p className="ih-kicker">Idiomas</p><strong>Español — Nativo</strong><strong>Inglés — C2 Proficiency</strong></div>
          <div><p className="ih-kicker">Certificaciones</p><strong>Foundations of User Experience (UX)</strong><p>Google · 2026</p><strong>UX Research &amp; Ideation</strong><p>Google · 2026</p></div>
        </div>
      </div>
    </div>
  </section>;
}

function Contact() {
  return <footer id="contacto" className="ih-panel ih-contact">
    <div className="ih-shell">
      <ChapterHeading num="03" label="Contacto">¿Tenés un proyecto<br/><em>en mente?</em></ChapterHeading>
      <div className="ih-contact-row">
        <a href="mailto:lucianascarpelli2004@gmail.com" className="ih-email">lucianascarpelli2004@gmail.com <ArrowUpRight size={23}/></a>
        <div className="ih-contact-links"><span>Conectar</span><a href="mailto:lucianascarpelli2004@gmail.com" aria-label="Enviar correo"><Mail size={20}/></a><a href="https://uy.linkedin.com/in/luciana-scarpelli-29a989277" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">In</a></div>
      </div>
      <div className="ih-contact-foot"><p>© {new Date().getFullYear()} Luciana Scarpelli. Todos los derechos reservados.</p><a href="#inicio">Volver arriba ↑</a></div>
    </div>
  </footer>;
}

export function Home() {
  return <div className="ih font-sans">
    <Navigation/>
    <main className="ih-main">
      <Intro/>
      <ProjectGallery/>
      <AboutChapter/>
      <Contact/>
    </main>
  </div>;
}
