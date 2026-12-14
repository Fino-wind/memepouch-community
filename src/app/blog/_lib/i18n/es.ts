import type { LocalizedGuideData } from "../../_components/LocalizedGuideView";
import type { CashCowSlug } from "./hreflang";

export const ES_GUIDES: Record<CashCowSlug, LocalizedGuideData> = {
  "save-tiktok-gifs-to-imessage": {
    slug: "save-tiktok-gifs-to-imessage",
    href: "/blog/es/save-tiktok-gifs-to-imessage",
    lang: "es",
    homeLabel: "Inicio",
    guidesLabel: "Guías",
    breadcrumbLabel: "Stickers de TikTok en iMessage",
    updatedLabel: "Actualizado el 2026-12-03",
    updatedDate: "2026-12-03",
    publishedDate: "2026-12-03",
    h1: "Cómo guardar stickers y GIFs de TikTok en iMessage (iPhone, 2026)",
    headlineLd: "Cómo pasar y guardar stickers y GIFs de TikTok en iMessage en iPhone",
    descriptionLd:
      "Guía paso a paso para guardar stickers de comentarios y GIFs de TikTok en iMessage sin recorte automático ni marca de agua usando MemePouch en iPhone.",
    imagePath: "/img/full-meme.webp",
    directAnswerBadge: "Respuesta rápida / En 10 segundos",
    directAnswerLead:
      "TikTok no tiene botón para enviar stickers a iMessage y el creador nativo de Apple recorta el texto del meme y rechaza videos normales. La forma más rápida de guardar stickers y GIFs de TikTok en tu teclado de iMessage es con MemePouch:",
    directAnswerBullets: [
      {
        label: "Sticker estático de comentarios de TikTok",
        text: "Haz una captura de pantalla → toca la miniatura → recorta el sticker → Compartir → MemePouch → Eliminar captura. Queda entero en iMessage sin llenar tu carrete.",
      },
      {
        label: "Sticker animado o GIF de TikTok sin marca de agua",
        text: "Graba la pantalla unos segundos → abre el clip en Fotos → Compartir → MemePouch → recorta hasta 10s con Smart Loop (hasta 50 fps) y envíalo siempre desde tu teclado de iMessage.",
      },
    ],
    ctaPrimary: "Descargar MemePouch — Prueba gratis",
    ctaMeta: "iPhone y iPad · iOS 16+ · Sin marca de agua · Sin recorte automático",
    stepsHeading: "Paso a paso: pasar stickers de TikTok a iMessage",
    steps: [
      {
        name: "Captura el sticker o graba el clip animado",
        text: "Para un meme fijo en los comentarios de TikTok, haz una captura (botón lateral + subir volumen) y recórtalo desde la vista previa. Si el sticker se mueve, usa Grabación de pantalla en el Centro de control para evitar la marca de agua de TikTok.",
      },
      {
        name: "Compártelo directamente con MemePouch",
        text: "Toca el botón Compartir y elige MemePouch. Las capturas entran al instante sin pasar por tu galería si eliges Eliminar captura; los videos se abren directo en el editor de GIF.",
      },
      {
        name: "Ajusta el bucle hasta 50 fps (solo GIFs)",
        text: "Selecciona hasta 10 segundos (2–4 segundos es lo más ágil). Deja activado Smart Loop para que MemePouch alinee el inicio y el final automáticamente sin cortes bruscos y sin marca de agua.",
      },
      {
        name: "Envíalo en un toque dentro de iMessage",
        text: "Abre cualquier chat en Mensajes, toca MemePouch en la barra de apps y pulsa tu sticker. El teclado se cierra solo para enviar. Además puedes exportar packs a WhatsApp gratis cuando quieras.",
      },
    ],
    whyHeading: "Por qué el método nativo de iPhone falla con los memes de TikTok",
    whyParagraphs: [
      "Al mantener pulsada una imagen en Fotos de Apple, iOS ejecuta siempre un recorte automático de sujeto (VisionKit) que no se puede desactivar: borra los subtítulos, los bordes del comentario y el contexto que hace gracioso al meme.",
      "Además, Apple solo convierte Live Photos en stickers animados, no videos ni grabaciones de pantalla. MemePouch conserva la imagen completa, codifica GIFs hasta 50 fps ajustados automáticamente por debajo del límite de 10 MB de iMessage, e incluye búsqueda AI 100% sin conexión.",
    ],
    checkerPromo: "¿Quieres comprobar si un GIF o PNG cumple los límites de 500 KB / 10 MB de iMessage?",
    checkerLinkLabel: "Usa nuestro verificador gratuito en el navegador",
    faqHeading: "Preguntas frecuentes",
    faqs: [
      {
        q: "¿Cómo guardar stickers de comentarios de TikTok sin llenar mi carrete de capturas?",
        a: "Toca la miniatura flotante justo al hacer la captura, recorta el sticker, pulsa Compartir → MemePouch y después Listo → Eliminar captura. El sticker queda guardado en iMessage y la captura nunca se guarda en Fotos.",
      },
      {
        q: "¿Puedo pasar esos mismos stickers a WhatsApp?",
        a: "Sí. MemePouch está diseñado primero para iMessage, pero incluye exportación gratuita a packs de WhatsApp (de 3 a 30 stickers estáticos o animados sin marca de agua).",
      },
      {
        q: "¿MemePouch es gratis o requiere suscripción?",
        a: "Es gratis para probar, sin anuncios ni marcas de agua. Para una biblioteca ilimitada puedes elegir un desbloqueo de pago único o una suscripción mensual/anual — ambas desbloquean exactamente la misma app.",
      },
    ],
    bottomTitle: "Ten todos tus stickers de TikTok listos en iMessage.",
    bottomSubtitle: "Prueba gratis en iPhone · Sin anuncios · Pago único o suscripción",
    bottomCta: "Descargar MemePouch",
  },

  "save-stickers-to-camera-roll": {
    slug: "save-stickers-to-camera-roll",
    href: "/blog/es/save-stickers-to-camera-roll",
    lang: "es",
    homeLabel: "Inicio",
    guidesLabel: "Guías",
    breadcrumbLabel: "Guardar stickers en el carrete",
    updatedLabel: "Actualizado el 2026-12-03",
    updatedDate: "2026-12-03",
    publishedDate: "2026-12-03",
    h1: "Cómo guardar stickers de TikTok en el carrete del iPhone (Fotos y GIF)",
    headlineLd: "Cómo guardar stickers y GIFs de TikTok en el carrete del iPhone (2026)",
    descriptionLd:
      "TikTok no permite descargar stickers al carrete. Aprende a guardar stickers fijos y GIFs animados en tu galería del iPhone sin marca de agua y en calidad completa.",
    imagePath: "/img/full-meme.webp",
    directAnswerBadge: "Respuesta rápida / Fotos fijas vs GIFs reales",
    directAnswerLead:
      "TikTok no incluye botón para guardar stickers de comentarios en la galería. Una captura congela los GIFs y una grabación guarda un video .MOV pesado. Con MemePouch puedes guardar tanto imágenes limpias como archivos GIF reales en tu carrete (y tenerlos listos en iMessage):",
    directAnswerBullets: [
      {
        label: "Sticker estático",
        text: "Haz captura → recorta el cuadro → Compartir → MemePouch (y si además lo quieres en Fotos, mantén pulsado en MemePouch → Guardar en Fotos).",
      },
      {
        label: "Sticker animado (GIF real en el carrete)",
        text: "Graba la pantalla del sticker en TikTok → Compartir → MemePouch → conviértelo en GIF en bucle hasta 50 fps → mantén pulsado → Guardar en Fotos para tener un archivo .GIF real en tu carrete.",
      },
    ],
    ctaPrimary: "Descargar MemePouch gratis",
    ctaMeta: "Exporta GIFs reales al carrete · Sin marca de agua · iOS 16+",
    stepsHeading: "Cómo guardar stickers animados de TikTok en Fotos",
    steps: [
      {
        name: "Graba la pantalla del sticker en TikTok",
        text: "Abre el comentario con el sticker animado y activa Grabación de pantalla desde el Centro de control durante 3–5 segundos. Si quieres encuadrarlo limpio, recorta el video rápido en la app Fotos.",
      },
      {
        name: "Convierte el clip en un GIF real con MemePouch",
        text: "Toca Compartir → MemePouch desde Fotos. Selecciona hasta 10 segundos y deja Smart Loop activo para obtener un bucle fluido sin saltos ni marca de agua.",
      },
      {
        name: "Exporta el archivo GIF al carrete del iPhone",
        text: "Dentro de MemePouch, mantén pulsado el GIF creado y toca Guardar en Fotos (Save to Photos). Ahora tienes un archivo GIF animado real en tu galería para usar en Instagram, Discord, X o cualquier app.",
      },
    ],
    whyHeading: "Por qué guardar tus memes en un baúl privado además del carrete",
    whyParagraphs: [
      "Guardar cientos de memes sueltos en la galería termina mezclándolos con tus fotos personales y te obliga a desplazarte durante minutos en medio de un chat.",
      "Con MemePouch mantienes tus stickers separados del carrete, organizados en hasta 30 categorías y con búsqueda AI 100% offline — y puedes exportar cualquier imagen o GIF de vuelta a Fotos en un toque siempre que lo necesites.",
    ],
    checkerPromo: "¿Quieres verificar el tamaño, los FPS y el bucle real de tu archivo GIF?",
    checkerLinkLabel: "Probar el analizador gratuito de GIFs",
    faqHeading: "Preguntas frecuentes",
    faqs: [
      {
        q: "¿Cómo guardar un sticker que me envió un amigo por iMessage en mi carrete?",
        a: "El botón Guardar de Apple se queda bloqueado con stickers de terceros o animados. Abre MemePouch en la barra de iMessage, mantén pulsado el sticker del chat y arrástralo hacia la cuadrícula de MemePouch; luego mantén pulsado en la app y toca Guardar en Fotos.",
      },
      {
        q: "¿Funciona también con stickers de Instagram, X o Discord?",
        a: "Sí. El mismo flujo de captura o grabación de pantalla + Compartir → MemePouch funciona para cualquier app del iPhone sin depender de páginas web dudosas.",
      },
    ],
    bottomTitle: "Guarda GIFs reales en tu carrete y úsalos al instante en iMessage.",
    bottomSubtitle: "Prueba gratis · Sin anuncios · Pago único o suscripción",
    bottomCta: "Descargar MemePouch",
  },

  "trim-video-into-looping-gif-sticker": {
    slug: "trim-video-into-looping-gif-sticker",
    href: "/blog/es/trim-video-into-looping-gif-sticker",
    lang: "es",
    homeLabel: "Inicio",
    guidesLabel: "Guías",
    breadcrumbLabel: "Video a GIF sin marca de agua",
    updatedLabel: "Actualizado el 2026-12-03",
    updatedDate: "2026-12-03",
    publishedDate: "2026-12-03",
    h1: "Convertir video a GIF en iPhone sin marca de agua (hasta 50 fps)",
    headlineLd: "Cómo convertir un video o grabación de pantalla a GIF en iPhone sin marca de agua",
    descriptionLd:
      "Convierte cualquier video, Live Photo o grabación de pantalla en un GIF en bucle fluido de hasta 50 fps en iPhone sin marca de agua y listo para iMessage o Fotos.",
    imagePath: "/img/video-trim-gif.webp",
    directAnswerBadge: "Respuesta rápida / GIF fluido hasta 50 fps",
    directAnswerLead:
      "Los Atajos de Apple no igualan el punto de bucle y los convertidores web suben tus videos privados a servidores externos. Con MemePouch en iPhone conviertes cualquier video o grabación en un GIF fluido 100% en tu dispositivo, hasta 50 fps y sin marca de agua:",
    directAnswerBullets: [
      {
        label: "Smart Loop automático",
        text: "Compara fotogramas con hash perceptual (dHash) para encontrar la unión más limpia sin salto brusco, con modo Boomerang automático si el clip no tiene bucle natural.",
      },
      {
        label: "Tamaño exacto para iMessage",
        text: "Escalera automática de 7 niveles (de 50 fps / 600 px a 10 fps / 200 px) para ofrecer la máxima nitidez por debajo del límite de 10 MB de iMessage.",
      },
    ],
    ctaPrimary: "Convertir video a GIF — Prueba gratis",
    ctaMeta: "100% en tu iPhone · Hasta 50 fps · Sin marca de agua",
    stepsHeading: "Cómo hacer un GIF en bucle perfecto en iPhone",
    steps: [
      {
        name: "Importa el video o compártelo desde Fotos",
        text: "Abre MemePouch y elige un video o Live Photo (o toca Compartir → MemePouch directo desde Fotos). Carga videos HEVC de forma nativa sin esperas largas de transcodificación.",
      },
      {
        name: "Recorta el momento exacto (hasta 10 segundos)",
        text: "Arrastra los controles de inicio y fin para elegir el fragmento ideal (2–4 segundos funcionan mejor para reacciones) o pulsa Usar clip completo si ya es corto.",
      },
      {
        name: "Elige Smart Loop, Boomerang o Normal",
        text: "Smart Loop viene activado por defecto para lograr una transición suave. Si el movimiento es un gesto único, prueba Boomerang para reproducirlo hacia adelante y atrás.",
      },
      {
        name: "Envíalo en iMessage o guárdalo en Fotos",
        text: "Pulsa Crear sticker GIF. Queda disponible al instante en tu teclado de iMessage y también puedes mantenerlo pulsado para guardarlo como GIF real en tu carrete.",
      },
    ],
    whyHeading: "Por qué el procesamiento local supera a los convertidores web",
    whyParagraphs: [
      "Las páginas web de video a GIF exigen subir grabaciones privadas a la nube o fallan en Safari móvil cuando el archivo es pesado. Además, al terminar tienes que descargar el archivo y buscarlo manualmente en Fotos.",
      "MemePouch ejecuta toda la codificación localmente en tu iPhone (sin ningún servidor propio recibiendo tus clips), soporta Live Photos y videos HEVC, y guarda el resultado directamente en tu teclado de iMessage con búsqueda AI offline.",
    ],
    checkerPromo: "¿Quieres medir los FPS reales y el tamaño exacto de un GIF que ya creaste?",
    checkerLinkLabel: "Abrir el verificador gratuito de FPS y tamaño",
    faqHeading: "Preguntas frecuentes",
    faqs: [
      {
        q: "¿Por qué 50 fps es el máximo para un GIF?",
        a: "El formato GIF guarda el retraso entre fotogramas en centésimas de segundo y los navegadores e iOS usan 20 ms como mínimo fiable, lo que equivale exactamente a 50 fps.",
      },
      {
        q: "¿MemePouch añade marca de agua en la prueba gratuita?",
        a: "Nunca. Todos los GIFs y stickers exportados salen 100% libres de marcas de agua y sin anuncios.",
      },
    ],
    bottomTitle: "Crea GIFs a 50 fps sin marca de agua directo en tu iPhone.",
    bottomSubtitle: "Prueba gratis · Procesamiento 100% local · Pago único o suscripción",
    bottomCta: "Descargar MemePouch",
  },
};
