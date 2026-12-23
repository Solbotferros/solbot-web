// Bloque «Para empresas» que aparece en cada página de servicio (general y por zona).
// Los ejemplos enlazan a proyectos reales por su carpeta en src/content/projects.
// Norma: nunca nombrar a clientes.

type ServiceKey =
  | 'metalwork'
  | 'metal_structures'
  | 'welding'
  | 'metal_furniture'
  | 'industrial_bases'
  | 'structural_reinforcement'
  | 'maintenance_repair'
  | 'custom_parts';

interface ServiceBusinessCopy {
  eyebrow: string;
  title: string;
  description: string;
  jobs: string[];
  exampleProjects: string[];
}

interface ServiceBusinessCommon {
  highlightsTitle: string;
  examplesTitle: string;
  primaryCta: string;
  secondaryCta: string;
}

type ServiceBusinessLang = {
  common: ServiceBusinessCommon;
  byService: Record<ServiceKey, ServiceBusinessCopy>;
};

export const serviceBusinessTranslations: Record<'es' | 'ca' | 'en', ServiceBusinessLang> = {
  es: {
    common: {
      highlightsTitle: 'Por qué trabajan con nosotros',
      examplesTitle: 'Ejemplos de trabajos para empresas',
      primaryCta: 'Cómo trabajamos con empresas',
      secondaryCta: 'Pedir presupuesto como empresa',
    },
    byService: {
      metalwork: {
        eyebrow: 'Para empresas e industria',
        title: 'Carpintería metálica para naves, edificios y centros',
        description:
          'También trabajamos para constructoras, administradores de fincas, industria y centros educativos. Fabricamos en nuestro taller e instalamos con el mismo equipo, con la documentación necesaria para entrar en obra.',
        jobs: [
          'Puertas correderas y batientes para naves',
          'Barandillas y rejas para edificios y comunidades',
          'Vallados y cerramientos de parcelas',
          'Escaleras metálicas para espacios técnicos',
        ],
        exampleProjects: ['puerta-corredera-nave', 'barandillas-rampas-centro-educativo'],
      },
      metal_structures: {
        eyebrow: 'Para empresas e industria',
        title: 'Refuerzos y estructuras metálicas para obra e industria',
        description:
          'Trabajamos para constructoras, instaladores e industria. Hacemos refuerzos estructurales: colocamos vigas y pilares metálicos y soldamos pilares en la cimentación. Seguimos los planos o las indicaciones de la dirección facultativa cuando el proyecto lo requiere, y fabricamos e instalamos con nuestro propio equipo.',
        jobs: [
          'Refuerzos estructurales en obra y reformas',
          'Colocación de vigas y pilares metálicos',
          'Soldadura de pilares en la cimentación',
          'Soportes y bancadas para instalaciones',
          'Ampliaciones y estructuras en obra',
          'Marquesinas y cerramientos para accesos y naves',
        ],
        exampleProjects: ['soportes-metalicos-instalacion-gas', 'ampliacion-estructural-parking'],
      },
      welding: {
        eyebrow: 'Para empresas e industria',
        title: 'Soldadura en taller y en obra para empresas',
        description:
          'Damos apoyo a constructoras, instaladores e industria en trabajos de soldadura sobre hierro y acero, tanto en nuestro taller como en obra.',
        jobs: [
          'Soldadura estructural en obra',
          'Soldadura de pilares en la cimentación',
          'Refuerzos con vigas y pilares metálicos',
          'Soportes y piezas para instalaciones',
          'Reparaciones de estructuras',
          'Modificaciones de elementos metálicos existentes',
        ],
        exampleProjects: ['soportes-metalicos-instalacion-gas', 'ampliacion-estructural-parking'],
      },
      industrial_bases: {
        eyebrow: 'Para empresas e industria',
        title: 'Un taller de confianza para vuestras instalaciones',
        description:
          'Trabajamos para instaladoras, ingenierías, industria y constructoras. Fabricamos con vuestras medidas y en el plazo acordado, con la documentación necesaria para entrar en obra o en planta.',
        jobs: [
          'Instaladoras de gas y otras instalaciones',
          'Industria y naves',
          'Ingenierías y oficinas técnicas',
          'Constructoras',
        ],
        exampleProjects: [],
      },
      custom_parts: {
        eyebrow: 'Para empresas e industria',
        title: 'Un proveedor fijo para vuestras piezas',
        description:
          'Trabajamos para empresas que necesitan piezas metálicas de forma puntual o cada cierto tiempo. Fabricamos con vuestras medidas y solo aceptamos plazos que podemos cumplir.',
        jobs: [
          'Instaladoras',
          'Industria y mantenimiento de planta',
          'Ingenierías y oficinas técnicas',
          'Constructoras y empresas de reformas',
        ],
        exampleProjects: [],
      },
      structural_reinforcement: {
        eyebrow: 'Para constructoras y empresas',
        title: 'Refuerzos para constructoras, reformistas y fincas',
        description:
          'Damos apoyo en obra a constructoras y empresas de reformas, con la documentación necesaria para entrar en obra y trato directo con quien hace el trabajo.',
        jobs: [
          'Constructoras y empresas de reformas',
          'Administradores de fincas y comunidades',
          'Arquitectos e ingenierías',
          'Industria y naves industriales',
        ],
        exampleProjects: [],
      },
      maintenance_repair: {
        eyebrow: 'Para empresas y fincas',
        title: 'Un taller fijo para vuestras naves y edificios',
        description:
          'Trabajamos para empresas, industria y administradores de fincas que quieren resolver el mantenimiento metálico con un único interlocutor y la documentación al día.',
        jobs: [
          'Industria y naves',
          'Administradores de fincas y comunidades',
          'Centros educativos y equipamientos',
          'Empresas con varios locales',
        ],
        exampleProjects: [],
      },
      metal_furniture: {
        eyebrow: 'Para empresas y negocios',
        title: 'Mobiliario metálico para negocios y hostelería',
        description:
          'Fabricamos piezas resistentes para bares, restaurantes, comercios y espacios profesionales, con un acabado coherente con la imagen de cada negocio.',
        jobs: [
          'Mesas, taburetes y mostradores para hostelería',
          'Estanterías y separadores para comercios',
          'Cartelería metálica corporativa',
          'Mobiliario para terrazas',
        ],
        exampleProjects: ['expositores-metalicos-exposicion'],
      },
    },
  },
  ca: {
    common: {
      highlightsTitle: 'Per què treballen amb nosaltres',
      examplesTitle: 'Exemples de treballs per a empreses',
      primaryCta: 'Com treballem amb empreses',
      secondaryCta: 'Demanar pressupost com a empresa',
    },
    byService: {
      metalwork: {
        eyebrow: 'Per a empreses i indústria',
        title: 'Fusteria metàl·lica per a naus, edificis i centres',
        description:
          'També treballem per a constructores, administradors de finques, indústria i centres educatius. Fabriquem al nostre taller i instal·lem amb el mateix equip, amb la documentació necessària per entrar a l’obra.',
        jobs: [
          'Portes corredisses i batents per a naus',
          'Baranes i reixes per a edificis i comunitats',
          'Tanques i tancaments de parcel·les',
          'Escales metàl·liques per a espais tècnics',
        ],
        exampleProjects: ['puerta-corredera-nave', 'barandillas-rampas-centro-educativo'],
      },
      metal_structures: {
        eyebrow: 'Per a empreses i indústria',
        title: 'Reforços i estructures metàl·liques per a obra i indústria',
        description:
          'Treballem per a constructores, instal·ladors i indústria. Fem reforços estructurals: col·loquem bigues i pilars metàl·lics i soldem pilars a la fonamentació. Seguim els plànols o les indicacions de la direcció facultativa quan el projecte ho requereix, i fabriquem i instal·lem amb el nostre propi equip.',
        jobs: [
          'Reforços estructurals en obra i reformes',
          'Col·locació de bigues i pilars metàl·lics',
          'Soldadura de pilars a la fonamentació',
          'Suports i bancades per a instal·lacions',
          'Ampliacions i estructures a l’obra',
          'Marquesines i tancaments per a accessos i naus',
        ],
        exampleProjects: ['soportes-metalicos-instalacion-gas', 'ampliacion-estructural-parking'],
      },
      welding: {
        eyebrow: 'Per a empreses i indústria',
        title: 'Soldadura al taller i a l’obra per a empreses',
        description:
          'Donem suport a constructores, instal·ladors i indústria en treballs de soldadura sobre ferro i acer, tant al nostre taller com a l’obra.',
        jobs: [
          'Soldadura estructural a l’obra',
          'Soldadura de pilars a la fonamentació',
          'Reforços amb bigues i pilars metàl·lics',
          'Suports i peces per a instal·lacions',
          'Reparacions d’estructures',
          'Modificacions d’elements metàl·lics existents',
        ],
        exampleProjects: ['soportes-metalicos-instalacion-gas', 'ampliacion-estructural-parking'],
      },
      industrial_bases: {
        eyebrow: 'Per a empreses i indústria',
        title: 'Un taller de confiança per a les vostres instal·lacions',
        description:
          'Treballem per a instal·ladores, enginyeries, indústria i constructores. Fabriquem amb les vostres mides i en el termini acordat, amb la documentació necessària per entrar a l’obra o a la planta.',
        jobs: [
          'Instal·ladores de gas i altres instal·lacions',
          'Indústria i naus',
          'Enginyeries i oficines tècniques',
          'Constructores',
        ],
        exampleProjects: [],
      },
      custom_parts: {
        eyebrow: 'Per a empreses i indústria',
        title: 'Un proveïdor fix per a les vostres peces',
        description:
          'Treballem per a empreses que necessiten peces metàl·liques de manera puntual o cada cert temps. Fabriquem amb les vostres mides i només acceptem terminis que podem complir.',
        jobs: [
          'Instal·ladores',
          'Indústria i manteniment de planta',
          'Enginyeries i oficines tècniques',
          'Constructores i empreses de reformes',
        ],
        exampleProjects: [],
      },
      structural_reinforcement: {
        eyebrow: 'Per a constructores i empreses',
        title: 'Reforços per a constructores, empreses de reformes i finques',
        description:
          'Donem suport a l’obra a constructores i empreses de reformes, amb la documentació necessària per entrar a l’obra i tracte directe amb qui fa la feina.',
        jobs: [
          'Constructores i empreses de reformes',
          'Administradors de finques i comunitats',
          'Arquitectes i enginyeries',
          'Indústria i naus industrials',
        ],
        exampleProjects: [],
      },
      maintenance_repair: {
        eyebrow: 'Per a empreses i finques',
        title: 'Un taller fix per a les vostres naus i edificis',
        description:
          'Treballem per a empreses, indústria i administradors de finques que volen resoldre el manteniment metàl·lic amb un únic interlocutor i la documentació al dia.',
        jobs: [
          'Indústria i naus',
          'Administradors de finques i comunitats',
          'Centres educatius i equipaments',
          'Empreses amb diversos locals',
        ],
        exampleProjects: [],
      },
      metal_furniture: {
        eyebrow: 'Per a empreses i negocis',
        title: 'Mobiliari metàl·lic per a negocis i hostaleria',
        description:
          'Fabriquem peces resistents per a bars, restaurants, comerços i espais professionals, amb un acabat coherent amb la imatge de cada negoci.',
        jobs: [
          'Taules, tamborets i taulells per a hostaleria',
          'Prestatgeries i separadors per a comerços',
          'Retolació metàl·lica corporativa',
          'Mobiliari per a terrasses',
        ],
        exampleProjects: ['expositores-metalicos-exposicion'],
      },
    },
  },
  en: {
    common: {
      highlightsTitle: 'Why companies work with us',
      examplesTitle: 'Examples of work for companies',
      primaryCta: 'How we work with companies',
      secondaryCta: 'Request a quote as a company',
    },
    byService: {
      metalwork: {
        eyebrow: 'For companies and industry',
        title: 'Metalwork for warehouses, buildings and schools',
        description:
          'We also work for construction companies, property managers, industry and schools. We fabricate in our own workshop and install with the same team, with the documentation needed to access the site.',
        jobs: [
          'Sliding and swing doors for warehouses',
          'Railings and grilles for buildings and residential communities',
          'Fencing and enclosures for plots',
          'Steel stairs for technical areas',
        ],
        exampleProjects: ['puerta-corredera-nave', 'barandillas-rampas-centro-educativo'],
      },
      metal_structures: {
        eyebrow: 'For companies and industry',
        title: 'Structural reinforcement and steel structures for construction and industry',
        description:
          'We work for construction companies, installers and industry. We carry out structural reinforcement: we install steel beams and columns and weld columns at foundation level. We follow drawings or the site engineer’s instructions when the project requires it, and fabricate and install with our own team.',
        jobs: [
          'Structural reinforcement in construction and renovation',
          'Installing steel beams and columns',
          'Welding columns at foundation level',
          'Supports and bases for installations',
          'Extensions and on-site structures',
          'Canopies and enclosures for entrances and warehouses',
        ],
        exampleProjects: ['soportes-metalicos-instalacion-gas', 'ampliacion-estructural-parking'],
      },
      welding: {
        eyebrow: 'For companies and industry',
        title: 'Workshop and on-site welding for companies',
        description:
          'We support construction companies, installers and industry with welding work on iron and steel, both in our workshop and on site.',
        jobs: [
          'On-site structural welding',
          'Welding columns at foundation level',
          'Reinforcement with steel beams and columns',
          'Supports and parts for installations',
          'Repair of structures',
          'Modifications to existing metal elements',
        ],
        exampleProjects: ['soportes-metalicos-instalacion-gas', 'ampliacion-estructural-parking'],
      },
      industrial_bases: {
        eyebrow: 'For companies and industry',
        title: 'A reliable workshop for your installations',
        description:
          'We work for installers, engineering firms, industry and construction companies. We fabricate to your measurements and on the agreed deadline, with the documentation needed to access the site or plant.',
        jobs: [
          'Gas and other installation companies',
          'Industry and warehouses',
          'Engineering and technical offices',
          'Construction companies',
        ],
        exampleProjects: [],
      },
      custom_parts: {
        eyebrow: 'For companies and industry',
        title: 'A regular supplier for your parts',
        description:
          'We work for companies that need metal parts occasionally or on a regular basis. We fabricate to your measurements and only accept deadlines we can meet.',
        jobs: [
          'Installation companies',
          'Industry and plant maintenance',
          'Engineering and technical offices',
          'Construction and renovation companies',
        ],
        exampleProjects: [],
      },
      structural_reinforcement: {
        eyebrow: 'For construction companies and businesses',
        title: 'Reinforcement for builders, renovators and property managers',
        description:
          'We support construction and renovation companies on site, with the documentation needed to access the site and direct contact with the people doing the work.',
        jobs: [
          'Construction and renovation companies',
          'Property managers and residential communities',
          'Architects and engineering firms',
          'Industry and industrial warehouses',
        ],
        exampleProjects: [],
      },
      maintenance_repair: {
        eyebrow: 'For companies and property managers',
        title: 'A regular workshop for your warehouses and buildings',
        description:
          'We work for companies, industry and property managers who want to sort out their metal maintenance with a single point of contact and all the paperwork up to date.',
        jobs: [
          'Industry and warehouses',
          'Property managers and residential communities',
          'Schools and public facilities',
          'Companies with several premises',
        ],
        exampleProjects: [],
      },
      metal_furniture: {
        eyebrow: 'For companies and businesses',
        title: 'Metal furniture for businesses and hospitality',
        description:
          'We make sturdy pieces for bars, restaurants, shops and professional spaces, with a finish that fits each business’s image.',
        jobs: [
          'Tables, stools and counters for hospitality',
          'Shelving and dividers for shops',
          'Corporate metal signage',
          'Furniture for terraces',
        ],
        exampleProjects: ['expositores-metalicos-exposicion'],
      },
    },
  },
};
