# AGROSOYA Premium Next.js

Este paquete es la version de codigo alineada con el documento de Etapa 1/Etapa 2.

No es solo una pagina estatica: incluye estructura real de aplicacion, componentes, API, validacion, calculadora, trazabilidad, preview de panel administrativo y SQL base para Supabase con RLS.

## Que incluye

- Next.js + TypeScript + Tailwind.
- Home premium con hero agricola, productos, calidad, trazabilidad y cotizador.
- Calculadora mayorista con rango referencial y WhatsApp precargado.
- API `POST /api/quotes` para registrar cotizaciones.
- API `GET /api/traceability/[code]` para fichas publicas de lote.
- Configuracion central en `config/client.ts`.
- SQL de Supabase en `supabase/migrations/001_initial.sql`.
- RLS por roles: admin, editor y ventas.
- Imagen hero en `public/images/hero-soya-santa-cruz.png`.

## Como usar en local

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Como subir a GitHub

Sube toda esta carpeta al repositorio, no solo un archivo.

Archivos clave:

- `package.json`
- `app/page.tsx`
- `app/api/quotes/route.ts`
- `components/`
- `lib/`
- `config/client.ts`
- `supabase/migrations/001_initial.sql`
- `public/images/hero-soya-santa-cruz.png`

## Variables

Copia `.env.example` a `.env.local` y completa los datos reales:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_WHATSAPP_NUMBER=
```

## Pendientes antes de produccion

- Cambiar AGROSOYA por el nombre real de la finca.
- Cambiar telefono, correo, direccion y dominio.
- Confirmar precios referenciales por producto.
- Conectar Supabase real.
- Activar WhatsApp Business Cloud API o proveedor BSP.
- Agregar login real del panel administrativo.
- Cargar certificados reales antes de publicar claims de calidad.

Importante: el copy evita prometer "organico" o "no transgenico" porque el documento advierte que eso solo debe decirse si hay certificacion real.
