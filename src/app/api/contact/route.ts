import { NextResponse } from "next/server";
import { Resend } from "resend";

/**
 * POST /api/contact
 * Recibe el formulario y manda un mail con Resend.
 *
 * Necesita dos variables de entorno:
 *   RESEND_API_KEY  -> la clave de resend.com
 *   CONTACT_EMAIL   -> a que mail llegan las consultas
 *
 * Si falta alguna, devuelve 500 y lo avisa en los logs del servidor,
 * pero no rompe el build del sitio.
 */

type Body = {
  name?: string;
  contact?: string;
  message?: string;
};

export async function POST(request: Request) {
  let body: Body;

  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "JSON invalido" }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const contactData = body.contact?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (!name || !contactData) {
    return NextResponse.json(
      { error: "Faltan el nombre o el contacto" },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;

  if (!apiKey || !to) {
    console.error(
      "[/api/contact] Falta RESEND_API_KEY o CONTACT_EMAIL en las variables de entorno",
    );
    return NextResponse.json(
      { error: "El servidor no esta configurado para enviar mails" },
      { status: 500 },
    );
  }

  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
      // onboarding@resend.dev funciona sin verificar dominio.
      // Cuando tengas dominio propio, cambialo por algo tipo
      // "Web <hola@tudominio.com>".
      from: "Web Lucio Roa <onboarding@resend.dev>",
      to: [to],
      replyTo: contactData.includes("@") ? contactData : undefined,
      subject: `Nueva consulta de ${name}`,
      text: [
        `Nombre: ${name}`,
        `Contacto: ${contactData}`,
        "",
        "Objetivo:",
        message || "(no escribio nada)",
      ].join("\n"),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[/api/contact] Resend fallo:", error);
    return NextResponse.json(
      { error: "No se pudo enviar el mail" },
      { status: 500 },
    );
  }
}
