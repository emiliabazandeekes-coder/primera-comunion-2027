
import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";

export default function CalendarioPage() {
  return (
    <main className="full-calendar-page">
      {/* ENCABEZADO */}
      <section className="full-calendar-header">
        <span className="eyebrow">Nuestro camino de fe</span>

        <h1>Calendario de catequesis 2027</h1>

        <p>
          Consulta los encuentros dominicales, los temas y
          las actividades especiales de nuestra preparación.
        </p>
      </section>

      {/* CALENDARIO */}
      <section className="full-calendar-content">
        <div className="full-calendar-title">
          <CalendarDays size={25} />
          <h2>Programación de niños</h2>
        </div>

        {/* BANNER SUPERIOR */}
        <div className="calendar-banner">
          <img
            src="/images/Catholic%20First%20Communion%20Banner.png"
            alt="Catequesis de Primera Comunión"
          />
        </div>

        {/* COMPOSICIÓN PRINCIPAL */}
        <div className="calendar-layout">

          {/* TABLA DEL CALENDARIO */}
          <div className="calendar-table-art">
            <img
              src="/images/Colorful%20Catechesis%20Calendar%20Table(1).png"
              alt="Programación de catequesis para niños de marzo a noviembre de 2027"
            />
          </div>

          {/* ELEMENTOS LATERALES */}
          <aside className="calendar-sidebar">

            <div className="calendar-legend-art">
              <img
                src="/images/Colorful%20Catechesis%20Legend%20Box.png"
                alt="Leyenda de las sesiones de catequesis, domingos feriados y jornada familiar"
              />
            </div>

            <div className="calendar-holidays-art">
              <img
                src="/images/Domingos%20y%20solemnidades%20sin%20catequesis.png"
                alt="Domingos y solemnidades sin catequesis durante 2027"
              />
            </div>

            <div className="calendar-jesus-art">
              <img
                src="/images/Jesus%20Hugging%20Three%20Happy%20Children.png"
                alt="Jesús abrazando a tres niños"
              />
            </div>

          </aside>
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
