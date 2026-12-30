
import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";

export default function CalendarioPage() {
  return (
    <main className="full-calendar-page">
      <section className="full-calendar-header">
        <span className="eyebrow">Nuestro camino de fe</span>

        <h1>Calendario de catequesis 2027</h1>

        <p>
          Consulta los encuentros dominicales, los temas y
          las actividades especiales de nuestra preparación.
        </p>
      </section>

      <section className="full-calendar-content">
        <div className="full-calendar-title">
          <CalendarDays size={25} />
          <h2>Programación de niños</h2>
        </div>

        <div className="full-calendar-image">
          <img
            src="/images/calendario-catequesis-2027.webp"
            alt="Calendario completo de catequesis de Primera Comunión 2027, de marzo a noviembre"
          />
        </div>

        <p className="full-calendar-note">
          Las fechas y actividades están sujetas a la
          programación de la coordinación de catequesis.
        </p>

        <Link href="/" className="pack-button">
          <ArrowLeft size={20} />
          Volver al inicio
        </Link>
      </section>
    </main>
  );
}

