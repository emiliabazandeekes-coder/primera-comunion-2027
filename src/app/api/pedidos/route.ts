
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const {
      producto,
      nombreAdulto,
      nombreMenor,
      telefono,
      correo,
      talla,
      cantidad,
      notas,
    } = await request.json();

    if (
      !producto ||
      !nombreAdulto ||
      !nombreMenor ||
      !telefono ||
      !correo ||
      !cantidad
    ) {
      return NextResponse.json(
        { error: "Completa todos los campos obligatorios." },
        { status: 400 }
      );
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailPassword = process.env.GMAIL_APP_PASSWORD;

    if (!gmailUser || !gmailPassword) {
      throw new Error("Falta configurar las credenciales de correo.");
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPassword,
      },
    });

    const numeroPedido = `PC27-${Date.now()}`;

    const detalle = `
      Número de solicitud: ${numeroPedido}
      Apoderado: ${nombreAdulto}
      Niño o adolescente: ${nombreMenor}
      Celular: ${telefono}
      Correo: ${correo}
      Producto: ${producto}
      Talla: ${talla || "No aplica"}
      Cantidad: ${cantidad}
      Comentarios: ${notas || "Sin comentarios"}
    `;

    // Correo para coordinación
    await transporter.sendMail({
      from: `"Primera Comunión 2027" <${gmailUser}>`,
      to: gmailUser,
      subject: `Nueva solicitud de pedido ${numeroPedido}`,
      text: `Se ha recibido una nueva solicitud:\n\n${detalle}\n\nEstado: Pendiente de revisión. No se ha recibido ningún pago.`,
    });

    // Confirmación de recepción para la familia
    await transporter.sendMail({
      from: `"Coordinación - Primera Comunión 2027" <${gmailUser}>`,
      to: correo,
      subject: "Hemos recibido tu solicitud - Primera Comunión 2027",
      text: `
Hola ${nombreAdulto}:

Hemos recibido tu solicitud de pedido.

${detalle}

Tu solicitud está pendiente de revisión. Nuestro equipo de coordinación se comunicará contigo para confirmar la disponibilidad, el importe y la forma de pago.

Por favor, no realices ningún pago todavía. Espera nuestra confirmación.

¡Muchas gracias!
Equipo de Coordinación
Primera Comunión 2027
      `,
    });

    return NextResponse.json({
      success: true,
      numeroPedido,
      message: "Solicitud recibida correctamente.",
    });
  } catch (error) {
    console.error("Error al procesar el pedido:", error);

    return NextResponse.json(
      { error: "No pudimos enviar tu solicitud. Inténtalo nuevamente o contacta con coordinación." },
      { status: 500 }
    );
  }
}

