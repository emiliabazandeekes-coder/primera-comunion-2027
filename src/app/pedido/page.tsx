
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function PedidoPage() {
  const [producto, setProducto] = useState("");
  const [nombreAdulto, setNombreAdulto] = useState("");
  const [nombreMenor, setNombreMenor] = useState("");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");
  const [talla, setTalla] = useState("");
  const [cantidad, setCantidad] = useState("1");
  const [notas, setNotas] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setProducto(params.get("producto") || "");
  }, []);

  const esPolo = producto.toLowerCase().includes("polo");

  async function enviarSolicitud(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMensaje("");
    setEnviando(true);

    try {
      const respuesta = await fetch("/api/pedidos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          producto,
          nombreAdulto,
          nombreMenor,
          telefono,
          correo,
          talla: esPolo ? talla : "",
          cantidad: Number(cantidad),
          notas,
        }),
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.error || "No se pudo enviar la solicitud.");
      }

      setMensaje("¡Tu solicitud fue recibida! Nuestro equipo de coordinación se comunicará contigo para confirmar los detalles.");
    } catch (error) {
      setMensaje(
        error instanceof Error
          ? error.message
          : "Ocurrió un error. Inténtalo nuevamente."
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="order-page">
      <section className="order-container">
        <Link href="/tienda" className="order-back">
          ← Volver a la tienda
        </Link>

        <div className="order-heading">
          <span className="order-eyebrow">PRIMERA COMUNIÓN 2027</span>
          <h1>Solicita tu pedido</h1>
          <p>
            Completa tus datos y nuestro equipo se comunicará contigo
            para confirmar la disponibilidad y los detalles.
          </p>
        </div>

        <form className="order-form" onSubmit={enviarSolicitud}>
          <h2>Datos del apoderado</h2>

          <label htmlFor="adulto">Nombre completo *</label>
          <input
            id="adulto"
            required
            value={nombreAdulto}
            onChange={(e) => setNombreAdulto(e.target.value)}
            placeholder="Nombre del padre, madre o apoderado"
          />

          <label htmlFor="menor">Nombre del niño o adolescente *</label>
          <input
            id="menor"
            required
            value={nombreMenor}
            onChange={(e) => setNombreMenor(e.target.value)}
            placeholder="Nombre completo"
          />

          <div className="order-fields-row">
            <div>
              <label htmlFor="telefono">Celular *</label>
              <input
                id="telefono"
                type="tel"
                required
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                placeholder="Tu número de celular"
              />
            </div>

            <div>
              <label htmlFor="correo">Correo electrónico *</label>
              <input
                id="correo"
                type="email"
                required
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                placeholder="ejemplo@correo.com"
              />
            </div>
          </div>

          <div className="order-divider" />

          <h2>Detalle del pedido</h2>

          <label htmlFor="producto">Producto seleccionado *</label>
          <input
            id="producto"
            required
            value={producto}
            onChange={(e) => setProducto(e.target.value)}
            placeholder="Selecciona un producto desde la tienda"
          />

          {esPolo && (
            <>
              <label htmlFor="talla">Talla *</label>
              <select
                id="talla"
                required
                value={talla}
                onChange={(e) => setTalla(e.target.value)}
              >
                <option value="">Selecciona una talla</option>
                <option value="XS">XS</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
              </select>
            </>
          )}

          <label htmlFor="cantidad">Cantidad *</label>
          <select
            id="cantidad"
            value={cantidad}
            onChange={(e) => setCantidad(e.target.value)}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>

          <label htmlFor="notas">Comentarios adicionales (opcional)</label>
          <textarea
            id="notas"
            rows={4}
            value={notas}
            onChange={(e) => setNotas(e.target.value)}
            placeholder="¿Deseas indicarnos algo sobre tu pedido?"
          />

          <div className="order-notice">
            <strong>Importante:</strong> Esta solicitud no confirma todavía
            tu pedido ni requiere ningún pago. Nuestro equipo se comunicará
            contigo para confirmar disponibilidad, importe y forma de pago.
            Por favor, no realices ningún pago antes de recibir nuestra
            confirmación.
          </div>

          {mensaje && (
            <p className="order-message" role="status">
              {mensaje}
            </p>
          )}

          <button
            className="order-submit"
            type="submit"
            disabled={enviando}
          >
            {enviando ? "Enviando..." : "Enviar solicitud"}
          </button>

          <p className="order-required">* Campos obligatorios</p>
        </form>
      </section>
    </main>
  );
}

