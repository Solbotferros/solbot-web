// Bloque «Trabajos para empresas» de la portada y de la página de Servicios, y grupo del menú.
// Las claves de items son las carpetas de src/content/services.

interface CompanyWorksCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  menuTitle: string;
  businessLink: string;
  items: Record<string, string>;
}

export const companyWorksTranslations: Record<'es' | 'ca' | 'en', CompanyWorksCopy> = {
  es: {
    eyebrow: 'Para empresas e industria',
    title: 'Trabajos para empresas',
    subtitle:
      'Para constructoras, instaladoras, industria y administradores de fincas en Barcelona, Maresme y Vallès.',
    menuTitle: 'Trabajos para empresas',
    businessLink: 'Cómo trabajamos con empresas',
    items: {
      'refuerzos-estructurales':
        'Vigas, pilares y ampliaciones, siguiendo los planos o las indicaciones del técnico.',
      'bancadas-soportes-metalicos':
        'Para instalaciones, equipos y maquinaria pesada, fabricados a medida.',
      'fabricacion-piezas-metalicas':
        'Desde una pieza hasta una serie, con plano, con medidas o con una muestra.',
    },
  },
  ca: {
    eyebrow: 'Per a empreses i indústria',
    title: 'Treballs per a empreses',
    subtitle:
      'Per a constructores, instal·ladores, indústria i administradors de finques a Barcelona, el Maresme i el Vallès.',
    menuTitle: 'Treballs per a empreses',
    businessLink: 'Com treballem amb empreses',
    items: {
      'refuerzos-estructurales':
        'Bigues, pilars i ampliacions, seguint els plànols o les indicacions del tècnic.',
      'bancadas-soportes-metalicos':
        'Per a instal·lacions, equips i maquinària pesant, fabricats a mida.',
      'fabricacion-piezas-metalicas':
        'Des d’una peça fins a una sèrie, amb plànol, amb mides o amb una mostra.',
    },
  },
  en: {
    eyebrow: 'For companies and industry',
    title: 'Work for companies',
    subtitle:
      'For construction companies, installers, industry and property managers in Barcelona, the Maresme and the Vallès.',
    menuTitle: 'Work for companies',
    businessLink: 'How we work with companies',
    items: {
      'refuerzos-estructurales':
        'Beams, columns and extensions, following drawings or the engineer’s instructions.',
      'bancadas-soportes-metalicos':
        'For installations, equipment and heavy machinery, made to measure.',
      'fabricacion-piezas-metalicas':
        'From a single part to a batch, from a drawing, measurements or a sample.',
    },
  },
};
