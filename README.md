# EternalSuli

**La IA que usamos. Cómo jugamos.**

Blog personal de Jesús, conocido como EternalSuli. Aquí sigo la actualidad de la inteligencia artificial en español, pruebo herramientas con tareas reales y escribo sobre a qué jugamos, cómo lo hacemos y por qué volvemos a ciertos videojuegos.

El proyecto utiliza **Astro 6**, **TypeScript** y **Tabler Icons**. Astro genera páginas estáticas en `dist/` a partir de las publicaciones del repositorio. La web arranca en modo oscuro, recuerda el tema que elija el lector y respeta su preferencia de movimiento reducido.

## Qué hay en el blog

| Ruta | Contenido |
| --- | --- |
| `/` | Presentación, enlace al portfolio y las siete publicaciones más recientes entre Noticias y Artículos. |
| `/noticias/` | Archivo de actualidad sobre inteligencia artificial, con hasta siete noticias por página. |
| `/articulos/` | Archivo de pruebas y reflexiones sobre IA, software y videojuegos, con hasta siete artículos por página. |
| `/youtube/` | Página en construcción con acceso al canal. |

Cada publicación se lee en su propia página del blog. Los archivos ordenan las entradas por fecha y muestran la paginación cuando hay más de siete.

## Ejecutar en local

Necesitas **Node.js 22.12 o posterior** y **npm**. Desde la raíz del proyecto, instala las dependencias y arranca Astro:

```bash
npm ci
npm run dev
```

Abre la URL que indique Astro, normalmente `http://localhost:4321/`. Para comprobar la versión que se desplegaría:

```bash
npm run build
npm run preview
```

## Dónde editar cada parte

| Archivo o carpeta | Qué contiene |
| --- | --- |
| [`src/pages/index.astro`](src/pages/index.astro) | Portada, presentación y listado de últimas publicaciones. |
| [`src/content.ts`](src/content.ts) | Metadatos de las entradas, límite por página y enlaces a redes, portfolio y repositorio. |
| [`src/pages/noticias/`](src/pages/noticias/) y [`src/pages/articulos/`](src/pages/articulos/) | Texto completo de cada publicación. |
| [`src/pages/[section]/[...page].astro`](src/pages/%5Bsection%5D/%5B...page%5D.astro) | Archivos de Noticias y Artículos y su paginación. |
| [`src/layouts/`](src/layouts/) | Navegación, tema, pie de página y diseño de lectura. |
| [`src/components/`](src/components/) | Tarjetas y listados de publicaciones. |
| [`src/pages/youtube.astro`](src/pages/youtube.astro) | Página del canal. |
| [`public/images/`](public/images/) | Portadas, miniaturas y avatar. |

## Añadir una publicación

1. Guarda la miniatura en `public/images/` con un nombre descriptivo.
2. Declara y exporta la entrada en `src/content.ts`. Indica la sección, el título, la URL, el resumen, la portada, la fecha (`AAAA-MM-DD`) y la firma. Usa `base` para construir la URL interna y escribe la portada como `images/nombre.jpg`.
3. Añade la entrada a `news` o `articles`. Crea la página `.astro` correspondiente en `src/pages/noticias/` o `src/pages/articulos/`, con el mismo nombre que figura en la URL. Usa `ArticleLayout` y pasa la entrada, el resumen y las dimensiones reales de la portada.
4. Escribe el texto en español, con apartados breves. Para las noticias, contrasta la fuente original, comprueba qué cambia para el lector y enlaza el anuncio o documento oficial. Usa como referencia la [noticia sobre WhatsApp](src/pages/noticias/asistentes-ia-whatsapp.astro).
5. Ejecuta `npm run build` y revisa la página de lectura, la tarjeta en Inicio y su archivo. El listado y la paginación se generan al compilar.

## Revisión y despliegue previsto

El dominio elegido para el blog es **`eternalsuli.es`**. El despliegue previsto usa **Cloudflare Workers con Static Assets**, sirviendo únicamente la carpeta `dist/`. La versión fuente se gestiona en GitHub. [Guía de Astro en Cloudflare](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/#if-you-have-a-static-site)

Para revisar una publicación, se puede preparar en una rama y abrir un *pull request*. Dot puede ayudar a investigar y redactar, y Codex puede preparar el cambio para revisión cuando se configure el acceso al repositorio. El flujo previsto de GitHub Actions compilará y desplegará el blog cuando se fusione a `main`, una vez conectados el dominio y Cloudflare. [Dot y Codex Cloud](https://learn.chatgpt.com/docs/dots/tasks-and-memory) · [Despliegue con GitHub Actions](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/)
