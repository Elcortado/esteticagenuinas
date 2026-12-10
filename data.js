/*
 * Fuente única de contenido editable.
 * Los campos vacíos son intencionales: no fueron publicados ni proporcionados.
 */
const SITE_CONFIG = {
  brand: "Estética Genuinas",
  founder: "Karla Malina",
  role: "Dermatocosmiatra y esteticista",
  tagline: "Cuidado consciente para tu piel, en cada etapa.",
  description:
    "Un espacio de atención personalizada para acompañarte en el cuidado integral de la piel, con tratamientos pensados para vos.",
  phone: "",
  whatsapp: "5493644734226",
  whatsappDisplay: "3644734226",
  email: "",
  address: "Chubut 401, H3700 Sáenz Peña, Chaco",
  city: "Sáenz Peña, Chaco",
  instagram: "",
  facebook: "",
  hours: "Lunes a viernes de 09:00 a 18:00 · Sábados de 09:00 a 13:00",
  heroVideo: "assets/image_20261209_221452.mp4",
  logoImage: "assets/logo-realista.png",
};

const TREATMENTS = [
  {
    id: "depilacion-laser",
    category: "Depilación",
    eyebrow: "Tecnología y cuidado",
    name: "Depilación láser",
    description:
      "Tratamiento orientado a la reducción progresiva y duradera del vello mediante tecnología láser. También contribuye a mejorar la textura y apariencia de la piel.",
    icon: "laser",
    tone: "rose",
    image: "https://images.unsplash.com/photo-1700760933574-9f0f4ea9aa3b?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Tratamiento de depilación láser sobre la pierna",
    audience: "Consultá con el equipo para conocer si es adecuado para vos.",
  },
  {
    id: "limpieza-facial-profunda",
    category: "Faciales",
    eyebrow: "Renovación y luminosidad",
    name: "Limpieza facial profunda",
    description:
      "Tratamiento destinado a eliminar impurezas, células muertas, puntos negros y exceso de sebo. Favorece la renovación celular y mejora la luminosidad de la piel.",
    details: ["Extracción de puntos negros", "Alta frecuencia facial", "Cuidado para pieles sensibles e irritadas", "Complementos para acné y seborrea"],
    icon: "sparkles",
    tone: "peach",
    image: "https://images.unsplash.com/photo-1761718210089-ba3bb5ccb54f?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Persona recibiendo una limpieza facial",
    audience: "Para quienes buscan una piel más limpia, luminosa y equilibrada.",
  },
  {
    id: "dermaplaning",
    category: "Faciales",
    eyebrow: "Piel suave y uniforme",
    name: "Dermaplaning",
    description:
      "Procedimiento de exfoliación facial que elimina células muertas y vello superficial, favoreciendo una piel más suave, uniforme y luminosa.",
    icon: "feather",
    tone: "lilac",
    image: "https://images.unsplash.com/photo-1696671296367-1549e8236fe4?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Cuidado facial sobre la piel",
    audience: "Consultá para evaluar las necesidades actuales de tu piel.",
  },
  {
    id: "microneedling",
    category: "Faciales",
    eyebrow: "Inducción de colágeno",
    name: "Microneedling",
    subname: "Inducción de colágeno",
    description:
      "Tratamiento mediante micropunciones que estimulan los procesos naturales de regeneración cutánea y producción de colágeno y elastina, favoreciendo la mejora de la textura y apariencia de la piel.",
    icon: "renew",
    tone: "sand",
    image: "https://images.unsplash.com/photo-1761819920857-7edc5e808fd3?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Procedimiento de microneedling facial",
    audience: "La indicación y el abordaje se definen con asesoramiento profesional.",
  },
  {
    id: "alta-frecuencia-capilar",
    category: "Capilares",
    eyebrow: "Cuidado del cuero cabelludo",
    name: "Alta frecuencia capilar",
    description:
      "Tratamiento orientado al cuidado del cuero cabelludo y fortalecimiento capilar. Busca mejorar la oxigenación, estimular el cuero cabelludo y contribuir al cuidado del cabello.",
    icon: "leaf",
    tone: "mint",
    image: "https://images.unsplash.com/photo-1754272465517-40a81b4b9f13?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Productos y cuidado capilar",
    audience: "Consultá para conocer el acompañamiento indicado para tu caso.",
  },
  {
    id: "rutina-domiciliaria",
    category: "Asesoramiento",
    eyebrow: "Continuidad en casa",
    name: "Rutinas de cuidado domiciliario",
    description:
      "Servicio de acompañamiento personalizado para continuar en casa los cuidados realizados en cabina.",
    details: ["Recomendaciones de productos", "Rutinas adaptadas a cada tipo de piel", "Acompañamiento para mantener y potenciar resultados"],
    icon: "home",
    tone: "cream",
    image: "https://images.unsplash.com/photo-1773565744218-d8d11de58362?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Productos para una rutina de cuidado de la piel",
    audience: "Para quienes quieren sostener sus cuidados entre sesiones.",
  },
];

const FAQS = [
  {
    question: "¿Cómo consulto por un tratamiento?",
    answer: "Podés usar cualquiera de los botones de consulta para dejar tu mensaje. El equipo de Estética Genuinas te responderá con la información disponible y los próximos pasos.",
  },
  {
    question: "¿Los tratamientos tienen precio publicado?",
    answer: "No hay precios publicados en la información disponible. El valor y la disponibilidad deben consultarse directamente con el equipo.",
  },
  {
    question: "¿Puedo pedir una rutina para mi piel?",
    answer: "Sí podés solicitar asesoramiento sobre cuidado domiciliario. La recomendación debe definirse de manera personalizada con el equipo.",
  },
  {
    question: "¿La solicitud de turno queda confirmada automáticamente?",
    answer: "No. El formulario prepara una consulta y el turno queda sujeto a confirmación del equipo.",
  },
];

const TESTIMONIALS = [];

const CATEGORIES = ["Todos", ...new Set(TREATMENTS.map((treatment) => treatment.category))];
