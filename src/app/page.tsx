import Link from "next/link";
const shortcuts = [
  ["📖","Nuestro Programa","Conoce la propuesta de catequesis.","#programa"],
  ["🛍️","Tienda","Adquiere el pack y otros materiales.","#tienda"],
  ["🗓️","Calendario","Fechas importantes del camino.","#calendario"],
  ["🖼️","Galería","Revive nuestras actividades.","#galeria"],
];
export default function Home() {
 return <>
  <header className="wrap topbar">
   <Link className="brand" href="/"><span className="brandmark">✝</span><span>PRIMERA<br/>COMUNIÓN 2027</span></Link>
   <nav className="navlinks"><a href="#inicio">Inicio</a><a href="#programa">Nuestro Programa</a><a href="#tienda">Tienda</a><a href="#calendario">Calendario</a><a href="#galeria">Galería</a><a href="#contacto">Contacto</a></nav>
   <Link className="btn" href="/login">Mi cuenta</Link>
  </header>
  <main>
   <section className="hero" id="inicio"><div className="wrap hero-inner"><div><span className="eyebrow">✦ Catequesis · 2027 ✦</span><h1>PRIMERA <span>COMUNIÓN</span> 2027</h1><p>Un encuentro con Jesús que quedará en el corazón.</p><div className="actions"><a className="btn light" href="#programa">Conoce el programa</a><a className="btn" href="#tienda">Ver materiales →</a></div></div><div className="hero-art" aria-label="Ilustración de Jesús">✝️</div></div></section>
   <section className="wrap cards">{shortcuts.map(([icon,title,desc,href])=><a className="quick" href={href} key={title}><div className="ico">{icon}</div><h3>{title}</h3><p>{desc}</p></a>)}</section>
   <section className="wrap section" id="programa"><span className="eyebrow">Caminamos juntos</span><h2>Un año para conocer y amar a Jesús</h2><p className="muted">La catequesis de Primera Comunión 2027 acompaña a los niños y sus familias en la preparación para recibir a Jesús en la Eucaristía.</p><p>✦ Encuentros de formación y oración · ✦ Biblia y sacramentos · ✦ Actividades para vivir la fe en familia.</p></section>
   <section className="wrap section" id="tienda"><div className="shop"><span className="eyebrow">Colección oficial · 2027</span><h2>Pack de Primera Comunión</h2><p>Libro, mochilita, cartuchera, polo y accesorios de nuestra colección.</p><Link className="btn" href="/login">Consultar materiales</Link></div></section>
   <section className="wrap section" id="calendario"><span className="eyebrow">Organiza tu camino</span><h2>Calendario de catequesis</h2><p className="muted">Las fechas y actividades se publicarán en el portal de familias.</p></section>
   <section className="wrap section" id="galeria"><span className="eyebrow">Nuestros recuerdos</span><h2>Galería de actividades</h2><p className="muted">Las fotografías autorizadas estarán disponibles para las familias.</p></section>
   <section className="wrap section" id="contacto"><div className="shop"><h2>¿Tienes alguna consulta?</h2><p>Ingresa al portal o comunícate con el equipo de catequesis.</p><Link className="btn" href="/login">Acceder al portal familiar</Link></div></section>
  </main><footer className="footer">✦ Primera Comunión 2027 ✦<br/>Un encuentro con Jesús que quedará en el corazón.</footer>
 </>;
}
