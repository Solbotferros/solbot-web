// Trabajos especializados que acompañan a los servicios generales (portada, Servicios y menú).
// Las claves de items son las carpetas de src/content/services.

interface SpecialWorksCopy {
  title: string;
  items: Record<string, string>;
}

export const specialWorksTranslations: Record<'es' | 'ca' | 'en', SpecialWorksCopy> = {
  es: {
    title: 'Trabajos especializados',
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
    title: 'Treballs especialitzats',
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
    title: 'Specialised work',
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
