export const MAX_CARTA_LENGTH = 500;
const MAX_STORED_LETTERS = 50;

export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaRegistro {
  id: string;
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: string;
  creadaEn: string;
  nivel_espiritu_navideno?: number;
  personalidad?: string;
}

const PERSONALIDADES_NAVIDENAS: Array<{
  palabras: string[];
  etiqueta: string;
}> = [
  { palabras: ["posada", "piñata", "ponche", "nochebuena"], etiqueta: "Alma de Posada 🪅" },
  { palabras: ["rodolfo", "reno", "trineo", "zanahoria"], etiqueta: "Amigo/a de Rodolfo 🦌" },
  { palabras: ["familia", "amigos", "todos", "mundo", "amor"], etiqueta: "Corazón Generoso 💖" },
  { palabras: ["galletas", "cena", "chocolate", "dulce"], etiqueta: "Fan del Ponche y Galletas 🍪" },
  { palabras: ["libro", "juego", "aventura", "soñar", "deseo"], etiqueta: "Soñador/a del Polo Norte ✨" },
];

const PERSONALIDADES_FALLBACK = [
  "Espíritu Alegre 🎄",
  "Duende Honorario 🧝",
  "Estrella de Posada 🌟",
];

/**
 * Calcula un nivel de espíritu navideño (1-10) y una personalidad festiva
 * a partir del contenido de la carta.
 */
export function calcularDatosDivertidos(carta: string): {
  nivel_espiritu_navideno: number;
  personalidad: string;
} {
  const texto = carta.toLowerCase();
  const palabrasClave = [
    "navidad",
    "santa",
    "posada",
    "piñata",
    "ponche",
    "elfos",
    "rodolfo",
    "trineo",
    "familia",
    "amor",
    "alegría",
    "feliz",
    "gracias",
    "regalo",
  ];

  const coincidencias = palabrasClave.filter((p) => texto.includes(p)).length;
  const exclamaciones = (carta.match(/!/g) ?? []).length;
  const bonoLongitud = carta.trim().length >= 80 ? 2 : carta.trim().length >= 30 ? 1 : 0;

  const nivel = Math.min(10, Math.max(1, 5 + coincidencias + Math.min(2, exclamaciones) + bonoLongitud - 1));

  const match = PERSONALIDADES_NAVIDENAS.find((item) =>
    item.palabras.some((p) => texto.includes(p))
  );

  const personalidad =
    match?.etiqueta ??
    PERSONALIDADES_FALLBACK[carta.length % PERSONALIDADES_FALLBACK.length];

  return {
    nivel_espiritu_navideno: nivel,
    personalidad,
  };
}

type PlantillaSanta = (datos: {
  nombre: string;
  ciudad: string;
  extracto: string;
}) => string;

const PLANTILLAS_SANTA: PlantillaSanta[] = [
  ({ nombre, ciudad, extracto }) =>
    `Querido/a ${nombre},

¡Ho, ho, ho! Muchas gracias por tu hermosa carta desde ${ciudad}. Los elfos del taller la leyeron conmigo junto a la chimenea mientras preparaban los últimos juguetes y nos llenó el corazón de alegría saber de ti (${extracto}).

Rodolfo ya está practicando sus vuelos nocturnos con su nariz brillante para guiarnos sin problemas hasta ${ciudad}, y el trineo está casi listo para despegar. Sigue compartiendo tu bondad y tu espíritu navideño.

Con todo mi cariño desde el Polo Norte,
Santa Claus`,

  ({ nombre, ciudad, extracto }) =>
    `¡Saludos mágicos hasta ${ciudad}, ${nombre}!

Agradezco muchísimo que te hayas tomado el tiempo de escribirme. Tu carta llegó directo al buzón dorado del Polo Norte (${extracto}), y los elfos celebraron con chocolate caliente apenas la pusieron sobre mi escritorio.

Ya anoté ${ciudad} en la ruta principal del trineo. Rodolfo y los demás renos están descansando para tener toda la energía en Nochebuena. ¡Nunca dejes de soñar en grande!

Un abrazo cálido de Navidad,
Santa Claus`,

  ({ nombre, ciudad, extracto }) =>
    `Hola ${nombre},

Qué alegría recibir noticias tuyas desde ${ciudad}. Muchas gracias por tu carta (${extracto}); cada palabra nos recuerda por qué la magia de la Navidad vale tanto la pena.

En el taller, los elfos trabajan con música de villancicos mientras revisan las listas y pulen los patines del trineo. Incluso Rodolfo asomó la cabeza por la ventana para enviar un saludo especial rumbo a ${ciudad}.

Con mucho afecto invernal,
Santa Claus`,

  ({ nombre, ciudad, extracto }) =>
    `Estimado/a ${nombre} de ${ciudad},

Gracias de todo corazón por enviarme tu carta al Polo Norte. Me encantó leer lo que me compartiste (${extracto}), y los elfos ya guardaron tu mensaje en nuestro archivo especial de correspondencia navideña.

Nuestro trineo está siendo revisado de punta a punta y Rodolfo lidera el equipo con entusiasmo para iluminar el camino hacia ${ciudad}. ¡Te deseo unas fiestas llenas de paz, risas y momentos inolvidables!

Con cariño,
Santa Claus`,
];

function crearExtracto(carta: string): string {
  const limpia = carta.replace(/\s+/g, " ").trim();
  if (limpia.length <= 70) {
    return `"${limpia}"`;
  }
  return `"${limpia.slice(0, 67).trimEnd()}..."`;
}

/**
 * Genera la respuesta de Santa Claus a partir de los datos de la carta.
 * Diseñada como función asíncrona aislada para poder reemplazarla fácilmente
 * por una llamada a un modelo de IA (p. ej. Gemini) en el futuro.
 */
export async function generarRespuesta({
  nombre,
  ciudad,
  carta,
}: CartaInput): Promise<string> {
  const indice = Math.floor(Math.random() * PLANTILLAS_SANTA.length);
  const plantilla = PLANTILLAS_SANTA[indice];

  return plantilla({
    nombre,
    ciudad,
    extracto: crearExtracto(carta),
  });
}

const globalForSanta = globalThis as typeof globalThis & {
  __santaCartasRecientes?: CartaRegistro[];
};

function getStore(): CartaRegistro[] {
  if (!globalForSanta.__santaCartasRecientes) {
    globalForSanta.__santaCartasRecientes = [];
  }
  return globalForSanta.__santaCartasRecientes;
}

export function obtenerCartasRecientes(): CartaRegistro[] {
  return [...getStore()];
}

export function guardarCarta(
  datos: Omit<CartaRegistro, "id" | "creadaEn">
): CartaRegistro {
  const registro: CartaRegistro = {
    ...datos,
    id: crypto.randomUUID(),
    creadaEn: new Date().toISOString(),
  };

  const store = getStore();
  store.unshift(registro);
  if (store.length > MAX_STORED_LETTERS) {
    store.length = MAX_STORED_LETTERS;
  }

  return registro;
}
