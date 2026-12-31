# Casavi Muebles: sitio web

Next.js (App Router), Tailwind CSS y TypeScript. Todas las páginas son estáticas.

## Publicar en Vercel

1. Entra a <https://vercel.com/new> con tu cuenta de GitHub.
2. En **Import Git Repository**, elige `Casavi-web`. Si no aparece, usa **Adjust GitHub App Permissions** y dale acceso.
3. No cambies nada de la configuración: Vercel detecta Next.js.
4. En **Environment Variables**, agrega tus datos de contacto (tabla de abajo).
5. Pulsa **Deploy**. Desde entonces, cada cambio en la rama principal se publica solo.

| Variable | Ejemplo | Para qué |
| --- | --- | --- |
| `NEXT_PUBLIC_WHATSAPP` | 10 dígitos | Activa los botones y el formulario de cotización |
| `NEXT_PUBLIC_INSTAGRAM` | usuario sin @ | Enlace a Instagram |
| `NEXT_PUBLIC_DIRECCION`, `NEXT_PUBLIC_CIUDAD`, `NEXT_PUBLIC_ESTADO` | calle, ciudad, estado | Dirección, mapa y datos para Google |
| `NEXT_PUBLIC_SITE_URL` | `https://www.tudominio.com` | Solo con dominio propio |

El WhatsApp y el Instagram actuales ya están en `src/config/site.ts`; las variables solo hacen falta para cambiarlos.

Si cambias una variable después de publicar, ve a **Deployments → Redeploy** para que se aplique.

## Qué editar

- **Salas (textos, precios, medidas):** `src/data/salas.ts`
- **Comedores (textos, precios, medidas, enchapados):** `src/data/comedores.ts`; sus fotos son verticales 4:5
- **Comisiones por pago con tarjeta:** `src/config/comisiones.ts` (los porcentajes están al inicio)
- **Asesor de Decoración:** preguntas y colores en `src/asesor/preguntas.ts`; reglas en `src/asesor/reglas.ts`; estilos de cada mueble en `estilos`, dentro de `src/data/`. Para conectar IA o n8n, `src/asesor/recomendar.ts`
- **Testimonios:** `src/data/testimonios.ts` (instrucciones al inicio; sin testimonios, la sección no aparece)
- **Colores de tela:** `src/data/telas.ts` (fotos simuladas en `src/assets/colores/`)
- **Fotos:** reemplaza los archivos de `src/assets/` con el mismo nombre (horizontales 3:2, de preferencia 1600 px de ancho o más).
- **Imagen al compartir en redes:** `src/app/opengraph-image.jpg` (1200 × 630)
- **Horario:** `src/components/horario.tsx`, y `openingHours` en `src/app/page.tsx`

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck && npm run build
```
