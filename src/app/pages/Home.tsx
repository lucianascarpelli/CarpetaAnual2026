import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Menu, X, Mail } from "lucide-react";
import { projects } from "../data/projects";
import { Process } from "../components/Process";
import "./immersive-home.css";

const links = [
  ["projects", "Proyectos"],
  ["about", "Sobre mí"],
  ["process", "Proceso"],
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
    <a className="ih-name" href="#hero" onClick={()=>setOpen(false)}><span className="ih-nav-dot"/>Luciana Scarpelli</a>
    <div className="ih-nav-links">{links.map(([id,label])=><a key={id} href={"#"+id} aria-current={active===id?"location":undefined}>{label}</a>)}</div>
    <button ref={buttonRef} className="ih-menu-toggle" type="button" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-controls="ih-mobile-menu" aria-label={open?"Cerrar menú":"Abrir menú"}>{open?<X size={22}/>:<Menu size={22}/>}</button>
    {open&&<motion.div id="ih-mobile-menu" className="ih-mobile-menu" initial={reduced?false:{opacity:0,y:-8}} animate={{opacity:1,y:0}}>
      {links.map(([id,label])=><a key={id} href={"#"+id} onClick={()=>setOpen(false)} aria-current={active===id?"location":undefined}>{label}<ArrowUpRight size={18}/></a>)}
    </motion.div>}
    <motion.div aria-hidden="true" className="ih-progress" style={{scaleX:scrollYProgress}}/>
  </nav>;
}

function Intro() {
  const reduced = useReducedMotion();
  const {scrollY} = useScroll();
  const artY=useTransform(scrollY,[0,800],[0,-40]);
  return <> <div id="hero" aria-hidden="true"/> <section className="ih-hero" aria-labelledby="ih-title">
    <div aria-hidden="true" className="ih-atmosphere"><span/><span/><span/><span/></div>
    <div className="ih-hero-grid">
      <motion.div className="ih-intro" initial={reduced?false:{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.65,ease:[.22,1,.36,1]}}>
        <p className="ih-kicker"><span className="ih-chip-dot"/>Lic. en Diseño Multimedia</p>
        <h1 id="ih-title">Hola, soy<br/><span>Luciana<span className="ih-period">.</span></span></h1>
        <p className="ih-intro-copy">Exploro las posibilidades que surgen del cruce entre diseño, creatividad y tecnología.</p>
        <div className="ih-actions"><a className="ih-primary" href="#projects">Ver proyectos <ArrowDown size={17}/></a><a className="ih-secondary" href="#about">Sobre mí <ArrowUpRight size={17}/></a></div>
      </motion.div>
      <motion.div className="ih-hero-art" aria-hidden="true" style={{y:reduced?0:artY}}>
        <div className="ih-orbit ih-orbit-one"/><div className="ih-orbit ih-orbit-two"/><div className="ih-orbit ih-orbit-three"/>
        <div className="ih-art-blob"/><div className="ih-art-square"/><div className="ih-art-ring"/>
        <span className="ih-cross ih-cross-a">+</span><span className="ih-cross ih-cross-b">+</span>
        <span className="ih-art-caption">Diseño · Motion · UX/UI · Web</span>
      </motion.div>
    </div>
    <div className="ih-hero-foot"><span>Portfolio / Luciana Scarpelli</span><a href="#projects">Deslizá para explorar <ArrowDown size={15}/></a></div>
  </section></>;
}

function ChapterHeading({num,label,children,copy}: {num:string;label:string;children:React.ReactNode;copy?:string}) {
  const reduced = useReducedMotion();
  return <motion.header className="ih-chapter-heading" initial={reduced?false:{opacity:.55,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.55,ease:[.22,1,.36,1]}}>
    <div><p className="ih-kicker ih-chapter-kicker"><span>{num}</span> {label}</p><h2>{children}</h2></div>
    {copy&&<p className="ih-chapter-copy">{copy}</p>}
  </motion.header>;
}

function ProjectStack() {
  return <section id="projects" className="ih-panel ih-work">
    <div className="ih-shell">
      <ChapterHeading num="01" label="Portfolio" copy="Una selección de trabajos académicos y profesionales en diseño visual, experiencias digitales y desarrollo web.">Proyectos <em>seleccionados.</em></ChapterHeading>
      <div className="ih-stack">
        {projects.map((project,index)=>{
          const style={"--wash":(project.palette?.[1]??"#c8b3c3")+"55","--accent":project.palette?.[0]??"#fb7185","--stack-index":index+1} as CSSProperties;
          return <article key={project.id} className={"ih-project-card"+(index%2?" ih-project-alt":"")} style={style}>
            <Link to={"/proyecto/"+project.id} className="ih-project-link" aria-label={"Ver el proyecto "+project.title}>
              <div className="ih-project-media">
                <img src={project.imgcover} alt={project.title} className={"ih-project-image "+(index%2?"ih-wide":"ih-tall")} loading={index===0?"eager":"lazy"} decoding="async"/>
              </div>
              <div className="ih-project-info">
                <div className="ih-card-meta"><span>{String(index+1).padStart(2,"0")} / {String(projects.length).padStart(2,"0")}</span><span>{project.year}</span></div>
                <div><p className="ih-project-category">{project.category.replace(/\s*\|\s*/g," · ")}</p><h3>{project.title}</h3><p className="ih-project-need">{project.need}</p></div>
                <div className="ih-project-cta"><span>Ver proyecto</span><span className="ih-arrow-circle"><ArrowUpRight size={23}/></span></div>
              </div>
            </Link>
          </article>
        })}
      </div>
      <p className="ih-end-note"><span>06 / 06</span> <span>Diseño, tecnología y comunicación visual.</span></p>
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
      <ChapterHeading num="04" label="Contacto">¿Tenés un proyecto<br/><em>en mente?</em></ChapterHeading>
      <div className="ih-contact-row">
        <a href="mailto:lucianascarpelli2004@gmail.com" className="ih-email">lucianascarpelli2004@gmail.com <ArrowUpRight size={23}/></a>
        <div className="ih-contact-links"><span>Conectar</span><a href="mailto:lucianascarpelli2004@gmail.com" aria-label="Enviar correo"><Mail size={20}/></a><a href="https://uy.linkedin.com/in/luciana-scarpelli-29a989277" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">In</a></div>
      </div>
      <div className="ih-contact-foot"><p>© {new Date().getFullYear()} Luciana Scarpelli. Todos los derechos reservados.</p><a href="#hero">Volver arriba ↑</a></div>
    </div>
  </footer>;
}

export function Home() {
  return <div className="ih">
    <Navigation/>
    <main className="ih-main">
      <Intro/>
      <ProjectStack/>
      <AboutChapter/>
      <div className="ih-panel ih-process">
        <div className="ih-process-label"><p className="ih-kicker ih-chapter-kicker"><span>03</span> Proceso</p></div>
        <Process/>
      </div>
      <Contact/>
    </main>
  </div>;
}
