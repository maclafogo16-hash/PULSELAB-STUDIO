# Pulse Lab Studio — Landing Page

Landing page de generación de leads para **Pulse Lab Studio**, un estudio de fitness ficticio con base en Sydney, Australia. Ofrece una guía gratuita ("Beginner's Strength Training Guide") a cambio del email del visitante.

Construida en **HTML, CSS y JavaScript puros** — sin frameworks ni dependencias de build.

## Estructura del repositorio

```
pulse-lab-studio/
├── index.html      # Estructura y contenido (semántico)
├── style.css       # Diseño, tema oscuro + acento neón, responsive
├── script.js       # Nav sticky, animaciones on-scroll, validación del formulario
└── README.md
```

## Cómo usarlo

1. Clona o descarga este repositorio.
2. Abre `index.html` directamente en el navegador, o sírvelo con cualquier servidor estático (Live Server, `npx serve`, GitHub Pages, Netlify, Vercel, etc.).
3. No requiere build ni `npm install`.

## Meta Pixel

En `index.html`, dentro de `<head>`, verás:

```html
<!-- META PIXEL GOES HERE -->
```

Pega ahí tu snippet real del Meta Pixel (base code de Facebook/Meta Events Manager). El formulario ya está preparado: si `fbq` existe en la página, al enviarse el formulario se dispara automáticamente el evento estándar `Lead`, listo para verificarse con **Meta Pixel Helper**.

## Conectar el formulario a un proveedor real

Ahora mismo el formulario valida los campos, muestra un estado de éxito y registra el lead en la consola (`console.log`) — no envía datos a ningún servidor todavía. Para producción, sustituye el bloque marcado como *"Lead capture hook"* en `script.js` por una llamada `fetch()` a tu proveedor de email/CRM (Mailchimp, ActiveCampaign, HubSpot, Klaviyo, un backend propio, etc.) para entregar el eBook y guardar el lead.

## Publicar en GitHub

```bash
git init
git add .
git commit -m "Initial commit: Pulse Lab Studio landing page"
git branch -M main
git remote add origin <URL_DE_TU_REPO>
git push -u origin main
```

Para GitHub Pages: Settings → Pages → Deploy from branch → `main` / `/ (root)`.

## Notas de diseño

- **Tipografías:** Montserrat (headings) + Open Sans (body), vía Google Fonts.
- **Iconos:** Font Awesome (CDN).
- **Paleta:** fondo `#111111`, superficies `#1F1F1F`, acento neón `#D7FF1F`.
- **Elemento de firma:** una línea de "pulso" (EKG) en SVG, animada al hacer scroll, que refuerza el nombre de la marca ("Pulse") y se usa como separador entre secciones.
- Imágenes de stock (Unsplash) usadas como placeholders de fotografía profesional — reemplázalas por fotos propias de la marca antes de producción.
- Animaciones respetan `prefers-reduced-motion`.
