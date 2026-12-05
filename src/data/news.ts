export type NewsItem = {
  slug: string;
  date: string; // ISO
  image?: string;
  tag: { es: string; en: string };
  title: { es: string; en: string };
  excerpt: { es: string; en: string };
  body: { es: string[]; en: string[] };
};

export const news: NewsItem[] = [
  {
    slug: 'tienda-ingame-interfaz-battlenet',
    date: '2026-12-04',
    image: '/assets/news/ingame-store.svg',
    tag: { es: 'Actualización', en: 'Update' },
    title: {
      es: 'Tienda ingame renovada con estilo Battle.net',
      en: 'In-game store refreshed with a Battle.net-style design',
    },
    excerpt: {
      es: 'Actualizamos la interfaz de la tienda ingame con un diseño más limpio y moderno, inspirado en la tienda de Blizzard Battle.net.',
      en: 'We updated the in-game store interface with a cleaner, more modern design inspired by the Blizzard Battle.net shop.',
    },
    body: {
      es: [
        'La tienda ingame de Olympus ha sido actualizada con una nueva interfaz inspirada en el estilo visual de Battle.net y la tienda de Blizzard.',
        'El cambio trae un aspecto más limpio y moderno, con una presentación más clara de los objetos y una navegación más cómoda para los jugadores dentro del juego.',
        'Nuestro objetivo es que la experiencia de compra se sienta más familiar, ordenada y agradable, manteniendo la identidad de Olympus en Cataclysm 4.3.4.',
        'Seguiremos puliendo detalles y añadiendo mejoras visuales para que la tienda ingame se vea y funcione cada vez mejor.',
      ],
      en: [
        'The Olympus in-game store has been updated with a new interface inspired by the visual style of Battle.net and the Blizzard shop.',
        'The update brings a cleaner, more modern look, with clearer item presentation and more comfortable navigation for players inside the game.',
        'Our goal is to make the shopping experience feel more familiar, organized, and pleasant while keeping the Olympus identity in Cataclysm 4.3.4.',
        'We will keep polishing details and adding visual improvements so the in-game store looks and works even better.',
      ],
    },
  },
  {
    slug: 'battletags-olympus',
    date: '2026-11-30',
    image: '/assets/news/battletags.svg',
    tag: { es: 'Sistema', en: 'System' },
    title: { es: 'Nuevo sistema de BattleTags en Olympus', en: 'New BattleTags system in Olympus' },
    excerpt: {
      es: 'Llega una identidad de jugador a nivel de cuenta para encontrar amigos, formar equipos y simplificar el soporte.',
      en: 'An account-level player identity arrives to find friends, build groups, and simplify support.',
    },
    body: {
      es: [
        'Hoy incorporamos el sistema de BattleTags de Olympus, una forma sencilla de identificar a cada jugador dentro de la comunidad y encontrarlo más fácilmente en el servidor.',
        'Cada cuenta podrá tener un BattleTag propio, visible en el perfil, el chat y la información de personaje. Así, otros jugadores podrán buscarlo, agregarlo como amigo o coordinar partidas sin depender del nombre de un personaje específico.',
        'El sistema está pensado para Cataclysm 4.3.4 y funciona de forma independiente del BattleTag oficial de Blizzard: es una herramienta interna de Olympus para mejorar la interacción social, los equipos PvP/PvE y la atención al jugador.',
        'También servirá de base para futuras funciones de amistad, mensajería y eventos, manteniendo una identidad consistente entre todos los personajes de una misma cuenta.',
        'Iremos publicando novedades sobre su activación y las opciones disponibles en la sección de Sistemas.',
      ],
      en: [
        'Today we introduce the Olympus BattleTags system, a simple way to identify each player in the community and find them more easily in-game.',
        'Each account will be able to have its own BattleTag, visible in the profile, chat, and character information. Other players will be able to search for it, add it as a friend, or coordinate groups without relying on a specific character name.',
        'The system is designed for Cataclysm 4.3.4 and works independently from Blizzard’s official BattleTag: it is an internal Olympus tool to improve social interaction, PvP/PvE groups, and player support.',
        'It will also serve as the foundation for future friend, messaging, and event features, keeping a consistent identity across all characters on the same account.',
        'We will keep sharing updates about its rollout and available options in the Systems section.',
      ],
    },
  },
  {
    slug: 'repack-mists-of-pandaria-proximamente',
    date: '2026-11-29',
    image: '/assets/news/mop.svg',
    tag: { es: 'Anuncio', en: 'Announcement' },
    title: { es: 'Próximamente: Repack Mists of Pandaria', en: 'Coming Soon: Mists of Pandaria Repack' },
    excerpt: {
      es: 'Próximamente comenzaremos a trabajar en un nuevo repack de Mists of Pandaria. Una nueva etapa para Olympus.',
      en: 'We will soon start working on a new Mists of Pandaria repack. A new stage for Olympus.',
    },
    body: {
      es: [
        'Nos complace anunciar que próximamente comenzaremos a trabajar en un nuevo repack de Mists of Pandaria.',
        'Esta nueva etapa busca ampliar el proyecto Olympus hacia otra expansión clásica de World of Warcraft, manteniendo la misma filosofía de calidad, estabilidad y sistemas personalizados que hemos venido construyendo en Cataclysm.',
        'El desarrollo estará enfocado en crear una base sólida, funcional y optimizada, adaptada a las necesidades de la comunidad. Iremos compartiendo avances, noticias y detalles del progreso a medida que el trabajo comience.',
        'Mantente atento a la sección de noticias para conocer más sobre este próximo proyecto.',
      ],
      en: [
        'We are excited to announce that we will soon begin working on a new Mists of Pandaria repack.',
        'This new stage aims to expand the Olympus project into another classic World of Warcraft expansion, keeping the same philosophy of quality, stability, and custom systems we have been building in Cataclysm.',
        'Development will focus on creating a solid, functional, and optimized base adapted to community needs. We will share progress, news, and details as work begins.',
        'Stay tuned to the news section for more information about this upcoming project.',
      ],
    },
  },
  {
    slug: 'mercado-negro-olympus',
    date: '2026-11-25',
    image: '/assets/news/black-market.svg',
    tag: { es: 'Sistema', en: 'System' },
    title: { es: 'Nuevo: Mercado Negro en Olympus', en: 'New: Black Market in Olympus' },
    excerpt: {
      es: 'Llega el Mercado Negro a Cataclysm 4.3.4: puja por objetos raros, monturas y cosméticos exclusivos.',
      en: 'The Black Market arrives in Cataclysm 4.3.4: bid on rare items, mounts, and exclusive cosmetics.',
    },
    body: {
      es: [
        'En World of Warcraft, la Casa de Subastas del Mercado Negro fue introducida por Blizzard como un lugar especial administrado por Madam Goya, donde los jugadores pueden pujar por objetos raros y difíciles de obtener.',
        'En Olympus hemos adaptado este concepto a Cataclysm 4.3.4, respetando su esencia: un mercado exclusivo con rotación de artículos y competencia por pujas en oro.',
        'El Mercado Negro de Olympus ofrecerá monturas raras, equipo especial, cosméticos, transfiguraciones y otros objetos de colección. Cada artículo tendrá tiempo limitado y solo el mejor postor se lo quedará.',
        'A diferencia de la Casa de Subastas normal, aquí no podrás poner tus propios objetos a la venta; el sistema genera el inventario disponible para mantener la rareza y emoción de cada subasta.',
        'Pronto anunciaremos la ubicación del NPC, la rotación inicial y las reglas de puja. Mantente atento a las noticias para más detalles.',
      ],
      en: [
        'In World of Warcraft, the Black Market Auction House was introduced by Blizzard as a special place run by Madam Goya, where players can bid on rare and hard-to-obtain items.',
        'In Olympus we have adapted this concept for Cataclysm 4.3.4, preserving its essence: an exclusive market with rotating items and competitive gold bidding.',
        'The Olympus Black Market will offer rare mounts, special gear, cosmetics, transmogs, and other collectible items. Each listing will be time-limited, and only the highest bidder will win.',
        'Unlike the regular Auction House, you cannot list your own items here; the system generates available inventory to preserve rarity and excitement for each auction.',
        'We will soon announce the NPC location, initial rotation, and bidding rules. Stay tuned for more details.',
      ],
    },
  },
  {
    slug: 'bienvenido-olympus',
    date: '2026-11-20',
    image: '/assets/news/welcome.svg',
    tag: { es: 'Anuncio', en: 'Announcement' },
    title: { es: 'Bienvenido a la nueva web de Olympus WoW', en: 'Welcome to the new Olympus WoW website' },
    excerpt: {
      es: 'Lanzamos una nueva web oscura, bilingüe y más rápida para presentar el proyecto, sistemas y novedades.',
      en: 'We launched a new dark, bilingual, faster website to showcase the project, systems, and updates.',
    },
    body: {
      es: [
        'Hoy presentamos la nueva web de Olympus WoW, rediseñada para ser más clara, rápida y fácil de mantener.',
        'El nuevo sitio incluye secciones de historia, sistemas, tienda, descargas, changelog y contacto, con soporte en español e inglés.',
        'También incorporamos esta sección de noticias para publicar anuncios, actualizaciones y novedades importantes del proyecto.',
      ],
      en: [
        'Today we present the new Olympus WoW website, redesigned to be clearer, faster, and easier to maintain.',
        'The new site includes history, systems, store, downloads, changelog, and contact sections, with Spanish and English support.',
        'We also added this news section to publish announcements, updates, and important project news.',
      ],
    },
  },
  {
    slug: 'sistemas-personalizados',
    date: '2026-11-15',
    image: '/assets/news/systems.svg',
    tag: { es: 'Sistemas', en: 'Systems' },
    title: { es: 'Sistemas personalizados en desarrollo activo', en: 'Custom systems in active development' },
    excerpt: {
      es: 'Olympus sigue ampliando sus sistemas: VIP, arenas, crossfaction, transmog, utilidades y más.',
      en: 'Olympus keeps expanding its systems: VIP, arenas, crossfaction, transmog, utilities, and more.',
    },
    body: {
      es: [
        'El proyecto Olympus Cataclysm continúa evolucionando con sistemas personalizados orientados a estabilidad y jugabilidad.',
        'Entre los sistemas destacados se incluyen VIP, boost por token, arenas 1vs1 con MMR, crossfaction PvP/PvE, transmog custom y herramientas de calidad de vida.',
        'Puedes ver la lista completa en la sección de Sistemas, donde iremos actualizando el estado de cada módulo.',
      ],
      en: [
        'The Olympus Cataclysm project keeps evolving with custom systems focused on stability and gameplay.',
        'Highlighted systems include VIP, token level boost, 1v1 arenas with MMR, crossfaction PvP/PvE, custom transmog, and quality-of-life tools.',
        'You can see the full list in the Systems section, where we will keep updating the status of each module.',
      ],
    },
  },
  {
    slug: 'source-repack-disponibles',
    date: '2026-11-10',
    image: '/assets/news/store.svg',
    tag: { es: 'Producto', en: 'Product' },
    title: { es: 'Source y Repack disponibles por WhatsApp', en: 'Source and Repack available via WhatsApp' },
    excerpt: {
      es: 'Ya puedes consultar por el source o repack de Olympus WoW con atención directa por WhatsApp.',
      en: 'You can now inquire about the Olympus WoW source or repack with direct WhatsApp support.',
    },
    body: {
      es: [
        'Abrimos la consulta directa para quienes estén interesados en el source o repack de Olympus WoW.',
        'La compra y coordinación se realiza por WhatsApp para brindar atención personalizada y resolver dudas antes de la adquisición.',
        'Visita la sección Tienda o usa el botón de contacto para escribirnos directamente.',
      ],
      en: [
        'We opened direct inquiries for those interested in the Olympus WoW source or repack.',
        'Purchase and coordination are handled through WhatsApp to provide personalized support and answer questions before purchase.',
        'Visit the Store section or use the contact button to message us directly.',
      ],
    },
  },
];

export function getNews(locale: 'es' | 'en') {
  return [...news]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map((n) => ({
      slug: n.slug,
      date: n.date,
      image: n.image,
      tag: n.tag[locale],
      title: n.title[locale],
      excerpt: n.excerpt[locale],
      body: n.body[locale],
      href: locale === 'es' ? `/noticias/${n.slug}` : `/en/news/${n.slug}`,
    }));
}

export function getNewsBySlug(slug: string, locale: 'es' | 'en') {
  return getNews(locale).find((n) => n.slug === slug);
}

export function formatNewsDate(date: string, locale: 'es' | 'en') {
  const d = new Date(date + 'T00:00:00');
  return isNaN(d.getTime()) ? date : d.toLocaleDateString(locale === 'es' ? 'es-ES' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}