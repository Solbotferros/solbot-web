const businessInfo = {
  taxId: 'B22794697',

  foundingDate: '2023-07-10',
  name: 'Solbot Ferros, S.L.',
  shortName: 'Solbot Ferros',
  description:
    'Empresa especializada en carpintería metálica, estructuras metálicas y soldadura profesional para proyectos residenciales, comerciales e industriales en Barcelona, Maresme y Vallès.',

  logo: '/brand/logo.png',
  image: '/images/og-solbot-ferros.jpg',
  // Fotos para los datos estructurados (Google recomienda 16:9, 4:3 y 1:1)
  schemaImages: [
    '/images/pergola-metalica-solbot-ferros-16x9.jpg',
    '/images/pergola-metalica-solbot-ferros-4x3.jpg',
    '/images/pergola-metalica-solbot-ferros-1x1.jpg',
  ],

  // Taller (contacto y mapa)
  address: 'Camí del Crist, 08339 Vilassar de Mar, Barcelona, España',
  // Domicilio social (textos legales)
  registeredAddress: 'Carrer Sant Jaume, 3, 08911 Badalona, Barcelona, España',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Solbot%20Ferros%20S.L.&query_place_id=ChIJQR6DVFG3pBIR3StC47RfeB4',
  googleBusinessProfile: 'https://share.google/PvFumdu05GmasncEs',

  lat: 41.5069854,
  lng: 2.371105,

  priceRange: '€€',

  areaServed: ['Barcelona', 'Maresme', 'Barcelonès', 'Vallès Oriental', 'Vallès Occidental'],

  services: [
    'Estructuras metálicas',
    'Refuerzos estructurales metálicos',
    'Bancadas y soportes metálicos',
    'Fabricación de piezas metálicas a medida',
    'Carpintería metálica',
    'Soldadura profesional',
    'Rejas metálicas',
    'Barandillas metálicas',
    'Puertas metálicas',
    'Cerramientos metálicos',
    'Pérgolas metálicas',
  ],

  languages: ['Spanish', 'Catalan', 'English'],

  phone: {
    prefix: '+34',
    number: '603211594',
  },

  email: 'solbotferros@gmail.com',

  socialMedia: {
    instagram: {
      url: 'https://www.instagram.com/solbot.ferros',
      username: 'solbot.ferros',
    },
  },

  openingHours: [
    {
      days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
      intervals: [
        { opens: '08:00', closes: '13:30' },
        { opens: '15:00', closes: '18:00' },
      ],
    },
    {
      days: ['saturday'],
      intervals: [{ opens: '09:00', closes: '13:00' }],
    },
    {
      days: ['sunday'],
      intervals: [],
    },
  ],

  reviews: {
    google: {
      url: 'https://maps.app.goo.gl/QyQbVbHVUpwPBNkK6',
      rating: 5.0,
      totalReviews: 17,
    },
  },
};

export default businessInfo;
