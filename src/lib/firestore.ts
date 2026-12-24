import { FieldValue, Firestore, Timestamp } from "@google-cloud/firestore";

export const CARTAS_COLLECTION = "cartas";

export interface CartaRecienteFirestore {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string;
  nivel_espiritu_navideno?: number;
  personalidad?: string;
}

const globalForFirestore = globalThis as typeof globalThis & {
  __santaFirestore?: Firestore;
};

/**
 * Devuelve una instancia singleton de Firestore usando Application Default Credentials (ADC).
 */
export function getFirestore(): Firestore {
  if (!globalForFirestore.__santaFirestore) {
    globalForFirestore.__santaFirestore = new Firestore();
  }
  return globalForFirestore.__santaFirestore;
}

/**
 * Guarda una carta y su respuesta en la colección `cartas` con timestamp del servidor.
 */
export async function guardarCartaEnFirestore(datos: {
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: string;
  nivel_espiritu_navideno: number;
  personalidad: string;
}): Promise<string> {
  const docRef = await getFirestore()
    .collection(CARTAS_COLLECTION)
    .add({
      nombre: datos.nombre,
      ciudad: datos.ciudad,
      carta: datos.carta,
      respuesta: datos.respuesta,
      nivel_espiritu_navideno: datos.nivel_espiritu_navideno,
      personalidad: datos.personalidad,
      createdAt: FieldValue.serverTimestamp(),
    });

  return docRef.id;
}

/**
 * Obtiene las cartas más recientes ordenadas por `createdAt` descendente,
 * proyectando únicamente los campos públicos solicitados.
 */
export async function obtenerCartasRecientesDeFirestore(
  limite = 20
): Promise<CartaRecienteFirestore[]> {
  const snapshot = await getFirestore()
    .collection(CARTAS_COLLECTION)
    .orderBy("createdAt", "desc")
    .limit(limite)
    .get();

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    const rawCreatedAt = data.createdAt;
    let createdAt = "";

    if (rawCreatedAt instanceof Timestamp) {
      createdAt = rawCreatedAt.toDate().toISOString();
    } else if (typeof rawCreatedAt === "string") {
      createdAt = rawCreatedAt;
    }

    return {
      id: doc.id,
      nombre: typeof data.nombre === "string" ? data.nombre : "",
      ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
      respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
      createdAt,
      ...(typeof data.nivel_espiritu_navideno === "number"
        ? { nivel_espiritu_navideno: data.nivel_espiritu_navideno }
        : {}),
      ...(typeof data.personalidad === "string"
        ? { personalidad: data.personalidad }
        : {}),
    };
  });
}
