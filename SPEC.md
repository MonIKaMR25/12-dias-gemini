# SPEC — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web navideña interactiva donde las personas pueden escribir una carta a Santa Claus indicando su nombre, su ciudad y su mensaje, y recibir al instante una respuesta cálida en formato de postal del Polo Norte. Además, permite consultar las cartas enviadas recientemente desde un buzón compartido.

La aplicación está diseñada desde cero para ejecutarse de forma sencilla en entorno local y desplegarse como contenedor en **Google Cloud Run**.

---

## 2. Stack técnico

- **Framework:** Next.js 15 (`App Router`, `output: "standalone"`)
- **Lenguaje:** TypeScript (`strict: true`)
- **UI y estilos:** React 19 + Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Backend:** Next.js Route Handlers (`src/app/api/carta/route.ts`)
- **Contenedor y despliegue:** Docker multi-etapa (`node:22-alpine`), puerto `8080`, `HOSTNAME="0.0.0.0"` para Google Cloud Run

---

## 3. Funcionalidades

### Formulario de envío (`src/app/page.tsx`)
- Panel izquierdo con diseño responsivo y alto contraste.
- Tres campos obligatorios:
  - **Tu nombre**
  - **Tu ciudad**
  - **Tu carta para Santa** (con contador en vivo y límite máximo de `500` caracteres)
- **Chips de sugerencias rápidas** para rellenar la carta con un clic (*Agradecer por el año*, *Deseo navideño*, *Saludo a Rodolfo*, *Regalo creativo*).
- Botón **"Enviar carta al Polo Norte"** con estado de carga visible: `"Los elfos están entregando tu carta..."`.
- Validación de campos vacíos y longitud tanto en el cliente como en el servidor (`POST /api/carta`).

### Postal de Santa
- Panel derecho con el **Buzón Postal Navideño** y la pestaña **"Postal de Santa"**.
- Muestra la respuesta generada por Santa en formato de postal aérea del Polo Norte, con borde festivo, sello postal (`25 DIC`), destinatario (`nombre` y `ciudad`), cuerpo de la respuesta y un resumen de la carta enviada.
- Las respuestas se generan mediante `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts`, eligiendo entre plantillas cálidas en español que agradecen la carta y mencionan a los elfos, a Rodolfo o al trineo.

### Cartas recientes
- Pestaña **"Cartas recientes"** en el buzón postal.
- Consulta `GET /api/carta` al cargar la página y se actualiza automáticamente al enviar una nueva carta.
- Lista cada carta con el nombre del remitente, su ciudad, la fecha/hora de envío, el texto de la carta y un enlace **"Ver postal de Santa →"** para abrir su respuesta en la pestaña principal.

---

## 4. Estructura de archivos

```text
correspondencia-santa/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── carta/
│   │   │       └── route.ts      # Endpoints GET y POST /api/carta
│   │   ├── globals.css           # Estilos base y borde de postal navideña
│   │   ├── layout.tsx            # Layout raíz, metadatos y tipografía del sistema
│   │   └── page.tsx              # Interfaz principal en dos paneles
│   └── lib/
│       └── santa.ts              # Plantillas de Santa (generarRespuesta) y store en memoria
├── .dockerignore                 # Exclusiones para build de Docker
├── .gcloudignore                 # Exclusiones para despliegue con gcloud
├── .gitignore                    # Exclusiones estándar de Next.js y archivos .env*
├── Dockerfile                    # Build multi-etapa para Cloud Run (puerto 8080)
├── next.config.ts                # Configuración de Next.js con output: "standalone"
├── package.json                  # Dependencias y scripts (dev, build, start, lint)
├── postcss.config.mjs            # Configuración de Tailwind CSS v4
├── SPEC.md                       # Especificación técnica del proyecto
└── tsconfig.json                 # Configuración de TypeScript
```

---

## 5. Cómo correr en local

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

3. **Probar el build de producción (`standalone`):**
   ```bash
   npm run build
   node .next/standalone/server.js
   ```
   *(Por defecto Next.js escucha en el puerto `3000`, o en el puerto definido en la variable de entorno `PORT`.)*

---

## 6. Cómo desplegar en Cloud Run

El proyecto incluye `output: "standalone"` en `next.config.ts`, un `Dockerfile` multi-etapa configurado en `0.0.0.0:8080`, `.dockerignore` y `.gcloudignore`.

1. **Autenticarse e inicializar proyecto en Google Cloud (si aún no se ha hecho):**
   ```bash
   gcloud auth login
   gcloud config set project TU_PROJECT_ID
   ```

2. **Habilitar los servicios necesarios (primera vez):**
   ```bash
   gcloud services enable run.googleapis.com cloudbuild.googleapis.com
   ```

3. **Desplegar directamente desde el código fuente en Cloud Run:**
   ```bash
   gcloud run deploy correspondencia-santa \
     --source . \
     --region us-central1 \
     --allow-unauthenticated \
     --port 8080
   ```

Al finalizar, `gcloud` entregará la URL pública HTTPS del servicio desplegado.

---

## 7. Decisiones tomadas

- **Respuestas prediseñadas por ahora:** la función `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts` usa plantillas en español en lugar de llamar a un modelo de IA externo. Se definió como función `async` aislada para poder sustituirla por un modelo generativo sin modificar los endpoints ni el frontend.
- **Cartas guardadas en memoria:** el historial de cartas recientes se almacena en memoria del servidor (`globalThis.__santaCartasRecientes`, con un tope de 50 registros) para evitar dependencias de base de datos en esta primera versión. Al reiniciar el servidor o escalar instancias en Cloud Run, la lista se reinicia.
- **Fuentes del sistema en lugar de Google Fonts:** en `src/app/layout.tsx` y `src/app/globals.css` se usan fuentes del sistema (`--font-sans` y `--font-serif`) para garantizar que `npm run build` y los builds en Docker funcionen sin requerir acceso de red a `fonts.googleapis.com`.
- **Modo `standalone` y usuario no root en Docker:** `next.config.ts` usa `output: "standalone"` y el `Dockerfile` copia únicamente los artefactos mínimos bajo el usuario `nextjs`, reduciendo el tamaño de la imagen en Cloud Run.

---

## 8. Pendientes

- **Conectar un modelo de IA para que Santa responda:** reemplazar la selección de plantillas en `generarRespuesta` (`src/lib/santa.ts`) por una llamada a la API de Gemini (u otro LLM) usando variables de entorno seguras para la clave/credenciales.
- **Guardar las cartas de forma permanente:** migrar el almacenamiento en memoria hacia una base de datos persistente (por ejemplo, Cloud Firestore o Cloud SQL) para conservar las cartas entre reinicios y entre múltiples instancias de Cloud Run.
- **Moderación y control de abuso:** añadir filtros de contenido y límites de tasa (*rate limiting*) antes de abrir el envío con IA al público general.
