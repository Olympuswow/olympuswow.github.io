export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'es';

export const ui = {
  es: {
    lang: 'es',
    langLabel: 'ES',
    switchLabel: 'EN',
    nav: [
      { href: '/', label: 'Inicio' },
      { href: '/historia', label: 'Historia' },
      { href: '/sistemas', label: 'Sistemas' },
      { href: '/tienda', label: 'Tienda' },
      { href: '/descargas', label: 'Descargas' },
      { href: '/cambios', label: 'Cambios' },
      { href: '/contacto', label: 'Contacto' },
    ],
    hero: {
      eyebrow: 'Proyecto privado · Cataclysm 4.3.4',
      title: 'Olympus WoW',
      subtitle: 'Servidor, source y repack con identidad propia.',
      description:
        'Una web oscura e interactiva para presentar el proyecto Olympus: noticias, sistemas, venta de source/repack y acceso directo a soporte por WhatsApp.',
      primaryCta: 'Ver tienda',
      secondaryCta: 'Explorar sistemas',
      stats: [
        { value: '2026', label: 'En desarrollo activo' },
        { value: '20+', label: 'Sistemas personalizados' },
        { value: 'ES/EN', label: 'Experiencia bilingüe' },
      ],
    },
    sections: {
      news: 'Últimas noticias',
      newsLead: 'Anuncios, actualizaciones y novedades del proyecto. Haz clic para leer cada noticia.',
      allNews: 'Ver todas las noticias',
      services: 'Servicios y comunidad',
      servicesLead: 'Accesos rápidos a lo importante del proyecto Olympus.',
      spotlight: 'La esencia de Olympus',
    },
    products: [
      {
        name: 'Olympus Repack',
        price: '30 USD',
        badge: 'Listo para montar',
        description:
          'Repack completo de Cataclysm 4.3.4 con sistemas personalizados, base preconfigurada y enfoque en estabilidad.',
        features: [
          'Base OlympusCore 4.3.4',
          'Módulos y scripts incluidos',
          'Base de datos preconfigurada',
          'Ideal para pruebas o servidor propio',
        ],
        cta: 'Comprar por WhatsApp',
        message: 'Hola, quiero comprar el Repack de Olympus WoW (30 USD). ¿Me das información para el pago?',
      },
      {
        name: 'Olympus Source',
        price: '200 USD',
        badge: 'Para desarrollo',
        description:
          'Código fuente orientado a desarrollo y personalización avanzada, con la base técnica del proyecto Olympus.',
        features: [
          'Base para desarrollo propio',
          'Sistemas personalizados',
          'Ideal para aprendizaje y expansión',
          'Soporte de venta por WhatsApp',
        ],
        cta: 'Comprar por WhatsApp',
        message: 'Hola, quiero comprar el Source de Olympus WoW (200 USD). ¿Me das información para el pago?',
      },
    ],
    spotlight: [
      {
        icon: '⚙️',
        title: 'Core nativo',
        text: 'Base en TrinityCore 4.3.4 con modificaciones profundas y optimizaciones propias.',
      },
      {
        icon: '🛠️',
        title: 'Hecho a mano',
        text: 'Sistemas y ajustes implementados con criterio propio, no como copia genérica.',
      },
      {
        icon: '🌎',
        title: 'Comunidad',
        text: 'Proyecto con raíces en la comunidad cubana, bilingüe y con soporte cercano.',
      },
    ],
    footer: {
      rights: 'Todos los derechos reservados.',
      note: 'Olympus Cataclysm · 4.3.4 · Proyecto educativo y de desarrollo.',
      legalTitle: 'Términos y condiciones',
      legalSummary: 'Proyecto privado no afiliado a Blizzard. World of Warcraft y sus marcas pertenecen a sus titulares. Uso bajo tu propia responsabilidad; sin garantías ni soporte oficial.',
      legalLink: 'Leer términos completos',
    },
  },
  en: {
    lang: 'en',
    langLabel: 'EN',
    switchLabel: 'ES',
    nav: [
      { href: '/en/', label: 'Home' },
      { href: '/en/history', label: 'History' },
      { href: '/en/systems', label: 'Systems' },
      { href: '/en/store', label: 'Store' },
      { href: '/en/downloads', label: 'Downloads' },
      { href: '/en/changelog', label: 'Changelog' },
      { href: '/en/contact', label: 'Contact' },
    ],
    hero: {
      eyebrow: 'Private project · Cataclysm 4.3.4',
      title: 'Olympus WoW',
      subtitle: 'Server, source, and repack with its own identity.',
      description:
        'A dark, interactive website to showcase the Olympus project: news, systems, source/repack sales, and direct WhatsApp support.',
      primaryCta: 'View store',
      secondaryCta: 'Explore systems',
      stats: [
        { value: '2026', label: 'Actively developed' },
        { value: '20+', label: 'Custom systems' },
        { value: 'ES/EN', label: 'Bilingual experience' },
      ],
    },
    sections: {
      news: 'Latest news',
      newsLead: 'Announcements, updates, and project news. Click to read each article.',
      allNews: 'View all news',
      services: 'Services & community',
      servicesLead: 'Quick access to the most important parts of the Olympus project.',
      spotlight: 'The essence of Olympus',
    },
    products: [
      {
        name: 'Olympus Repack',
        price: '30 USD',
        badge: 'Ready to run',
        description:
          'Complete Cataclysm 4.3.4 repack with custom systems, preconfigured database, and stability focus.',
        features: [
          'OlympusCore 4.3.4 base',
          'Included modules and scripts',
          'Preconfigured database',
          'Great for testing or your own server',
        ],
        cta: 'Buy on WhatsApp',
        message: 'Hi, I want to buy the Olympus WoW Repack (30 USD). Can you share payment details?',
      },
      {
        name: 'Olympus Source',
        price: '200 USD',
        badge: 'For development',
        description:
          'Source code oriented to development and advanced customization, built on the Olympus technical base.',
        features: [
          'Base for your own development',
          'Custom systems included',
          'Ideal for learning and expansion',
          'Sales support via WhatsApp',
        ],
        cta: 'Buy on WhatsApp',
        message: 'Hi, I want to buy the Olympus WoW Source (200 USD). Can you share payment details?',
      },
    ],
    spotlight: [
      {
        icon: '⚙️',
        title: 'Native core',
        text: 'Built on TrinityCore 4.3.4 with deep custom modifications and optimizations.',
      },
      {
        icon: '🛠️',
        title: 'Handcrafted',
        text: 'Systems and tweaks implemented with intent, not as a generic copy.',
      },
      {
        icon: '🌎',
        title: 'Community',
        text: 'A project rooted in the Cuban community, bilingual and close to its users.',
      },
    ],
    footer: {
      rights: 'All rights reserved.',
      note: 'Olympus Cataclysm · 4.3.4 · Educational and development project.',
      legalTitle: 'Terms and conditions',
      legalSummary: 'Private project not affiliated with Blizzard. World of Warcraft and its marks belong to their respective owners. Use at your own risk; no warranties or official support.',
      legalLink: 'Read full terms',
    },
  },
} as const;

export function getUi(locale: Locale) {
  return ui[locale];
}

export function whatsappLink(message: string) {
  return `https://wa.me/5358160709?text=${encodeURIComponent(message)}`;
}

const esToEn: Record<string, string> = {
  '/': '/en/',
  '/historia': '/en/history',
  '/sistemas': '/en/systems',
  '/tienda': '/en/store',
  '/descargas': '/en/downloads',
  '/cambios': '/en/changelog',
  '/contacto': '/en/contact',
  '/terminos': '/en/terms',
  '/licencia': '/en/license',
  '/noticias': '/en/news',
};
const enToEs = Object.fromEntries(Object.entries(esToEn).map(([es, en]) => [en, es]));

export function switchLocalePath(pathname: string, locale: Locale) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (locale === 'en') {
    if (clean.startsWith('/noticias/')) return '/en/news/' + clean.slice('/noticias/'.length);
    return esToEn[clean] ?? (clean.startsWith('/en') ? clean : `/en${clean}`);
  }
  if (clean.startsWith('/en/news/')) return '/noticias/' + clean.slice('/en/news/'.length);
  return enToEs[clean] ?? (clean.replace(/^\/en/, '') || '/');
}