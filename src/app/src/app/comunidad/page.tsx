```tsx
import Link from "next/link";
import {
  ArrowLeft,
  Bell,
  CalendarDays,
  FileText,
  HeartHandshake,
  Info,
  Megaphone,
} from "lucide-react";

const announcements = [
  {
    icon: CalendarDays,
    title: "Fechas y actividades",
    text: "Consulta las fechas importantes, encuentros y actividades de nuestra catequesis.",
    tag: "Información",
  },
  {
    icon: FileText,
    title: "Inasistencias y justificaciones",
    text: "Aquí encontrarás información sobre cómo comunicar y justificar una inasistencia.",
    tag: "Familias",
  },
  {
    icon: Bell,
    title: "Comunicados de coordinación",
    text: "En este espacio publicaremos avisos y novedades importantes para nuestra comunidad.",
    tag: "Avisos",
  },
];

export default function ComunidadPage() {
  return (
    <main className="community-page">
      <section className="community-hero">
        <span className="eyebrow">Caminamos juntos en la fe</span>

        <h1>Nuestra Comunidad</h1>

        <p>
          Un espacio para mantenernos informados, acompañarnos
          y crecer juntos durante nuestra preparación para
          recibir a Jesús.
        </p>
      </section>

      <section className="community-content">
        <div className="community-welcome">
          <div className="community-welcome-icon">
            <HeartHandshake size={34} />
          </div>

          <div>
            <h2>¡Bienvenidos a nuestra comunidad!</h2>
            <p>
              Este espacio reúne información importante para
              las familias, los catequistas y todos los
              integrantes de Primera Comunión 2027.
            </p>
          </div>
        </div>

        <div className="community-heading">
          <span className="eyebrow">Mantente informado</span>
          <h2>Información para nuestra comunidad</h2>
        </div>

        <div className="community-grid">
          {announcements.map((item) => {
            const Icon = item.icon;

            return (
              <article className="community-card" key={item.title}>
                <div className="community-card-icon">
                  <Icon size={27} />
                </div>

                <span className="community-tag">{item.tag}</span>

                <h3>{item.title}</h3>

                <p>{item.text}</p>
              </article>
            );
          })}
        </div>

        <div className="community-notice">
          <Megaphone size={27} />

          <div>
            <h3>Próximamente</h3>
            <p>
              Aquí compartiremos los comunicados, novedades
              y orientaciones de coordinación.
            </p>
          </div>
        </div>

        <div className="community-private">
          <Info size={25} />

          <div>
            <h3>¿Necesitas consultar información de tu hijo?</h3>
            <p>
              Próximamente, las familias y los catequistas
              tendrán acceso a sus respectivos portales
              privados para consultar y gestionar la
              información de la catequesis.
            </p>

            <Link href="/login" className="pack-button">
              Ir a Mi cuenta
            </Link>
          </div>
        </div>

        <Link href="/" className="pack-button community-back">
          <ArrowLeft size={19} />
          Volver al inicio
        </Link>
      </section>
    </main>
  );
}
```
