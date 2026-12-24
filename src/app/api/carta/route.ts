import { NextResponse } from "next/server";
import {
  guardarCartaEnFirestore,
  obtenerCartasRecientesDeFirestore,
} from "@/lib/firestore";
import {
  MAX_CARTA_LENGTH,
  calcularDatosDivertidos,
  generarRespuesta,
} from "@/lib/santa";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const cartas = await obtenerCartasRecientesDeFirestore(20);
    return NextResponse.json({ cartas }, { status: 200 });
  } catch (err) {
    console.error("Error al obtener las cartas recientes de Firestore:", err);
    return NextResponse.json(
      { error: "No se pudieron obtener las cartas recientes." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la solicitud debe ser un JSON válido." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: "Datos de carta inválidos." },
      { status: 400 }
    );
  }

  const raw = body as Record<string, unknown>;
  const nombre = typeof raw.nombre === "string" ? raw.nombre.trim() : "";
  const ciudad = typeof raw.ciudad === "string" ? raw.ciudad.trim() : "";
  const carta = typeof raw.carta === "string" ? raw.carta.trim() : "";

  if (!nombre || !ciudad || !carta) {
    return NextResponse.json(
      { error: "Por favor completa tu nombre, tu ciudad y tu carta para Santa." },
      { status: 400 }
    );
  }

  if (carta.length > MAX_CARTA_LENGTH) {
    return NextResponse.json(
      {
        error: `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.`,
      },
      { status: 400 }
    );
  }

  const respuesta = await generarRespuesta({ nombre, ciudad, carta });
  const { nivel_espiritu_navideno, personalidad } =
    calcularDatosDivertidos(carta);

  let id: string = crypto.randomUUID();
  try {
    id = await guardarCartaEnFirestore({
      nombre,
      ciudad,
      carta,
      respuesta,
      nivel_espiritu_navideno,
      personalidad,
    });
  } catch (err) {
    console.error("Error al guardar la carta en Firestore:", err);
  }

  return NextResponse.json(
    {
      carta: {
        id,
        nombre,
        ciudad,
        carta,
        respuesta,
        nivel_espiritu_navideno,
        personalidad,
        createdAt: new Date().toISOString(),
      },
    },
    { status: 201 }
  );
}
