
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Home as HomeIcon,
  Image as ImageIcon,
  Mail,
  ShoppingBag,
} from "lucide-react";

const shortcuts = [
  {
    icon: BookOpen,
    title: "Nuestro Programa",
    text: "Conoce la propuesta de catequesis.",
    href: "#programa",
    tone: "yellow",
  },
  {
    icon: ShoppingBag,
    title: "Tienda",
    text: "Adquiere el pack y otros materiales.",
    href: "#tienda",
    tone: "peach",
  },
  {
    icon: CalendarDays,
    title: "Calendario",
    text: "Fechas importantes del camino.",
    href: "#calendario",
    tone: "yellow",
  },
  {
    icon: ImageIcon,
    title: "Galería",
    text: "Revive nuestras actividades.",
    href: "#galeria",
    tone: "peach",
  },
];

export default function HomePage() {
  return (
    <main>
      <header className="topbar">
        <div className="topbar-inner">
          <Link
            className="brand"
            href="/"
            aria-label="Primera Comunión 2027"
          >
            <img
              src="/images/logo-primera-comunion.jpg"
              alt="Primera Comunión 2027"
            />
          </Link>

          <nav className="navlinks" aria-label="Navegación principal">
            <a className="active" href="#inicio">
              <HomeIcon size={20} /> Inicio
            </a>
            <a href="#programa">
              <BookOpen size={21} /> Nuestro Programa
            </a>
            <a href="#tienda">
              <ShoppingBag size={21} /> Tienda
            </a>
            <a href="#calendario">
              <CalendarDays size={21} /> Calendario
            </a>
            <a href="#galeria">
              <ImageIcon size={21} /> Galería
            </a>
            <a href="#contacto">
              <Mail size={21} /> Contacto
            </a>
          </nav>

          <Link className="account-link" href="/login">
            Mi cuenta
          </Link>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="ribbon">Catequesis de</span>
            <h1>
              PRIMERA
              <br />
              COMUNIÓN
            </h1>
            <span className="year">2027</span>
            <p>
              Un encuentro con Jesús
              <br />
              que quedará en el corazón.
            </p>

            <div className="hero-actions">
              <a className="hero-button" href="#programa">
                Conoce el programa <ArrowRight size={18} />
              </a>
              <a className="hero-text-link" href="#tienda">
                Ver materiales
              </a>
            </div>
          </div>

          <div className="hero-jesus">
            <img
              src="/images/jesus-hero.jpg"
              alt="Jesús con el pan y el cáliz"
            />
          </div>

          <div className="hero-cloud cloud-one" />
          <div className="hero-cloud cloud-two" />
        </div>
        <div className="wave" />
      </section>

      <section className="shortcut-grid" aria-label="Accesos rápidos">
        {shortcuts.map(({ icon: Icon, title, text, href, tone }) => (
          <a
            className={`shortcut ${tone}`}
            href={href}
            key={title}
          >
            <Icon className="shortcut-icon" strokeWidth={1.8} />
            <div className="shortcut-copy">
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
            <span className="shortcut-arrow">
              <ArrowRight size={19} />
            </span>
          </a>
        ))}
      </section>

      <section className="program-section" id="programa">
        <div className="section-heading">
          <span className="eyebrow">Caminamos juntos</span>
          <h2>Un año para conocer y amar a Jesús</h2>
          <p>
            La catequesis de Primera Comunión 2027 acompaña
            a los niños y sus familias en la preparación para
            recibir a Jesús en la Eucaristía.
          </p>
        </div>

        <div className="program-points">
          <span>✦ Encuentros de formación y oración</span>
          <span>✦ Aprendizaje de la Biblia y los sacramentos</span>
          <span>✦ Actividades para vivir la fe en familia</span>
        </div>
      </section>

      <section className="pack-section" id="tienda">
        <div className="pack-art">
          <img
            src="/images/pack-oficial.jpg"
            alt="Pack oficial de Primera Comunión 2027"
          />
        </div>

        <div className="pack-copy">
          <span className="pack-ribbon">Pack Oficial</span>
          <h2>Primera Comunión 2027</h2>
          <p>Todo lo que necesitas para vivir tu catequesis.</p>
          <Link className="pack-button" href="/login">
            Ver pack completo <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <section className="lower-sections">
        <div id="calendario">
          <span className="eyebrow">Organiza tu camino</span>
          <h2>Calendario de catequesis</h2>
          <p>
            Consulta las fechas y actividades importantes
            de nuestro camino de preparación.
          </p>
          <div className="event-row">
            <b>Marzo 2027</b>
            <span>Inicio de catequesis</span>
          </div>
          <div className="event-row">
            <b>Octubre 2027</b>
            <span>Jornada familiar</span>
          </div>
          <div className="event-row">
            <b>Noviembre 2027</b>
            <span>Preparación final</span>
          </div>
        </div>

        <div id="galeria">
          <span className="eyebrow">Nuestros recuerdos</span>
          <h2>Galería de actividades</h2>
          <p>
            Muy pronto compartiremos fotografías y momentos
            de nuestra preparación.
          </p>
          <div className="gallery-placeholder">
            ✦ Un camino de fe, amistad y alegría ✦
          </div>
        </div>
      </section>

      <section className="contact-section" id="contacto">
        <span className="eyebrow">Estamos para acompañarte</span>
        <h2>¿Tienes alguna consulta?</h2>
        <p>
          Escríbenos para recibir información sobre el programa,
          los materiales y el pack de Primera Comunión 2027.
        </p>
        <Link href="/login" className="pack-button">
          Acceder al portal familiar <ArrowRight size={20} />
        </Link>
      </section>

      <footer className="footer">
        ✦ Primera Comunión 2027 ✦
        <br />
        Un encuentro con Jesús que quedará en el corazón.
      </footer>
    </main>
  );
}
