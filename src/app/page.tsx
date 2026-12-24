"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import {
  EscenaNinosPinataSVG,
  EscenaNinosPosadaSVG,
  EsquinaTalavera,
  PapelPicadoBanner,
  PinataSVG,
  SantaSVG,
  TrineoSVG,
} from "@/components/DecoracionMexicana";

const MAX_CARTA_LENGTH = 500;

const SUGERENCIAS_RAPIDAS = [
  {
    etiqueta: "Posada y piñata",
    texto:
      "¡Hola Santa! En casa ya preparamos la posada con ponche, nochebuenas y una piñata de siete picos. ¡Feliz Navidad para ti y los elfos!",
  },
  {
    etiqueta: "Agradecer por el año",
    texto:
      "Este año me esforcé mucho y quiero agradecer por mi familia y mis amigos. ¡Les mando ponche calientito y galletas a los elfos!",
  },
  {
    etiqueta: "Deseo navideño",
    texto:
      "Mi mayor deseo para esta Navidad es compartir una cena muy feliz en casa y que todos tengamos mucha salud y alegría.",
  },
  {
    etiqueta: "Saludo a Rodolfo",
    texto:
      "¡Hola Santa! Cuéntale a Rodolfo que dejaremos zanahorias y galletas junto al árbol para que el trineo tenga mucha energía.",
  },
  {
    etiqueta: "Por todos los niños del mundo",
    texto:
      "Querido Santa, esta Navidad quiero pedir por todos los niños del mundo: que tengan un hogar lleno de amor, salud, comida, alegría y un bonito regalo.",
  },
  {
    etiqueta: "Regalo creativo",
    texto:
      "Me encantaría recibir un libro de aventuras o un juego de mesa para disfrutar las tardes de invierno en familia.",
  },
];

const LLUVIA_NAVIDENA: Array<{
  tipo: "pinata" | "santa" | "trineo";
  left: string;
  size: string;
  duration: string;
  delay: string;
}> = [
  { tipo: "pinata", left: "3%", size: "h-9 w-8", duration: "13s", delay: "0s" },
  { tipo: "santa", left: "10%", size: "h-10 w-10", duration: "17s", delay: "-4s" },
  { tipo: "trineo", left: "18%", size: "h-8 w-12", duration: "14s", delay: "-9s" },
  { tipo: "pinata", left: "26%", size: "h-9 w-8", duration: "19s", delay: "-2s" },
  { tipo: "santa", left: "34%", size: "h-9 w-9", duration: "12s", delay: "-6s" },
  { tipo: "trineo", left: "43%", size: "h-9 w-14", duration: "16s", delay: "-11s" },
  { tipo: "pinata", left: "52%", size: "h-8 w-7", duration: "15s", delay: "-3s" },
  { tipo: "santa", left: "61%", size: "h-11 w-11", duration: "20s", delay: "-7s" },
  { tipo: "trineo", left: "70%", size: "h-8 w-12", duration: "13s", delay: "-1s" },
  { tipo: "pinata", left: "79%", size: "h-10 w-9", duration: "18s", delay: "-8s" },
  { tipo: "santa", left: "87%", size: "h-9 w-9", duration: "14s", delay: "-5s" },
  { tipo: "trineo", left: "93%", size: "h-8 w-12", duration: "16s", delay: "-10s" },
];

const LUCES_NAVIDENAS = [
  "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.85)]",
  "bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.9)]",
  "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]",
  "bg-amber-100 shadow-[0_0_10px_rgba(254,243,199,0.85)]",
  "bg-red-400 shadow-[0_0_10px_rgba(248,113,113,0.85)]",
  "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.9)]",
  "bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.8)]",
  "bg-rose-400 shadow-[0_0_10px_rgba(251,113,133,0.85)]",
  "bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.9)]",
  "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]",
  "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.85)]",
  "bg-amber-100 shadow-[0_0_10px_rgba(254,243,199,0.85)]",
];

type TabActiva = "postal" | "recientes";

interface CartaPostal {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string;
  carta?: string;
  nivel_espiritu_navideno?: number;
  personalidad?: string;
}

function formatearFecha(iso: string): string {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("es-ES", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export default function HomePage() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");

  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tabActiva, setTabActiva] = useState<TabActiva>("postal");
  const [postalActual, setPostalActual] = useState<CartaPostal | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaPostal[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);

  const cargarCartasRecientes = useCallback(async () => {
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { cartas?: CartaPostal[] };
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } catch {
      // Silencioso en carga inicial para no interrumpir la experiencia
    } finally {
      setCargandoRecientes(false);
    }
  }, []);

  useEffect(() => {
    void cargarCartasRecientes();
  }, [cargarCartasRecientes]);

  const enviarCarta = async (datos: {
    nombre: string;
    ciudad: string;
    carta: string;
  }) => {
    setError(null);

    const nombreLimpio = datos.nombre.trim();
    const ciudadLimpia = datos.ciudad.trim();
    const cartaLimpia = datos.carta.trim();

    if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
      setError("Por favor completa tu nombre, tu ciudad y tu carta para Santa.");
      return;
    }

    if (cartaLimpia.length > MAX_CARTA_LENGTH) {
      setError(`Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.`);
      return;
    }

    setEnviando(true);
    setTabActiva("postal");

    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          carta: cartaLimpia,
        }),
      });

      const data = (await res.json()) as {
        carta?: CartaPostal;
        error?: string;
      };

      if (!res.ok || !data.carta) {
        setError(data.error ?? "No se pudo enviar tu carta. Inténtalo de nuevo.");
        return;
      }

      setPostalActual(data.carta);
      setNombre("");
      setCiudad("");
      setCarta("");
      await cargarCartasRecientes();
    } catch {
      setError(
        "Hubo un problema de conexión con el Polo Norte. Intenta nuevamente."
      );
    } finally {
      setEnviando(false);
    }
  };

  const aplicarSugerencia = (texto: string) => {
    setError(null);
    setCarta(texto.slice(0, MAX_CARTA_LENGTH));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await enviarCarta({ nombre, ciudad, carta });
  };

  return (
    <div className="festive-bg relative min-h-screen text-stone-900">
      {/* Piñatas, Santas y trineos cayendo en el fondo */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        {LLUVIA_NAVIDENA.map((item, idx) => (
          <div
            key={idx}
            className="snowflake"
            style={{
              left: item.left,
              animationDuration: item.duration,
              animationDelay: item.delay,
            }}
          >
            {item.tipo === "pinata" ? (
              <PinataSVG className={item.size} />
            ) : item.tipo === "santa" ? (
              <SantaSVG className={item.size} />
            ) : (
              <TrineoSVG className={item.size} />
            )}
          </div>
        ))}
      </div>

      {/* Encabezado festivo mexicano-navideño con piñatas y papel picado */}
      <header className="relative z-10 border-b-2 border-amber-400/50 bg-gradient-to-r from-[#0e2d22] via-[#174232] to-[#3a1224] text-amber-50 shadow-xl">
        <div className="sarape-stripe h-2 w-full" aria-hidden="true" />

        <div className="relative mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="pinata-sway -mt-5 shrink-0 drop-shadow-lg">
              <PinataSVG className="h-16 w-14 sm:h-20 sm:w-16" />
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                <span aria-hidden="true">🌺</span>
                Oficina Postal · Polo Norte y México
                <span aria-hidden="true">🌺</span>
              </p>
              <h1 className="mt-1 font-[family-name:var(--font-serif)] text-2xl font-bold tracking-tight text-white drop-shadow-sm sm:text-3xl">
                La Correspondencia de Santa
              </h1>
              <p className="mt-0.5 text-xs font-medium text-pink-200/95 sm:text-sm">
                Posadas, piñatas y magia navideña directo desde el taller de los elfos.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:justify-end">
            <div className="flex flex-col items-start gap-1.5 lg:items-end">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-300/50 bg-[#c2185b]/35 px-3.5 py-1 text-xs font-semibold text-amber-100 shadow-xs">
                <span aria-hidden="true">🪅</span>
                ¡Temporada de Posadas y Navidad!
              </span>
              <p className="max-w-xs text-xs text-amber-100/90 lg:text-right">
                Manda tu carta con tus deseos y recibe una postal llena de color.
              </p>
            </div>
            <div className="pinata-sway -mt-5 hidden shrink-0 drop-shadow-lg sm:block" style={{ animationDelay: "-1.8s" }}>
              <PinataSVG className="h-16 w-14" />
            </div>
          </div>
        </div>

        {/* Papel picado colorido */}
        <PapelPicadoBanner />

        {/* Guirnalda de luces navideñas */}
        <div
          aria-hidden="true"
          className="relative flex w-full items-center justify-around border-t border-black/25 bg-[#091c15]/90 px-2 py-1.5"
        >
          <div className="absolute inset-x-0 top-1.5 h-px bg-emerald-950/90" />
          {LUCES_NAVIDENAS.map((claseLuz, i) => (
            <span
              key={i}
              className={`light-bulb relative h-2.5 w-2.5 rounded-full ${claseLuz}`}
              style={{ animationDelay: `${(i % 4) * 0.45}s` }}
            />
          ))}
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Panel izquierdo: Frame mexicano-navideño del Formulario */}
          <div className="mexican-frame-left rounded-[22px] p-[4px] shadow-2xl shadow-black/35 lg:col-span-5">
            <section
              aria-labelledby="titulo-formulario"
              className="mexican-panel-left relative h-full overflow-hidden rounded-[18px]"
            >
              <div className="sarape-stripe h-2 w-full" aria-hidden="true" />
              <EsquinaTalavera className="pointer-events-none absolute left-2 top-4 opacity-90" />
              <EsquinaTalavera className="pointer-events-none absolute right-2 top-4 -scale-x-100 opacity-90" />

              {/* Encabezado colorido del frame izquierdo */}
              <div className="border-b-2 border-[#c2185b]/20 bg-gradient-to-r from-[#b71c2b]/12 via-[#c2185b]/12 to-[#d99a26]/18 px-5 pb-4 pt-6 sm:px-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c2185b]/40 bg-[#c2185b] px-3 py-1 text-xs font-semibold text-white shadow-xs">
                    <span aria-hidden="true">📮</span>
                    Correo Exprés de Posada
                  </span>
                  <span aria-hidden="true" className="text-xl">
                    🌺
                  </span>
                </div>
                <h2
                  id="titulo-formulario"
                  className="mt-3 font-[family-name:var(--font-serif)] text-xl font-bold text-[#7d151b] sm:text-2xl"
                >
                  Escribe tu carta para Santa
                </h2>
                <p className="mt-1 text-sm text-stone-700">
                  Completa tus datos para que los elfos entreguen tu mensaje hoy mismo.
                </p>
                <div className="mt-3">
                  <EscenaNinosPosadaSVG />
                </div>
              </div>

              <div className="p-5 sm:p-7">
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="nombre"
                      className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-[#14533c]"
                    >
                      <span aria-hidden="true">🎅</span>
                      Tu nombre
                    </label>
                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      required
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      placeholder="Ej. Sofía Ramírez"
                      disabled={enviando}
                      className="w-full rounded-xl border-2 border-[#d99a26]/45 bg-white/95 px-3.5 py-2.5 text-sm text-stone-900 shadow-xs placeholder:text-stone-400 focus:border-[#c2185b] focus:outline-none focus:ring-2 focus:ring-[#c2185b]/25 disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ciudad"
                      className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-[#14533c]"
                    >
                      <span aria-hidden="true">🏘️</span>
                      Tu ciudad
                    </label>
                    <input
                      id="ciudad"
                      name="ciudad"
                      type="text"
                      required
                      value={ciudad}
                      onChange={(e) => setCiudad(e.target.value)}
                      placeholder="Ej. Guadalajara"
                      disabled={enviando}
                      className="w-full rounded-xl border-2 border-[#0e6f78]/35 bg-white/95 px-3.5 py-2.5 text-sm text-stone-900 shadow-xs placeholder:text-stone-400 focus:border-[#0e6f78] focus:outline-none focus:ring-2 focus:ring-[#0e6f78]/25 disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label
                        htmlFor="carta"
                        className="flex items-center gap-1.5 text-sm font-semibold text-[#14533c]"
                      >
                        <span aria-hidden="true">✉️</span>
                        Tu carta para Santa
                      </label>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                          carta.length >= MAX_CARTA_LENGTH
                            ? "bg-red-100 text-[#b71c2b]"
                            : "bg-amber-100/90 text-[#8a5b08]"
                        }`}
                      >
                        {carta.length}/{MAX_CARTA_LENGTH}
                      </span>
                    </div>
                    <textarea
                      id="carta"
                      name="carta"
                      rows={5}
                      required
                      maxLength={MAX_CARTA_LENGTH}
                      value={carta}
                      onChange={(e) => setCarta(e.target.value)}
                      placeholder="Querido Santa, este año en nuestra posada..."
                      disabled={enviando}
                      className="w-full resize-y rounded-xl border-2 border-[#c2185b]/30 bg-white/95 px-3.5 py-2.5 text-sm leading-relaxed text-stone-900 shadow-xs placeholder:text-stone-400 focus:border-[#14533c] focus:outline-none focus:ring-2 focus:ring-[#14533c]/25 disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#0e6f78]">
                      <span aria-hidden="true">🎁</span>
                      Sugerencias rápidas
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {SUGERENCIAS_RAPIDAS.map((item, idx) => {
                        const chipEstilos = [
                          "border-[#c2185b]/40 bg-pink-50 text-[#8e1142] hover:bg-pink-100",
                          "border-[#0e6f78]/40 bg-cyan-50 text-[#0b5259] hover:bg-cyan-100",
                          "border-[#d99a26]/55 bg-amber-50 text-[#7d5207] hover:bg-amber-100",
                          "border-[#14533c]/40 bg-emerald-50 text-[#124532] hover:bg-emerald-100",
                          "border-[#b71c2b]/40 bg-red-50 text-[#85141e] hover:bg-red-100",
                        ];
                        return (
                          <button
                            key={item.etiqueta}
                            type="button"
                            disabled={enviando}
                            onClick={() => aplicarSugerencia(item.texto)}
                            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition hover:-translate-y-0.5 disabled:opacity-50 ${chipEstilos[idx % chipEstilos.length]}`}
                          >
                            {item.etiqueta}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border-2 border-[#b71c2b]/45 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-[#7d151b]"
                    >
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={enviando}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-amber-300/80 bg-gradient-to-r from-[#b71c2b] via-[#c2185b] to-[#9b1623] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-[#88121e]/30 transition hover:-translate-y-0.5 hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-amber-300 disabled:cursor-not-allowed disabled:opacity-75 disabled:hover:translate-y-0"
                  >
                    <span aria-hidden="true">{enviando ? "🛷" : "🪅"}</span>
                    {enviando
                      ? "Los elfos están entregando tu carta..."
                      : "Enviar carta al Polo Norte"}
                  </button>
                </form>
              </div>
              <div className="sarape-stripe h-1.5 w-full" aria-hidden="true" />
            </section>
          </div>

          {/* Panel derecho: Frame mexicano-navideño del Buzón postal */}
          <div className="mexican-frame-right rounded-[22px] p-[4px] shadow-2xl shadow-black/35 lg:col-span-7">
            <section
              aria-labelledby="titulo-buzon"
              className="mexican-panel-right relative flex h-full flex-col overflow-hidden rounded-[18px]"
            >
              <div className="sarape-stripe h-2 w-full" aria-hidden="true" />
              <EsquinaTalavera className="pointer-events-none absolute left-2 top-4 opacity-90" />
              <EsquinaTalavera className="pointer-events-none absolute right-2 top-4 -scale-x-100 opacity-90" />

              {/* Encabezado colorido del frame derecho */}
              <div className="flex flex-col gap-4 border-b-2 border-[#0e6f78]/20 bg-gradient-to-r from-[#0e6f78]/14 via-[#14533c]/10 to-[#d99a26]/18 px-5 pb-4 pt-6 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <div>
                  <h2
                    id="titulo-buzon"
                    className="flex items-center gap-2 font-[family-name:var(--font-serif)] text-xl font-bold text-[#0b4f56] sm:text-2xl"
                  >
                    <span aria-hidden="true">📬</span>
                    Buzón Postal Navideño
                  </h2>
                  <p className="mt-0.5 text-sm text-stone-700">
                    Revisa la respuesta de Santa o lee las cartas enviadas recientemente.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Vistas del buzón"
                  className="inline-flex rounded-xl border-2 border-[#0e6f78]/25 bg-white/80 p-1 shadow-xs"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tabActiva === "postal"}
                    onClick={() => setTabActiva("postal")}
                    className={`rounded-lg px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                      tabActiva === "postal"
                        ? "bg-gradient-to-r from-[#14533c] to-[#0e6f78] text-amber-50 shadow-sm"
                        : "text-stone-800 hover:text-[#0e6f78]"
                    }`}
                  >
                    Postal de Santa
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tabActiva === "recientes"}
                    onClick={() => {
                      setTabActiva("recientes");
                      void cargarCartasRecientes();
                    }}
                    className={`rounded-lg px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                      tabActiva === "recientes"
                        ? "bg-gradient-to-r from-[#c2185b] to-[#b71c2b] text-amber-50 shadow-sm"
                        : "text-stone-800 hover:text-[#c2185b]"
                    }`}
                  >
                    Cartas recientes ({cartasRecientes.length})
                  </button>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-7">
                <div className="flex-1">
                  {tabActiva === "postal" ? (
                    enviando ? (
                      <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#c2185b]/50 bg-gradient-to-b from-pink-50/80 to-amber-50/80 p-8 text-center">
                        <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md">
                          <div className="h-16 w-16 animate-spin rounded-full border-4 border-[#c2185b]/20 border-t-[#c2185b]" />
                          <span aria-hidden="true" className="absolute text-2xl">
                            🦌
                          </span>
                        </div>
                        <p className="mt-4 font-[family-name:var(--font-serif)] text-lg font-bold text-[#14533c]">
                          Los elfos están entregando tu carta...
                        </p>
                        <p className="mt-1 max-w-sm text-sm text-stone-700">
                          Santa la está leyendo entre nochebuenas y ponche para
                          prepararte una postal muy especial.
                        </p>
                      </div>
                    ) : postalActual ? (
                      <div className="postcard-border rounded-2xl p-3 shadow-xl shadow-stone-900/25">
                        <article className="correo-aereo-card relative overflow-hidden rounded-xl border-2 border-[#d99a26]/60">
                          {/* Encabezado súper colorido de Correo Aéreo Mexicano */}
                          <div className="bg-gradient-to-r from-[#b71c2b] via-[#c2185b] to-[#0e6f78] px-5 py-4 text-white sm:px-7">
                            <div className="flex flex-wrap items-center justify-between gap-4">
                              <div>
                                <p className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-black/15 px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.18em] text-amber-200">
                                  <span aria-hidden="true">🌺</span>
                                  Correo Aéreo · Polo Norte
                                  <span aria-hidden="true">✨</span>
                                </p>
                                <p className="mt-2 text-sm font-semibold text-amber-50 sm:text-base">
                                  Para:{" "}
                                  <span className="font-bold text-amber-300">
                                    {postalActual.nombre}
                                  </span>{" "}
                                  <span className="text-pink-100">
                                    ({postalActual.ciudad})
                                  </span>
                                </p>
                              </div>

                              <div className="flex items-center gap-3">
                                <div
                                  aria-hidden="true"
                                  className="hidden h-12 w-12 -rotate-12 items-center justify-center rounded-full border-2 border-dashed border-amber-200/85 bg-white/15 text-[9px] font-bold uppercase leading-tight text-amber-100 sm:flex sm:flex-col"
                                >
                                  <span>Polo</span>
                                  <span>Norte</span>
                                </div>
                                <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#c2185b] bg-gradient-to-br from-[#fff8eb] via-amber-50 to-pink-50 px-2 text-center shadow-md">
                                  <span aria-hidden="true" className="text-xs leading-none">
                                    🪅
                                  </span>
                                  <span className="mt-0.5 text-[10px] font-bold uppercase leading-tight text-[#b71c2b]">
                                    Sello
                                  </span>
                                  <span className="font-[family-name:var(--font-serif)] text-xs font-bold text-[#14533c]">
                                    25 DIC
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="sarape-stripe h-1.5 w-full" aria-hidden="true" />

                          <div className="p-5 sm:p-7">
                            {/* Escena animada de niños pegándole a la piñata */}
                            <div className="mb-5">
                              <EscenaNinosPinataSVG />
                            </div>

                            <div className="rounded-xl border-2 border-[#c2185b]/20 bg-white/85 p-4 shadow-xs sm:p-5">
                              <div className="whitespace-pre-line font-[family-name:var(--font-serif)] text-sm leading-7 text-stone-800 sm:text-base">
                                {postalActual.respuesta}
                              </div>
                            </div>

                            {postalActual.carta && (
                              <div className="mt-5 rounded-xl border-2 border-[#0e6f78]/30 bg-gradient-to-r from-cyan-50/90 via-amber-50/85 to-pink-50/90 p-3.5 text-xs text-stone-800 shadow-xs">
                                <span className="font-bold text-[#0e6f78]">
                                  💌 Tu carta enviada:
                                </span>{" "}
                                {postalActual.carta}
                              </div>
                            )}
                          </div>

                          <div className="sarape-stripe h-1.5 w-full" aria-hidden="true" />
                        </article>
                      </div>
                    ) : (
                      <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#0e6f78]/45 bg-gradient-to-b from-[#fffaf0] via-[#fff2f6] to-[#eef9f7] p-6 text-center sm:p-8">
                        <div className="mb-4 w-full max-w-md">
                          <EscenaNinosPinataSVG />
                        </div>
                        <div className="rounded-full border border-[#c2185b]/35 bg-[#c2185b]/12 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#9c1248]">
                          Correo Aéreo · Buzón listo para la posada
                        </div>
                        <h3 className="mt-3 font-[family-name:var(--font-serif)] text-xl font-bold text-[#14533c]">
                          Tu postal de Santa aparecerá aquí
                        </h3>
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-stone-700">
                          Llena el formulario de la izquierda con tu nombre, tu ciudad y
                          tu mensaje para recibir una respuesta colorida desde el Polo
                          Norte.
                        </p>
                      </div>
                    )
                  ) : cargandoRecientes ? (
                    <div className="flex min-h-[340px] items-center justify-center text-sm font-medium text-[#0e6f78]">
                      Cargando cartas recientes...
                    </div>
                  ) : cartasRecientes.length === 0 ? (
                    <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#d99a26]/65 bg-amber-50/70 p-8 text-center">
                      <PinataSVG className="mb-2 h-20 w-16 opacity-90" />
                      <p className="font-[family-name:var(--font-serif)] text-lg font-bold text-[#14533c]">
                        Aún no hay cartas en el buzón
                      </p>
                      <p className="mt-1 text-sm text-stone-700">
                        Sé la primera persona en enviar una carta al Polo Norte.
                      </p>
                    </div>
                  ) : (
                    <ul className="space-y-3">
                      {cartasRecientes.map((item, idx) => {
                        const bordes = [
                          "border-l-[#c2185b] border-pink-200 bg-pink-50/50",
                          "border-l-[#0e6f78] border-cyan-200 bg-cyan-50/45",
                          "border-l-[#d99a26] border-amber-200 bg-amber-50/55",
                          "border-l-[#14533c] border-emerald-200 bg-emerald-50/45",
                        ];
                        return (
                          <li
                            key={item.id}
                            className={`rounded-xl border border-l-4 p-4 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md ${bordes[idx % bordes.length]}`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-stone-900">
                                  {item.nombre}
                                </span>
                                <span className="rounded-full bg-[#14533c]/12 px-2.5 py-0.5 text-xs font-semibold text-[#14533c]">
                                  {item.ciudad}
                                </span>
                              </div>
                              <time
                                dateTime={item.createdAt}
                                className="text-xs font-medium text-stone-600"
                              >
                                {formatearFecha(item.createdAt)}
                              </time>
                            </div>

                            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-800">
                              {item.respuesta}
                            </p>

                            {(item.nivel_espiritu_navideno !== undefined ||
                              item.personalidad) && (
                              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                                {item.nivel_espiritu_navideno !== undefined && (
                                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/70 bg-amber-100/80 px-2.5 py-0.5 text-xs font-bold text-[#8a5b08]">
                                    <span aria-hidden="true">🎄</span>
                                    Espíritu navideño:{" "}
                                    {item.nivel_espiritu_navideno}/10
                                  </span>
                                )}
                                {item.personalidad && (
                                  <span className="inline-flex items-center rounded-full border border-[#0e6f78]/30 bg-cyan-50 px-2.5 py-0.5 text-xs font-semibold text-[#0b5259]">
                                    {item.personalidad}
                                  </span>
                                )}
                              </div>
                            )}

                            <div className="mt-3 flex justify-end">
                              <button
                                type="button"
                                onClick={() => {
                                  setPostalActual(item);
                                  setTabActiva("postal");
                                }}
                                className="rounded-full bg-[#c2185b]/12 px-3 py-1 text-xs font-bold text-[#a3144c] transition hover:bg-[#c2185b]/20"
                              >
                                Ver postal de Santa →
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>
              <div className="sarape-stripe h-1.5 w-full" aria-hidden="true" />
            </section>
          </div>
        </div>
      </main>

      <footer className="relative z-10 mt-6 border-t-2 border-amber-400/35 bg-[#091c15]/85 py-5 text-center text-xs text-amber-100/90">
        <div className="sarape-stripe mx-auto mb-3 h-1 w-40 rounded-full opacity-90" aria-hidden="true" />
        <p className="flex flex-wrap items-center justify-center gap-2 px-4">
          <span aria-hidden="true">🪅</span>
          Hecho con magia, ponche y alegría en el Taller de Santa · ¡Feliz Navidad y felices posadas!
          <span aria-hidden="true">🌺</span>
        </p>
      </footer>
    </div>
  );
}
