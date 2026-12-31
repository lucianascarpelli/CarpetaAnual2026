import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Footer } from "./Footer";

const base = "/img/gubuy/";
const proto = "https://www.figma.com/proto/tSHkzSnp4rrqDN4oIToDXJ/gub.uy?node-id=2001-29";
const panels = [
  ["01", 1130, "Renovar tu cédula, con menos vueltas. Rediseño del recorrido de renovación de cédula de identidad."],
  ["02", 510, "El desafío: un trámite público debería ser fácil de usar. Contexto, rol, alcance y herramientas."],
  ["03", 716, "Investigación: tiempo mediano de la primera tarea, 2 minutos 49 segundos. Solo 4 de 8 llegaron al destino; todas volvieron atrás. 4 de 8 probaron otras letras en el listado alfabético. Tree testing sobre un árbol acotado, sin buscador."],
  ["04", 795, "Arquitectura y exploración: búsqueda, renovación, situación, requisitos y acceso a la reserva. Wireframe y diseño de alta fidelidad."],
  ["05", 1210, "Diseño de interfaz: mockup de escritorio y acercamientos del buscador, la reserva, la ficha y las aclaraciones."],
  ["06", 1185, "Algunos cambios clave: la entrada al portal da protagonismo al buscador y acceso directo al listado; la ficha reorganiza la información en pasos; la selección agrupa los casos por lugar de nacimiento y simplifica los títulos."],
  ["07", 690, "Design system y accesibilidad: variables, componentes, estados, microcopy en voseo uruguayo, contraste y navegación por teclado."],
  ["08", 770, "Validación en Maze: 21 de 21 tareas completadas, siete personas, 0% abandono. Los clics se concentraron en la tarjeta de renovación. No se evaluaron el pago ni la reserva efectivos."],
  ["09", 470, "Conclusión: diseñar para que la tecnología no sea una barrera. Una buena experiencia requiere claridad, confianza y respeto por distintos contextos de uso."],
] as const;

function Image({ name, alt, className = "", eager = false }: { name: string; alt: string; className?: string; eager?: boolean }) {
  return <img src={base + name + ".webp"} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className={"block w-full h-auto " + className} />;
}
function Head({ number, label, title, dark = false }: { number: string; label: string; title: string; dark?: boolean }) {
  return <div className="space-y-3"><p className={"font-semibold text-[11px] uppercase tracking-widest " + (dark ? "text-blue-100" : "text-[#24468f]")}>{number} / {label}</p><h2 className={"font-bold text-3xl leading-[1.08] tracking-tight " + (dark ? "text-white" : "text-[#101928]")}>{title}</h2></div>;
}
const paragraph = "text-base leading-relaxed text-[#536581]";
function MobileCase() {
  return <div className="md:hidden text-[#162b48]">
    <section className="bg-[#f8f9fb] px-5 pt-6 pb-8">
      <div className="flex items-center justify-between text-[10px] font-medium border-b border-slate-200 pb-4"><span>PRODUCT DESIGN / UX/UI</span><span>GUB.UY / 2026</span></div>
      <h1 className="mt-6 text-[2.6rem] leading-[1.04] tracking-tight font-bold text-[#101928]">Renovar tu cédula,<br/><span className="text-[#24468f]">con menos vueltas.</span></h1>
      <div className="relative mt-7 rounded-2xl bg-[#24468f] pt-5 pb-6 px-4">
        <Image name="mac-hero" alt="MacBook con captura del prototipo de gub.uy" eager />
        <p className="text-white font-bold text-3xl mt-2">gub.uy</p><p className="text-blue-100 text-sm mt-1">Rediseño del recorrido de renovación de cédula de identidad.</p>
      </div>
      <p className="mt-4 text-xs text-slate-600">Luciana Scarpelli · Proyecto académico · Coderhouse</p>
    </section>
    <section className="bg-white px-5 py-10 space-y-5">
      <Head number="01" label="El desafío" title="Un trámite público debería ser fácil de usar."/>
      <p className={paragraph}>gub.uy reúne miles de trámites. El desafío fue simplificar una situación cotidiana: encontrar la renovación del documento, saber qué llevar y acceder al sistema de reservas sin perderse en el camino.</p>
      <dl className="border-t border-slate-200 pt-5 grid gap-4">
        {[["Mi rol","UX/UI · Research · Prototipado"],["Alcance","Desktop · Renovación de cédula"],["Herramientas","Figma · FigJam · Maze"]].map(([a,b])=><div key={a}><dt className="text-[10px] font-bold text-[#24468f] uppercase">{a}</dt><dd className="mt-1 text-sm">{b}</dd></div>)}
      </dl>
    </section>
    <section className="bg-[#edf3fc] px-5 py-10 space-y-6">
      <Head number="02" label="Investigación" title="El problema empieza antes de la reserva."/>
      <p className={paragraph}>Auditoría heurística, mapa de experiencia y tree testing de la arquitectura original.</p>
      <div className="bg-[#142c54] rounded-2xl p-5 text-white"><strong className="text-5xl leading-none">2 min 49 s</strong><p className="mt-4 text-sm leading-relaxed">Tiempo mediano de la primera tarea. Solo 4 de 8 llegaron al destino; todas volvieron atrás.</p></div>
      <div className="rounded-2xl bg-white p-5 space-y-3"><h3 className="font-bold text-xl">El listado alfabético no alcanzaba.</h3><p className="text-4xl tracking-wider font-bold text-[#24468f]">C · R · U</p><p className="font-semibold">4 de 8 probaron otras letras.</p><p className={paragraph}>En un catálogo con miles de trámites, había que anticipar el nombre oficial: Documento Nacional de Identidad.</p></div>
      <p className="text-sm leading-relaxed">Tree testing sobre un árbol acotado, sin buscador. Prioricé una entrada directa al trámite y una navegación más clara.</p>
    </section>
    <section className="bg-white px-5 py-10 space-y-6">
      <Head number="03" label="Arquitectura y exploración" title="De la búsqueda a la acción."/>
      <p className={paragraph}>Una ruta principal por el buscador y una alternativa por el listado alfabético. El recorrido termina al acceder a la reserva.</p>
      <ol className="space-y-3 border-l-2 border-blue-200 ml-3 pl-4">
        {["Buscar trámite","Elegir renovación","Seleccionar situación","Consultar requisitos","Acceder a reserva"].map((a,i)=><li key={a} className="flex items-center gap-3 font-medium text-sm"><span className="flex items-center justify-center rounded-full text-white bg-[#24468f] w-6 h-6 text-xs -ml-7">{i+1}</span>{a}</li>)}
      </ol>
      <div className="rounded-2xl bg-[#edf3fc] p-4 space-y-3"><Image name="wire" alt="Wireframe de selección de situación" className="rounded-xl"/><h3 className="font-bold">Wireframe de exploración</h3><p className="text-sm text-[#536581]">Probé distintas formas de agrupar los casos.</p></div>
      <div className="rounded-2xl bg-[#dce7f8] p-4 space-y-3"><Image name="situation" alt="Diseño de alta fidelidad de la selección de situación" className="rounded-xl"/><h3 className="font-bold">La situación de cada persona</h3><p className="text-sm text-[#536581]">Requisitos específicos sin mezclar situaciones.</p></div>
    </section>
    <section className="bg-[#f8f9fb] px-5 py-10 space-y-6">
      <Head number="04" label="Diseño de interfaz" title="Lo importante, en el momento justo."/>
      <p className={paragraph}>Una identidad institucional reconocible, con una navegación más enfocada en cada tarea.</p>
      <Image name="mac-2" alt="MacBook con la página de requisitos y acceso a reserva" className="rounded-2xl" />
      <div className="bg-[#142c54] rounded-2xl p-4 text-white space-y-3"><h3 className="text-sm font-semibold">01 / BUSCAR</h3><Image name="search" alt="Acercamiento al buscador del rediseño"/><p className="text-sm">Una acción principal evidente.</p></div>
      <div className="bg-[#dce7f8] rounded-2xl p-4 space-y-3"><h3 className="text-sm font-semibold">02 / RESERVAR</h3><Image name="reserve" alt="Acercamiento a la tarjeta Reservá tu audiencia"/></div>
      <div className="bg-[#24468f] rounded-2xl p-4 text-white space-y-3"><Image name="ficha" alt="Ficha de renovación del documento" className="rounded-lg"/><h3 className="font-bold text-lg">Entendé cómo seguir.</h3><p className="text-sm">Pasos y requisitos antes de continuar.</p></div>
      <div className="rounded-2xl bg-white p-4 space-y-3"><h3 className="font-bold text-lg">Información que evita malentendidos</h3><Image name="access" alt="Aviso de presencialidad en la página de requisitos"/><p className="text-sm text-[#536581]">Aclaraciones junto a la acción, en lenguaje directo.</p></div>
    </section>
    <section className="bg-[#f8f9fb] px-5 pt-4 pb-10 space-y-6">
      <Head number="05" label="Antes y después" title="Algunos cambios clave."/>
      <p className={paragraph}>Tres ejemplos de cómo el rediseño ayuda a orientarse antes de iniciar la reserva.</p>
      {[["Trámites y servicios","home","El buscador gana protagonismo; el listado alfabético tiene un acceso claro y los recursos secundarios dejan de competir con la búsqueda."],["Ficha de renovación","ficha","Reorganicé la información en pasos y aclaraciones, con un botón visible para consultar los requisitos de cada situación."],["Selección de situación","situation","Agrupé los casos según el lugar de nacimiento y simplifiqué los títulos, manteniendo los términos legales necesarios para identificar cada situación."]].map(([title,key,detail],i)=><div key={key} className="space-y-3"><h3 className="font-bold text-xl">0{i+1} · {title}</h3><div className="grid grid-cols-2 gap-2 items-start"><a href={base+"before-"+key+".webp"} target="_blank" rel="noopener noreferrer" className="block space-y-2"><p className="text-[10px] font-semibold text-[#536581]">ANTES / ORIGINAL</p><Image name={"before-"+key} alt={"Sitio original: "+title+"; tocar para ampliar"} className="rounded-lg border border-slate-200"/></a><a href={base+"after-"+key+".webp"} target="_blank" rel="noopener noreferrer" className="block space-y-2"><p className="text-[10px] font-semibold text-[#24468f]">DESPUÉS / REDISEÑO</p><Image name={"after-"+key} alt={"Rediseño: "+title+"; tocar para ampliar"} className="rounded-lg border border-slate-200"/></a></div><p className="text-sm leading-relaxed">{detail}</p></div>)}
    </section>
    <section className="bg-[#142c54] text-white px-5 py-10 space-y-6">
      <Head number="06" label="Design system y accesibilidad" title="Una interfaz, un lenguaje." dark/>
      <p className="text-blue-100 leading-relaxed">Variables y componentes con estados consistentes, microcopy en voseo uruguayo y una auditoría de contraste, foco visible y activación por teclado.</p>
      <div className="grid grid-cols-9 gap-0.5">{["#b6c1da","#92a3c7","#6d84b4","#4965a2","#24468f","#1e3a77","#182f5f","#122348","#0c1730"].map(c=><div key={c} title={c} style={{background:c}} className="h-12 rounded-sm"/>)}</div>
      <div className="p-4 bg-white text-[#162b48] rounded-xl space-y-3"><h3 className="font-bold">Estados de interacción</h3><Image name="button" alt="Botones en sus estados default, hover, focus y disabled"/></div>
      <div className="p-4 bg-white text-[#162b48] rounded-xl space-y-3"><h3 className="font-bold">Feedback y UX Writing</h3><Image name="alert" alt="Variantes de alertas informativa, advertencia, error y éxito"/></div>
    </section>
    <section className="bg-white px-5 py-10 space-y-6">
      <Head number="07" label="Validación con usuarios" title="El recorrido funcionó."/>
      <p className={paragraph}>Prueba no moderada en Maze, con siete participantes y tres tareas sobre el prototipo de escritorio.</p>
      <div className="bg-[#edf3fc] rounded-2xl p-5"><strong className="text-6xl leading-none text-[#24468f]">21/21</strong><p className="text-xl font-bold mt-3">tareas completadas</p><div className="border-t border-slate-300 pt-3 mt-4 flex justify-between font-semibold"><span>7 personas</span><span>0% abandono</span></div></div>
      <div className="bg-[#edf3fc] rounded-2xl p-4 space-y-3"><Image name="heat" alt="Heatmap de los resultados de búsqueda: clics concentrados en la tarjeta de renovación" className="rounded-lg"/><h3 className="font-bold">Encontraron lo que buscaban.</h3><p className="text-sm text-[#536581]">Las 7 personas llegaron a la ficha correcta. Los clics se concentraron en la tarjeta de renovación.</p></div>
      <p className="text-sm text-[#536581]">Las tres tareas terminaban al llegar a la información o al sistema de reservas. No se evaluaron el pago ni la reserva efectivos.</p>
    </section>
    <section className="bg-[#24468f] text-white px-5 py-10 space-y-5">
      <Head number="08" label="Conclusión" title="Diseñar para que la tecnología no sea una barrera." dark/>
      <p className="text-blue-100 leading-relaxed">Este proyecto me permitió pasar de observar un problema a tomar decisiones fundamentadas y probarlas con personas reales. Comprendí que un servicio público requiere claridad, confianza y respeto por distintos contextos de uso.</p>
      <a href={proto} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Ver prototipo interactivo <ArrowUpRight size={20} aria-hidden="true"/></a>
      <p className="text-xs text-blue-100 border-t border-white/30 pt-4">LUCIANA SCARPELLI / 2026</p>
    </section>
  </div>;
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
    <main className="pt-16 md:pt-20">
      <article aria-label="Case study de gub.uy" className="w-full md:w-[92%] lg:w-[80%] md:max-w-[1200px] mx-auto">
        <div className="hidden md:block">
          <h1 className="sr-only">gub.uy — Renovar tu cédula, con menos vueltas</h1>
          {panels.map(([id,height,alt], i) => <div key={id} className="relative"><img src={base + "case-" + id + ".webp"} alt={alt} width={1440} height={height} loading={i === 0 ? "eager" : "lazy"} decoding="async" className="block w-full h-auto" />
            {id === "09" && <a href={proto} target="_blank" rel="noopener noreferrer" aria-label="Ver prototipo interactivo en Figma" className="absolute left-[5%] bottom-[2%] w-[40%] h-[11%] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" style={{cursor:"pointer"}} />}
          </div>)}
        </div>
        <MobileCase/>
      </article>
    </main>
    <Footer/>
  </div>
}
