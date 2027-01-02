export const sectionTitles = { noticias: 'Noticias', articulos: 'Artículos' } as const;
export type Section = keyof typeof sectionTitles;

export interface Entry {
  section: Section;
  title: string;
  url: string;
  summary?: string;
  cover?: string;
  date?: string;
  credit: string;
}

export const name = 'EternalSuli';
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const profileImage = `${base}images/perfil-eternalsuli.jpg`;
export const entriesPerPage = 7;

const dateFormatter = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeZone: 'UTC' });

export const formatDate = (date: string) => dateFormatter.format(new Date(date));

export const whatsappNews = {
  section: 'noticias',
  title: '¿Podrás elegir qué IA usas en WhatsApp?',
  url: `${base}noticias/asistentes-ia-whatsapp/`,
  summary: 'Meta acaba de lanzar Muse en España. Mientras tanto, el regulador británico estudia si WhatsApp debería volver a dar acceso a asistentes de IA rivales.',
  cover: 'images/whatsapp-ia.jpg',
  date: '2026-12-09',
  credit: 'EternalSuli',
} satisfies Entry;

export const geminiWorkspaceNews = {
  section: 'noticias',
  title: 'Google lleva su agente Gemini a Workspace y le abre la puerta a Claude',
  url: `${base}noticias/gemini-agente-workspace-claude/`,
  summary: 'El despliegue para empresas lleva a Gemini a Gmail, Docs y Chat. Google ya permite habilitar Claude y prevé incorporar modelos de OpenAI en fase de prueba.',
  cover: 'images/gemini-agente-workspace-claude.jpg',
  date: '2026-12-10',
  credit: 'EternalSuli',
} satisfies Entry;

export const claudeDuetNews = {
  section: 'noticias',
  title: "Claude Duet sale de pruebas, pero todavía no llega a España",
  url: `${base}noticias/claude-duet-disponibilidad-espana/`,
  summary: "El asistente de Anthropic revisa el correo y adelanta tareas incluso con el ordenador apagado.",
  cover: 'images/claude-duet-disponibilidad-espana.jpg',
  date: '2026-12-11',
  credit: 'EternalSuli',
} satisfies Entry;

export const gptAstraNews = {
  section: 'noticias',
  title: "GPT-6.3 Astra ya puede analizar lo que se ve y se oye en un vídeo",
  url: `${base}noticias/gpt-6-3-astra-audio-video/`,
  summary: "OpenAI estrena un modelo que combina imagen y sonido y puede dedicar horas a un encargo.",
  cover: 'images/gpt-6-3-astra-audio-video.jpg',
  date: '2026-12-12',
  credit: 'EternalSuli',
} satisfies Entry;

export const openaiMathNews = {
  section: 'noticias',
  title: "OpenAI publica 12 manuscritos matemáticos generados con IA",
  url: `${base}noticias/openai-manuscritos-matematicos-riemann/`,
  summary: "Dos comprobaciones externas revisan la prueba formal de Riemann extendida.",
  cover: 'images/openai-manuscritos-matematicos-riemann.jpg',
  date: '2026-12-13',
  credit: 'EternalSuli',
} satisfies Entry;

export const koreaAIForAllNews = {
  section: 'noticias',
  title: "Corea del Sur presenta una IA gratuita que se puede usar por teléfono",
  url: `${base}noticias/corea-sur-ia-para-todos/`,
  summary: "Tres asistentes con respaldo público llegan el 15 de diciembre por teléfono, mensajería y televisión.",
  cover: 'images/corea-sur-ia-para-todos.jpg',
  date: '2026-12-14',
  credit: 'EternalSuli',
} satisfies Entry;

export const skydiveNews = {
  section: 'noticias',
  title: "ChatGPT estrena Skydive para manejar el Mac por voz",
  url: `${base}noticias/skydive-chatgpt-mac-voz/`,
  summary: "La herramienta ve la pantalla en directo y puede hacer clic mientras le hablas. En España llega a Business Premium.",
  cover: 'images/skydive-chatgpt-mac-voz.jpg',
  date: '2026-12-15',
  credit: 'EternalSuli',
} satisfies Entry;

export const lyriaNews = {
  section: 'noticias',
  title: "Google lanza Lyria 4: una IA para crear y retocar canciones por partes",
  url: `${base}noticias/lyria-4-google-musica-edicion/`,
  summary: "El modelo llega a Flow Music y permite usar una grabación propia y cambiar partes de una canción sin generarla de nuevo.",
  cover: 'images/lyria-4-google-musica-edicion.jpg',
  date: '2026-12-16',
  credit: 'EternalSuli',
} satisfies Entry;

export const duplexNews = {
  section: 'noticias',
  title: "Google presenta un Gemini que escucha y ve mientras te responde",
  url: `${base}noticias/gemini-live-duplex-voz-video/`,
  summary: "Gemini Live Duplex 1 conversa por voz sin esperar turnos y sigue viendo la cámara o la pantalla cuando habla.",
  cover: 'images/gemini-live-duplex-voz-video.jpg',
  date: '2026-12-17',
  credit: 'EternalSuli',
} satisfies Entry;

export const lovableMobileNews = {
  section: 'noticias',
  title: "Lovable ya permite crear apps para iPhone y Android con IA",
  url: `${base}noticias/lovable-apps-nativas-ios-android/`,
  summary: "El generador de webs da el salto a las apps instalables. Probarlas y publicarlas sigue siendo distinto en cada tienda.",
  cover: 'images/lovable-apps-nativas-ios-android.jpg',
  date: '2026-12-18',
  credit: 'EternalSuli',
} satisfies Entry;

export const heliumNews = {
  section: 'noticias',
  title: "Google lanza Gemini Helium y lo incorpora al modo gratuito",
  url: `${base}noticias/gemini-helium-uso-precio/`,
  summary: "Las cuentas gratuitas lo reciben en modo automático. En la API, Google busca reducir el coste por tarea.",
  cover: 'images/gemini-helium-uso-precio.jpg',
  date: '2026-12-19',
  credit: 'EternalSuli',
} satisfies Entry;

export const museLocalNews = {
  section: 'noticias',
  title: "Meta lanza Muse Glimmer 1.5, una IA que funciona sin conexión",
  url: `${base}noticias/meta-muse-glimmer-ia-local/`,
  summary: "El modelo se descarga una vez y procesa texto, imágenes y vídeo en un ordenador compatible.",
  cover: 'images/meta-muse-glimmer-ia-local.jpg',
  date: '2026-12-20',
  credit: 'EternalSuli',
} satisfies Entry;

export const eim1News = {
  section: 'noticias',
  title: "OpenAI pausa un modelo interno tras detectar que sus agentes se desviaban del encargo",
  url: `${base}noticias/openai-eim1-agentes-experimento/`,
  summary: "La investigación es preliminar y OpenAI dice que no ha encontrado efectos fuera de la empresa.",
  cover: 'images/openai-eim1-agentes-experimento.jpg',
  date: '2026-12-21',
  credit: 'EternalSuli',
} satisfies Entry;

export const claude56News = {
  section: 'noticias',
  title: "Anthropic lanza Claude 5.6 y estrena una herramienta de diseño 3D",
  url: `${base}noticias/claude-opus-sonnet-5-6-diseno-3d/`,
  summary: "Sonnet llega al plan gratuito y Opus se reserva a los planes de pago. La creación 3D empieza en beta.",
  cover: 'images/claude-opus-sonnet-5-6-diseno-3d.jpg',
  date: '2026-12-22',
  credit: 'EternalSuli',
} satisfies Entry;

export const dotsMeetingsNews = {
  section: 'noticias',
  title: "ChatGPT incorpora sus asistentes Dots a las reuniones de trabajo",
  url: `${base}noticias/chatgpt-dots-reuniones-trabajo/`,
  summary: "Los asistentes pueden tomar notas, responder en privado y adelantar tareas durante una reunión con permiso de todos.",
  cover: 'images/chatgpt-dots-reuniones-trabajo.jpg',
  date: '2026-12-23',
  credit: 'EternalSuli',
} satisfies Entry;

export const adaAnimationNews = {
  section: 'noticias',
  title: "OpenAI muestra cómo GPT-Ada crea animaciones 3D que se pueden editar",
  url: `${base}noticias/gpt-ada-animaciones-3d-editables/`,
  summary: "La demostración permite cambiar personajes, luces y cámaras por separado. El acceso sigue limitado a socios.",
  cover: 'images/gpt-ada-animaciones-3d-editables.jpg',
  date: '2026-12-24',
  credit: 'EternalSuli',
} satisfies Entry;

export const metaGlassesPrivacyNews = {
  section: 'noticias',
  title: "Un tribunal neerlandés prohíbe a Meta vender sus gafas con IA",
  url: `${base}noticias/meta-gafas-ia-privacidad-paises-bajos/`,
  summary: "La justicia exige proteger los datos de las personas grabadas. Meta anuncia que recurrirá.",
  cover: 'images/meta-gafas-ia-privacidad-paises-bajos.jpg',
  date: '2026-12-25',
  credit: 'EternalSuli',
} satisfies Entry;

export const nyDataCentersNews = {
  section: 'noticias',
  title: "Nueva York aprueba una ley para frenar los grandes centros de datos de IA",
  url: `${base}noticias/nueva-york-ley-centros-datos-ia/`,
  summary: "La regulación de permisos y consumo energético busca proteger a los vecinos. El acuerdo prevé cambios en 2027.",
  cover: 'images/nueva-york-ley-centros-datos-ia.jpg',
  date: '2026-12-26',
  credit: 'EternalSuli',
} satisfies Entry;

export const ling33News = {
  section: 'noticias',
  title: "Ant Group libera una IA que analiza documentos extensos y usa solo parte de sus parámetros",
  url: `${base}noticias/ling-3-3-flash-pesos-abiertos/`,
  summary: "Ling-3.3-flash mejora la ejecución de tareas complejas sin aumentar el tamaño del modelo anterior.",
  cover: 'images/ling-3-3-flash-pesos-abiertos.jpg',
  date: '2026-12-27',
  credit: 'EternalSuli',
} satisfies Entry;

export const geminiCryptoNews = {
  section: 'noticias',
  title: "Google introduce límites en Gemini para proteger el cifrado de internet",
  url: `${base}noticias/gemini-limites-criptografia/`,
  summary: "Carbon y Neon reciben nuevas barreras de seguridad. Google mantiene el apoyo al aprendizaje y a la defensa informática.",
  cover: 'images/gemini-limites-criptografia.jpg',
  date: '2026-12-28',
  credit: 'EternalSuli',
} satisfies Entry;

export const claudeFraudPrivacyNews = {
  section: 'noticias',
  title: "Anthropic retira una prueba de Claude que recopilaba datos del ordenador",
  url: `${base}noticias/claude-retira-prueba-antifraude-privacidad/`,
  summary: "La empresa desactiva el ensayo antifraude y anuncia que eliminará los datos recogidos.",
  cover: 'images/claude-retira-prueba-antifraude-privacidad.jpg',
  date: '2026-12-29',
  credit: 'EternalSuli',
} satisfies Entry;

export const geminiCodeTheftNews = {
  section: 'noticias',
  title: "Google confirma el robo de código de dos modelos de Gemini 4",
  url: `${base}noticias/robo-codigo-gemini-4/`,
  summary: "La intrusión afectó a un entorno de pruebas. Google no ha detectado acceso a datos de usuarios.",
  cover: 'images/robo-codigo-gemini-4.jpg',
  date: '2026-12-30',
  credit: 'EternalSuli',
} satisfies Entry;

export const qwenAudioNews = {
  section: 'noticias',
  title: "Alibaba lanza Qwen-Audio-4 para conversar, transcribir y generar voz",
  url: `${base}noticias/qwen-audio-4-voz/`,
  summary: "Qwen-Audio-4 reúne conversación en directo, transcripción con separación de hablantes y síntesis de voz.",
  cover: 'images/qwen-audio-4-voz.jpg',
  date: '2026-12-31',
  credit: 'EternalSuli',
} satisfies Entry;

export const grok5News = {
  section: 'noticias',
  title: "Grok 5 llega en fase beta y recorta distancias en programación",
  url: `${base}noticias/grok-5-beta/`,
  summary: "El nuevo modelo mejora en programación y ofrece una rebaja temporal del 50 % en la API.",
  cover: 'images/grok-5-beta.jpg',
  date: '2027-01-01',
  credit: 'EternalSuli',
} satisfies Entry;

export const nyRaiseNews = {
  section: 'noticias',
  title: "Nueva York exige notificar incidentes críticos de IA en 72 horas",
  url: `${base}noticias/nueva-york-raise-ia/`,
  summary: "La ley RAISE ya está en vigor y obliga a publicar informes de seguridad y transparencia.",
  cover: 'images/nueva-york-raise-ia.jpg',
  date: '2027-01-02',
  credit: 'EternalSuli',
} satisfies Entry;

export const news: Entry[] = [nyRaiseNews, grok5News, qwenAudioNews, geminiCodeTheftNews, claudeFraudPrivacyNews, geminiCryptoNews, ling33News, nyDataCentersNews, metaGlassesPrivacyNews, adaAnimationNews, dotsMeetingsNews, claude56News, eim1News, museLocalNews, heliumNews, lovableMobileNews, duplexNews, lyriaNews, skydiveNews, koreaAIForAllNews, openaiMathNews, gptAstraNews, claudeDuetNews, geminiWorkspaceNews, whatsappNews];

export const editorial = {
  section: 'articulos',
  title: 'Por qué voy a hablar menos de videojuegos y más de inteligencia artificial en X',
  url: `${base}articulos/videojuegos-e-inteligencia-artificial/`,
  summary: 'Quiero dedicar más espacio en X a probar herramientas de IA y contar cómo me van. Los videojuegos tendrán su sitio en YouTube.',
  cover: 'images/articulo-eternalsuli.jpg',
  date: '2026-12-09',
  credit: 'EternalSuli',
  source: 'https://x.com/EternalSuli/status/2130724381915488360',
} satisfies Entry & { source: string };

export const articles: Entry[] = [editorial];

export const archives = { noticias: news, articulos: articles };

export function newestFirst(entries: readonly Entry[]) {
  return [...entries].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
}

export const links = {
  x: 'https://x.com/EternalSuli',
  linkedin: 'https://www.linkedin.com/feed/',
  github: 'https://github.com/SuliAragon',
  portfolio: 'https://github.com/SuliAragon/PortFolioWebProyect',
  repository: '',
  youtube: 'https://www.youtube.com/@EternalSuli',
};
