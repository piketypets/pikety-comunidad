// Datos inventados ambientados en Panamá (USD), tomados del contenido de la guía visual.

// Solo las 16 URLs ya existentes en el proyecto, agrupadas por afinidad visual.
const FOTO = {
  playa: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
  gato: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80",
  grooming: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=600&q=80",
  restaurante: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80",
  perroDorado: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=600&q=80",
  perroMarron: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=600&q=80",
  perroLengua: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80",
  dosPerros: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80",
  perroFlor: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80",
  cafeteria: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80",
  cachorro: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80",
  personaGato: "https://images.unsplash.com/photo-1583511655826-05700d52f4d9?auto=format&fit=crop&w=600&q=80",
  goldenOutdoor: "https://images.unsplash.com/photo-1588022274642-f238f77ec193?auto=format&fit=crop&w=600&q=80",
  clinicaA: "https://images.unsplash.com/photo-1596272875729-ed2ff7d6d9c5?auto=format&fit=crop&w=600&q=80",
  clinicaB: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=600&q=80",
  clinicaC: "https://images.unsplash.com/photo-1700665537650-1bf37979aae0?auto=format&fit=crop&w=600&q=80",
};

// Fotos de contexto de producto (sin retratos genéricos de mascotas), verificadas HTTP 200.
const FOTO_PROD = {
  cuencoPerros: "https://images.unsplash.com/photo-1676193866128-03a926df76ef?auto=format&fit=crop&w=600&q=80",
  cuencoDetalle: "https://images.unsplash.com/photo-1695169954725-fa757fd7315c?auto=format&fit=crop&w=600&q=80",
  gatoPlato: "https://images.unsplash.com/photo-1762006496712-30db6d0b5c30?auto=format&fit=crop&w=600&q=80",
  gatoSeco: "https://images.unsplash.com/photo-1764576504536-dbdfa4cb1d9a?auto=format&fit=crop&w=600&q=80",
  premiosHueso: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?auto=format&fit=crop&w=600&q=80",
  premiosCuenco: "https://images.unsplash.com/photo-1565674244283-993fb27a215f?auto=format&fit=crop&w=600&q=80",
  huesoKong: "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?auto=format&fit=crop&w=600&q=80",
  pelucheElefante: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=600&q=80",
  champuBlanco: "https://images.unsplash.com/photo-1740046701720-1601d477326a?auto=format&fit=crop&w=600&q=80",
  frascoMesa: "https://images.unsplash.com/photo-1597931752949-98c74b5b159f?auto=format&fit=crop&w=600&q=80",
  locionFrasco: "https://images.unsplash.com/photo-1704307068094-c2c88c467014?auto=format&fit=crop&w=600&q=80",
  botellaAzul: "https://images.unsplash.com/photo-1673482192758-7d3ae2b716f3?auto=format&fit=crop&w=600&q=80",
  collarCuero: "https://images.unsplash.com/photo-1546687813-3fcc1c363a07?auto=format&fit=crop&w=600&q=80",
  correaNegra: "https://images.unsplash.com/photo-1555265626-8ed04bde01a1?auto=format&fit=crop&w=600&q=80",
  correaBoca: "https://images.unsplash.com/photo-1683444066011-bb456c79d79d?auto=format&fit=crop&w=600&q=80",
  cachorroCorrea: "https://images.unsplash.com/photo-1760615303236-e5923d66a450?auto=format&fit=crop&w=600&q=80",
  casetaMadera: "https://images.unsplash.com/photo-1749703050879-ee1c2eb5d5e9?auto=format&fit=crop&w=600&q=80",
  baneraToalla: "https://images.unsplash.com/photo-1647002380358-fc70ed2f04e0?auto=format&fit=crop&w=600&q=80",
  suplementos: "https://images.unsplash.com/photo-1606235357537-84aea24d4c4f?auto=format&fit=crop&w=600&q=80",
  instrumentoMedico: "https://images.unsplash.com/photo-1647853042468-a152e59ab9b2?auto=format&fit=crop&w=600&q=80",
  secadorPelo: "https://images.unsplash.com/photo-1727510190155-51abda425a82?auto=format&fit=crop&w=600&q=80",
  baneraPerro: "https://images.unsplash.com/photo-1583534778255-5d67d3dcf95d?auto=format&fit=crop&w=600&q=80",
  cepilloDientes: "https://images.unsplash.com/photo-1632236705239-ac6f4908638d?auto=format&fit=crop&w=600&q=80",
};

export const NAV_ITEMS = [
  { id: "comunidad", label: "Comunidad", active: true },
  { id: "negocios", label: "Negocios", active: false, destino: "/categoria/negocios" },
  { id: "productos", label: "Productos", active: false, destino: "/categoria/productos" },
];

export const DESKTOP_ACCESS = [
  {
    id: "negocios-locales",
    title: "Negocios locales",
    description: "Guarderías, hoteles, baño y entrenamiento",
    target: "sec-negocios",
    categoria: "guarderias",
    iconColor: "green",
  },
  {
    id: "paquetes-rinden",
    title: "Paquetes que rinden",
    description: "10 días de hotel + 2 baños y planes",
    target: "sec-paquetes",
    categoria: "todas",
    iconColor: "orange",
  },
  {
    id: "productos-comida",
    title: "Productos y comida",
    description: "Juguetes, alimento y accesorios, sin carrito",
    target: "sec-productos",
    categoria: "tiendas",
    iconColor: "text",
  },
];

export const CATEGORIAS = [
  { value: "todas", label: "Todas las categorías" },
  { value: "guarderias", label: "Guarderías y hoteles" },
  { value: "bano", label: "Baño y peluquería" },
  { value: "entrenamiento", label: "Entrenamiento" },
  { value: "tiendas", label: "Tiendas" },
  { value: "veterinarias", label: "Veterinarias" },
  { value: "petfriendly", label: "Sitios pet friendly" },
  { value: "adopcion", label: "Adopción" },
  { value: "perdidas", label: "Perdidas" },
];

export const MASCOTAS = [
  { value: "todos", label: "Todos" },
  { value: "perro", label: "Perro" },
  { value: "gato", label: "Gato" },
];

export const ZONAS = [
  { value: "todas", label: "Todas las zonas" },
  { value: "San Francisco", label: "San Francisco" },
  { value: "Costa del Este", label: "Costa del Este" },
  { value: "Bella Vista", label: "Bella Vista" },
  { value: "Condado del Rey", label: "Condado del Rey" },
];

export const CATEGORY_CIRCLES = [
  {
    cat: "guarderias",
    label: "Guarderías y hoteles",
    section: "sec-negocios",
    img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=300&q=80",
    ring: "green",
  },
  {
    cat: "bano",
    label: "Baño y peluquería",
    section: "sec-negocios",
    img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=300&q=80",
    ring: "green",
  },
  {
    cat: "entrenamiento",
    label: "Entrenamiento",
    section: "sec-negocios",
    img: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=300&q=80",
    ring: "green",
  },
  {
    cat: "tiendas",
    label: "Tiendas",
    section: "sec-productos",
    img: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=300&q=80",
    ring: "green",
  },
  {
    cat: "veterinarias",
    label: "Veterinarias",
    section: "sec-veterinarias",
    img: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=300&q=80",
    ring: "light",
  },
  {
    cat: "petfriendly",
    label: "Sitios pet friendly",
    section: "sec-comunidad",
    img: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=300&q=80",
    ring: "light",
  },
  {
    cat: "adopcion",
    label: "Adopción",
    section: "sec-comunidad",
    img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=300&q=80",
    ring: "light",
  },
  {
    cat: "perdidas",
    label: "Perdidas",
    section: "sec-perdidas",
    img: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=300&q=80",
    ring: "light",
  },
];

export const PACKAGES = [
  {
    id: 1,
    tag: "Hotel + Baño",
    zone: "San Francisco",
    title: "10 días de hotel + 2 baños",
    description:
      "Hospedaje supervisado con reportes diarios y 2 baños completos con secado. Vigencia 30 días.",
    price: "Desde $185 USD",
    subtitle: "Hotel Canino El Parque · San Francisco",
    detail:
      "Incluye 10 noches de estancia y 2 baños completos. Tarifas según tamaño de mascota se consultan en la landing del proveedor.",
    img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80",
    action: "Ver landing de ejemplo",
  },
  {
    id: 2,
    tag: "Guardería",
    zone: "Costa del Este",
    title: "Pase de 12 días de guardería",
    description:
      "12 jornadas diurnas de socialización y recreación guiada con control de cupos. Vigencia mensual.",
    price: "Desde $140 USD",
    subtitle: "Club Patas del Este · Costa del Este",
    detail:
      "Acceso a 12 días de guardería durante el mes calendario. Sin cobros ni carrito dentro de Pikety Comunidad.",
    img: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80",
    action: "Ver landing de ejemplo",
  },
  {
    id: 3,
    tag: "Grooming",
    zone: "Bella Vista",
    title: "Plan mensual baño y corte",
    description:
      "2 baños sanitarios y 1 corte higiénico al mes con secado suave y limpieza de oídos.",
    price: "Desde $65 USD",
    subtitle: "Estética Espuma & Pelos · Bella Vista",
    detail:
      "Plan mensual ideal para mantener higiene y pelaje saludable. Reserva directa en la landing del negocio.",
    img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=80",
    action: "Ver landing de ejemplo",
  },
];

export const BIZ_DATA = [
  {
    id: 1,
    nombre: "Hotel Canino El Parque",
    categoria: "Guarderías y hoteles",
    catKey: "guarderias",
    zona: "San Francisco",
    precio: "Desde $25 USD/noche",
    tipo: ["perro", "gato"],
    img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80",
    desc: "Habitaciones climatizadas, control de cupos y paquetes de estancia con reportes diarios.",
  },
  {
    id: 2,
    nombre: "Club Patas del Este",
    categoria: "Guarderías y hoteles",
    catKey: "guarderias",
    zona: "Costa del Este",
    precio: "Desde $18 USD/día",
    tipo: ["perro"],
    img: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80",
    desc: "Guardería diurna con áreas supervisadas y opción de baño al finalizar la jornada.",
  },
  {
    id: 3,
    nombre: "Estética Espuma & Pelos",
    categoria: "Baño y peluquería",
    catKey: "bano",
    zona: "Bella Vista",
    precio: "Desde $22 USD",
    tipo: ["perro", "gato"],
    img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=600&q=80",
    desc: "Baño sanitario, corte de raza y secado tranquilo con aviso al dueño.",
  },
  {
    id: 4,
    nombre: "Academia Paso Firme",
    categoria: "Entrenamiento",
    catKey: "entrenamiento",
    zona: "Condado del Rey",
    precio: "Desde $30 USD/sesión",
    tipo: ["perro"],
    img: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=600&q=80",
    desc: "Entrenamiento con refuerzo positivo, obediencia básica y socialización guiada.",
  },
];

export const VETS_DATA = [
  {
    id: 1,
    nombre: "Clínica Huellas San Francisco",
    zona: "San Francisco",
    servicios: "Consultas · Vacunación",
    precio: "Consulta desde $25 USD",
    img: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80",
    desc: "Consultas generales, vacunación y desparasitaciones con historial digital.",
  },
  {
    id: 2,
    nombre: "VetCare Costa del Este",
    zona: "Costa del Este",
    servicios: "Hospitalización · Consultas",
    precio: "Consulta desde $30 USD",
    img: "https://images.unsplash.com/photo-1583511655826-05700d52f4d9?auto=format&fit=crop&w=600&q=80",
    desc: "Atención clínica integral y área de hospitalización monitoreada.",
  },
  {
    id: 3,
    nombre: "Centro Veterinario Bella Vista",
    zona: "Bella Vista",
    servicios: "Desparasitación · Vacunas",
    precio: "Consulta desde $22 USD",
    img: "https://images.unsplash.com/photo-1596272875729-ed2ff7d6d9c5?auto=format&fit=crop&w=600&q=80",
    desc: "Controles preventivos, desparasitación y seguimiento periódico.",
  },
  {
    id: 4,
    nombre: "Hospital Mascota del Rey",
    zona: "Condado del Rey",
    servicios: "Hospitalización · Vacunación",
    precio: "Consulta desde $28 USD",
    img: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=600&q=80",
    desc: "Atención médica para perros y gatos con control de expediente.",
  },
];

export const PROD_DATA = [
  {
    id: 1,
    nombre: "Alimento balanceado adulto",
    categoria: "Alimento",
    precio: "Ref. desde $14 USD",
    img: FOTO_PROD.cuencoPerros,
    desc: "Fórmulas nutritivas disponibles en tiendas locales aliadas en Panamá.",
  },
  {
    id: 2,
    nombre: "Juguetes interactivos",
    categoria: "Juguetes",
    precio: "Ref. desde $9 USD",
    img: FOTO_PROD.huesoKong,
    desc: "Opciones de estimulación y juego seguro para perros y gatos.",
  },
  {
    id: 3,
    nombre: "Higiene y cuidado diario",
    categoria: "Farmacia / Higiene",
    precio: "Ref. desde $12 USD",
    img: FOTO_PROD.champuBlanco,
    desc: "Champús suaves, cepillos y artículos de higiene preventiva.",
  },
  {
    id: 4,
    nombre: "Arneses y correas de paseo",
    categoria: "Accesorios",
    precio: "Ref. desde $16 USD",
    img: FOTO_PROD.collarCuero,
    desc: "Diseño cómodo y resistente para caminatas diarias.",
  },
];

export const ADOPT_DATA = [
  {
    id: 1,
    nombre: "Luna",
    edad: "8 meses",
    zona: "San Francisco",
    refugio: "Refugio Patitas Panamá",
    img: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=600&q=80",
    desc: "Luna es juguetona, cariñosa y ya cuenta con sus vacunas al día. Lista para un hogar amoroso.",
  },
  {
    id: 2,
    nombre: "Max",
    edad: "2 años",
    zona: "Condado del Rey",
    refugio: "Hogar Seguro PTY",
    img: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80",
    desc: "Max es tranquilo, noble y muy obediente. Disfruta paseos calmados y tardes en familia.",
  },
  {
    id: 3,
    nombre: "Michi",
    edad: "5 meses",
    zona: "Bella Vista",
    refugio: "Rescate Felino Centro",
    img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80",
    desc: "Michi es curioso, limpio y le encanta descansar junto a la ventana.",
  },
  {
    id: 4,
    nombre: "Rocco",
    edad: "1 año",
    zona: "Costa del Este",
    refugio: "Huellas del Este",
    img: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=600&q=80",
    desc: "Rocco es alegre y sociable con otros perros. Ideal para personas activas.",
  },
];

export const FRIENDLY_DATA = [
  {
    id: 1,
    nombre: "Café Ladrido",
    tipoLugar: "Cafetería con terraza",
    zona: "Bella Vista",
    img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80",
    desc: "Terraza sombreada con estación de agua fresca para tu mascota.",
  },
  {
    id: 2,
    nombre: "Parque Omar Zona Verde",
    tipoLugar: "Parque al aire libre",
    zona: "San Francisco",
    img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80",
    desc: "Amplios senderos y áreas verdes para caminatas seguras.",
  },
  {
    id: 3,
    nombre: "Terraza Brisa",
    tipoLugar: "Restaurante",
    zona: "Costa del Este",
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80",
    desc: "Mesas exteriores cómodas para disfrutar en compañía de tu perro.",
  },
  {
    id: 4,
    nombre: "Paseo del Rey",
    tipoLugar: "Plaza pet friendly",
    zona: "Condado del Rey",
    img: FOTO.goldenOutdoor,
    desc: "Recorrido abierto con espacios amplios para pasear por la tarde.",
  },
];

export const LOST_DATA = [
  {
    nombre: "Canela",
    detalle: "Perra mediana color miel · collar verde",
    zona: "San Francisco",
    estado: "Vista hace 2 horas",
  },
  {
    nombre: "Nube",
    detalle: "Gato blanco de ojos claros",
    zona: "Bella Vista",
    estado: "Reportado ayer",
  },
  {
    nombre: "Bruno",
    detalle: "Perro negro pequeño · sin collar",
    zona: "Condado del Rey",
    estado: "Vista esta mañana",
  },
];

export const SOON_ITEMS = [
  {
    id: "programas-entrenamiento",
    badge: "Próximamente",
    title: "Programas de entrenamiento",
    description:
      "Rutas guiadas de socialización y obediencia básica con academias locales.",
  },
  {
    id: "encuentros",
    badge: "Tindog",
    note: "Nombre en revisión",
    title: "Encuentros entre mascotas",
    description:
      "Espacio para conocer otras mascotas en paseos y parques de tu zona.",
  },
  {
    id: "pikety-lovers",
    badge: "Próximamente",
    title: "Pikety Lovers",
    description:
      "Foros, guías y comunidad para compartir y aprender sobre cuidado responsable.",
  },
  {
    id: "padrinazgo",
    badge: "Próximamente",
    title: "Padrinazgo",
    description: "Apoyo solidario para refugios y mascotas en recuperación.",
  },
];

export const INSURANCE_BANNER = {
  badge: "Seguro para mascotas",
  title: "Porque quererlo también es protegerlo ante cualquier imprevisto",
  subtitle: "Planes pensados para consultas, emergencias y cuidado diario en tu país.",
  pills: ["Urgencias", "Consultas", "Cobertura en USD"],
  button: "Quiero asegurar a mi mascota",
  closing: "Sin trámites eternos · Ideal para perros y gatos",
  dogBig:
    "https://images.unsplash.com/photo-1588022274642-f238f77ec193?auto=format&fit=crop&w=400&q=80",
  cat:
    "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400&q=80",
  dogSmall:
    "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=400&q=80",
  vet:
    "https://images.unsplash.com/photo-1700665537650-1bf37979aae0?auto=format&fit=crop&w=400&q=80",
  ownerDog:
    "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=400&q=80",
  subtitleModal: "Seguros para mascotas · Panamá",
  desc: "Cobertura informativa para consultas, emergencias y cuidado diario. Consulta planes y condiciones con aliados locales.",
  modalBadge: "Próximamente",
  action: "Conocer planes",
};

export const FOOTER_ENLACES = [
  "Paquetes destacados",
  "Negocios y servicios",
  "Veterinarias",
  "Productos",
];
export const FOOTER_COMUNIDAD = [
  "Adopción",
  "Sitios pet friendly",
  "Mascotas perdidas",
  "Próximamente",
];

// Planes inventados de seguros para mascotas (USD). Total anual = mensual x 12.
export const INSURANCE_BRANDS = ["Todas", "Seguro Huella", "Patitas Protegidas"];

export const INSURANCE_PLANS = [
  {
    id: "huella-basica",
    marca: "Seguro Huella",
    nombre: "Huella Básica",
    mensual: 6,
    anual: 72,
    coberturas: ["Consultas veterinarias", "Vacunas anuales", "Asistencia telefónica"],
    incluye: ["1 consulta al mes", "Vacunas de rutina", "Orientación veterinaria"],
    noIncluye: ["Cirugías", "Hospitalización", "Urgencias en el extranjero"],
    recomendado: false,
  },
  {
    id: "huella-plus",
    marca: "Seguro Huella",
    nombre: "Huella Plus",
    mensual: 12,
    anual: 144,
    coberturas: ["Consultas sin límite", "Urgencias 24/7", "Descuento en farmacia"],
    incluye: ["Consultas sin límite", "Urgencias 24/7", "20% en medicamentos"],
    noIncluye: ["Cirugías complejas", "Cuidado dental"],
    recomendado: true,
  },
  {
    id: "huella-total",
    marca: "Seguro Huella",
    nombre: "Huella Total",
    mensual: 22,
    anual: 264,
    coberturas: ["Urgencias 24/7", "Hospitalización", "Cirugías cubiertas"],
    incluye: ["Urgencias 24/7", "Hospitalización hasta 5 días", "Cirugías cubiertas"],
    noIncluye: ["Enfermedades preexistentes", "Cobertura internacional"],
    recomendado: false,
  },
  {
    id: "patitas-esencial",
    marca: "Patitas Protegidas",
    nombre: "Patitas Esencial",
    mensual: 7,
    anual: 84,
    coberturas: ["Chequeo mensual", "Vacunas anuales", "Desparasitación"],
    incluye: ["1 chequeo al mes", "Vacunas anuales", "Desparasitación semestral"],
    noIncluye: ["Urgencias", "Cirugías"],
    recomendado: false,
  },
  {
    id: "patitas-cuidado",
    marca: "Patitas Protegidas",
    nombre: "Patitas Cuidado",
    mensual: 14,
    anual: 168,
    coberturas: ["Consultas", "Urgencias 24/7", "Exámenes básicos"],
    incluye: ["Consultas sin límite", "Urgencias 24/7", "Exámenes básicos"],
    noIncluye: ["Hospitalización prolongada", "Cirugías especializadas"],
    recomendado: true,
  },
  {
    id: "patitas-completo",
    marca: "Patitas Protegidas",
    nombre: "Patitas Completo",
    mensual: 20,
    anual: 240,
    coberturas: ["Urgencias 24/7", "Hospitalización", "Cobertura dental"],
    incluye: ["Urgencias 24/7", "Hospitalización", "Limpieza dental anual"],
    noIncluye: ["Enfermedades preexistentes", "Cobertura internacional"],
    recomendado: false,
  },
];

// Proveedores inventados que simulan estar registrados en Pikety (Panamá, USD).
export const PROVIDERS = [
  {
    id: "hotel-canino-el-parque",
    nombre: "Hotel Canino El Parque",
    iniciales: "HC",
    logoColor: "green",
    categorias: ["guarderias"],
    zona: "San Francisco",
    precioNum: 25,
    precio: "Desde $25 USD/noche",
    horario: "Diurna y nocturna",
    disponibilidad: "Abierto",
    distancia: "1.2 km",
    opiniones: 152,
    foto: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80",
    descripcion:
      "Habitaciones climatizadas, control de cupos y paquetes de estancia con reportes diarios.",
    servicios: [
      {
        id: "hospedaje",
        nombre: "Hospedaje supervisado",
        descripcion: "Estancia con reportes diarios y atención las 24 horas.",
        precio: "Desde $25 USD/noche",
        precioNum: 25,
        accion: "Agendar",
      },
      {
        id: "paquete-10-dias",
        nombre: "10 días de hotel + 2 baños",
        descripcion: "Paquete mensual con 10 noches y 2 baños completos.",
        precio: "Desde $185 USD",
        precioNum: 185,
        accion: "Comprar",
      },
    ],
    productos: [],
  },
  {
    id: "club-patas-del-este",
    nombre: "Club Patas del Este",
    iniciales: "CP",
    logoColor: "orange",
    categorias: ["guarderias", "entrenamiento"],
    zona: "Costa del Este",
    precioNum: 18,
    precio: "Desde $18 USD/día",
    horario: "Diurno",
    disponibilidad: "Abierto",
    distancia: "1.5 km",
    opiniones: 100,
    foto: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80",
    descripcion:
      "Guardería diurna con áreas supervisadas y opción de baño al finalizar la jornada.",
    servicios: [
      {
        id: "guarderia-diurna",
        nombre: "Guardería diurna",
        descripcion: "Jornada de socialización y recreación guiada.",
        precio: "Desde $18 USD/día",
        precioNum: 18,
        accion: "Agendar",
      },
      {
        id: "pase-12-dias",
        nombre: "Pase de 12 días de guardería",
        descripcion: "12 jornadas diurnas con vigencia mensual.",
        precio: "Desde $140 USD",
        precioNum: 140,
        accion: "Comprar",
      },
    ],
    productos: [],
  },
  {
    id: "estetica-espuma-y-pelos",
    nombre: "Estética Espuma & Pelos",
    iniciales: "EE",
    logoColor: "light",
    categorias: ["bano"],
    zona: "Bella Vista",
    precioNum: 22,
    precio: "Desde $22 USD",
    horario: "Diurno",
    disponibilidad: "Abierto",
    distancia: "1.9 km",
    opiniones: 94,
    foto: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=600&q=80",
    descripcion:
      "Baño sanitario, corte de raza y secado tranquilo con aviso al dueño.",
    servicios: [
      {
        id: "bano-sanitario",
        nombre: "Baño sanitario",
        descripcion: "Baño completo con secado suave y limpieza de oídos.",
        precio: "Desde $22 USD",
        precioNum: 22,
        accion: "Agendar",
      },
      {
        id: "plan-mensual",
        nombre: "Plan mensual baño y corte",
        descripcion: "2 baños sanitarios y 1 corte higiénico al mes.",
        precio: "Desde $65 USD",
        precioNum: 65,
        accion: "Comprar",
      },
    ],
    productos: [
      {
        id: "champu-suave",
        nombre: "Champú suave",
        descripcion: "Fórmula suave para cuidado diario del pelaje.",
        precio: "Ref. desde $12 USD",
      },
    ],
  },
  {
    id: "academia-paso-firme",
    nombre: "Academia Paso Firme",
    iniciales: "AP",
    logoColor: "green",
    categorias: ["entrenamiento"],
    zona: "Condado del Rey",
    precioNum: 30,
    precio: "Desde $30 USD/sesión",
    horario: "Diurno",
    disponibilidad: "Abierto",
    distancia: "2.4 km",
    opiniones: 68,
    foto: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=600&q=80",
    descripcion:
      "Entrenamiento con refuerzo positivo, obediencia básica y socialización guiada.",
    servicios: [
      {
        id: "sesion-obediencia",
        nombre: "Sesión de obediencia básica",
        descripcion: "Entrenamiento individual con refuerzo positivo.",
        precio: "Desde $30 USD/sesión",
        precioNum: 30,
        accion: "Agendar",
      },
    ],
    productos: [],
  },
  {
    id: "tienda-patitas-panama",
    nombre: "Tienda Patitas Panamá",
    iniciales: "TP",
    logoColor: "orange",
    categorias: ["tiendas"],
    zona: "Bella Vista",
    precioNum: 9,
    precio: "Ref. desde $9 USD",
    horario: "Diurno",
    disponibilidad: "Abierto",
    distancia: "1.1 km",
    opiniones: 75,
    foto: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=600&q=80",
    descripcion:
      "Alimento, juguetes, higiene y accesorios para perros y gatos en Panamá.",
    servicios: [],
    productos: [
      {
        id: "alimento-adulto",
        nombre: "Alimento balanceado adulto",
        descripcion: "Fórmulas nutritivas para perros adultos.",
        precio: "Ref. desde $14 USD",
      },
      {
        id: "juguetes-interactivos",
        nombre: "Juguetes interactivos",
        descripcion: "Opciones de estimulación y juego seguro.",
        precio: "Ref. desde $9 USD",
      },
      {
        id: "arneses-correas",
        nombre: "Arneses y correas de paseo",
        descripcion: "Diseño cómodo y resistente para caminatas diarias.",
        precio: "Ref. desde $16 USD",
      },
    ],
  },
  {
    id: "clinica-huellas-san-francisco",
    nombre: "Clínica Huellas San Francisco",
    iniciales: "CH",
    logoColor: "green",
    categorias: ["veterinarias"],
    zona: "San Francisco",
    precioNum: 25,
    precio: "Consulta desde $25 USD",
    horario: "Diurno",
    disponibilidad: "Abierto",
    distancia: "1.4 km",
    opiniones: 120,
    foto: FOTO.clinicaC,
    descripcion:
      "Consultas generales, vacunación y desparasitaciones con historial digital.",
    servicios: [
      {
        id: "consulta-general",
        nombre: "Consulta general",
        descripcion: "Evaluación clínica y seguimiento preventivo.",
        precio: "Consulta desde $25 USD",
        precioNum: 25,
        accion: "Agendar",
      },
    ],
    productos: [],
  },
  {
    id: "vetcare-costa-del-este",
    nombre: "VetCare Costa del Este",
    iniciales: "VC",
    logoColor: "orange",
    categorias: ["veterinarias"],
    zona: "Costa del Este",
    precioNum: 30,
    precio: "Consulta desde $30 USD",
    horario: "Diurna y nocturna",
    disponibilidad: "Abierto",
    distancia: "1.7 km",
    opiniones: 88,
    foto: "https://images.unsplash.com/photo-1583511655826-05700d52f4d9?auto=format&fit=crop&w=600&q=80",
    descripcion:
      "Atención clínica integral y área de hospitalización monitoreada.",
    servicios: [
      {
        id: "consulta-integral",
        nombre: "Consulta integral",
        descripcion: "Revisión completa y plan de cuidado.",
        precio: "Consulta desde $30 USD",
        precioNum: 30,
        accion: "Agendar",
      },
    ],
    productos: [],
  },
  {
    id: "cafe-ladrido",
    nombre: "Café Ladrido",
    iniciales: "CL",
    logoColor: "green",
    categorias: ["petfriendly"],
    zona: "Bella Vista",
    precioNum: 0,
    precio: "Entrada libre",
    horario: "Diurno",
    disponibilidad: "Abierto",
    distancia: "1.3 km",
    opiniones: 61,
    foto: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80",
    descripcion:
      "Terraza sombreada con estación de agua fresca para tu mascota.",
    servicios: [
      {
        id: "mesa-terraza",
        nombre: "Mesa en terraza",
        descripcion: "Espacio al aire libre junto a tu mascota.",
        precio: "Entrada libre",
        precioNum: 0,
        accion: "Agendar",
      },
    ],
    productos: [],
  },
  {
    id: "parque-omar-zona-verde",
    nombre: "Parque Omar Zona Verde",
    iniciales: "PO",
    logoColor: "light",
    categorias: ["petfriendly"],
    zona: "San Francisco",
    precioNum: 0,
    precio: "Entrada libre",
    horario: "Diurno",
    disponibilidad: "Abierto",
    distancia: "2.0 km",
    opiniones: 47,
    foto: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80",
    descripcion: "Amplios senderos y áreas verdes para caminatas seguras.",
    servicios: [],
    productos: [],
  },
  {
    id: "refugio-patitas-panama",
    nombre: "Refugio Patitas Panamá",
    iniciales: "RP",
    logoColor: "orange",
    categorias: ["adopcion"],
    zona: "San Francisco",
    precioNum: 0,
    precio: "Adopción",
    horario: "Diurno",
    disponibilidad: "Abierto",
    distancia: "1.6 km",
    opiniones: 83,
    foto: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=600&q=80",
    descripcion: "Ficha de refugio aliado con mascotas listas para un hogar.",
    servicios: [
      {
        id: "visita-refugio",
        nombre: "Visita de adopción",
        descripcion: "Conoce a las mascotas disponibles en el refugio.",
        precio: "Adopción",
        precioNum: 0,
        accion: "Agendar",
      },
    ],
    productos: [],
  },
  {
    id: "red-apoyo-mascotas-perdidas",
    nombre: "Red de Apoyo Mascotas Perdidas",
    iniciales: "RA",
    logoColor: "light",
    categorias: ["perdidas"],
    zona: "San Francisco",
    precioNum: 0,
    precio: "Gratuito",
    horario: "Diurno",
    disponibilidad: "Abierto",
    distancia: "1.8 km",
    opiniones: 39,
    foto: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80",
    descripcion: "Reportes recientes por zona y apoyo comunitario.",
    servicios: [
      {
        id: "reportar-avistamiento",
        nombre: "Reportar avistamiento",
        descripcion: "Comparte un avistamiento con la red de apoyo.",
        precio: "Gratuito",
        precioNum: 0,
        accion: "Agendar",
      },
    ],
    productos: [],
  },
];

// Listados inventados de servicios (8 por categoría). Fotos reutilizadas del proyecto.
export const SERVICIOS_CATEGORIAS = new Set([
  "guarderias",
  "bano",
  "entrenamiento",
  "veterinarias",
]);

// Dos universos disjuntos: negocios (servicio/clínica/mascota) y productos (objeto/contexto de uso).
// Los productos se agrupan por categoría para que la foto corresponda a la ficha.
export const FOTOS_NEGOCIOS = [
  FOTO.clinicaC, FOTO.clinicaA, FOTO.grooming, FOTO.dosPerros,
  FOTO.perroFlor, FOTO.clinicaB, FOTO.perroDorado, FOTO.cachorro,
  FOTO.perroMarron, FOTO.personaGato, FOTO.goldenOutdoor, FOTO.gato,
  FOTO.perroLengua, FOTO.restaurante, FOTO.cafeteria, FOTO.playa,
];

const FOTOS_PRODUCTO_CATEGORIA = {
  Alimentos: [
    FOTO_PROD.cuencoPerros, FOTO_PROD.premiosCuenco, FOTO_PROD.gatoPlato,
    FOTO_PROD.cuencoDetalle, FOTO_PROD.gatoSeco, FOTO_PROD.premiosHueso,
  ],
  "Salud y farmacia": [
    FOTO_PROD.frascoMesa, FOTO_PROD.suplementos, FOTO_PROD.locionFrasco,
    FOTO_PROD.instrumentoMedico, FOTO_PROD.botellaAzul,
  ],
  "Higiene y cuidado": [
    FOTO_PROD.champuBlanco, FOTO_PROD.baneraToalla, FOTO_PROD.secadorPelo,
    FOTO_PROD.baneraPerro, FOTO_PROD.cepilloDientes,
  ],
  "Accesorios y estilo de vida": [
    FOTO_PROD.collarCuero, FOTO_PROD.huesoKong, FOTO_PROD.correaNegra,
    FOTO_PROD.pelucheElefante, FOTO_PROD.correaBoca, FOTO_PROD.cachorroCorrea,
    FOTO_PROD.casetaMadera,
  ],
};

export const FOTOS_PRODUCTOS = [
  ...new Set(Object.values(FOTOS_PRODUCTO_CATEGORIA).flat()),
];

// Ventana máxima de tarjetas visibles en el viewport (4 columnas × 3 filas en desktop).
const VENTANA_VISIBLE = 12;

// Reparto sobre la lista visible: prioriza la categoría y evita repetir portada
// dentro de cualquier ventana de 12 tarjetas, sin importar filtros ni orden.
export function asignarPortadas(tipo, items) {
  const pool = tipo === "productos" ? FOTOS_PRODUCTOS : FOTOS_NEGOCIOS;
  const usadas = [];
  const contador = {};
  return items.map((item) => {
    const clave = tipo === "productos" ? item.categoria : "negocios";
    const bucket =
      tipo === "productos"
        ? FOTOS_PRODUCTO_CATEGORIA[clave] || FOTOS_PRODUCTOS
        : FOTOS_NEGOCIOS;
    const n = contador[clave] || 0;
    contador[clave] = n + 1;
    const recientes = usadas.slice(-(VENTANA_VISIBLE - 1));
    let elegida = null;
    for (let k = 0; k < bucket.length; k++) {
      const candidata = bucket[(n + k) % bucket.length];
      if (!recientes.includes(candidata)) {
        elegida = candidata;
        break;
      }
    }
    if (!elegida) {
      elegida =
        pool.find((c) => !recientes.includes(c)) ||
        pool[n % pool.length];
    }
    usadas.push(elegida);
    return elegida;
  });
}

export function galeriaDesde(tipo, portada, categoria) {
  const bucket =
    tipo === "productos"
      ? FOTOS_PRODUCTO_CATEGORIA[categoria] || FOTOS_PRODUCTOS
      : FOTOS_NEGOCIOS;
  const i = Math.max(0, bucket.indexOf(portada));
  return [
    portada,
    bucket[(i + 1) % bucket.length],
    bucket[(i + 2) % bucket.length],
  ];
}

const BASE_SERVICIOS = [
  // Guarderías y hoteles (8)
  ["guarderias", "Residencia Canina Villa Verde", "San Francisco", "Calle 50 Este, San Francisco", "Diurna y nocturna", "1.2 km", 152, 25, "Hospedaje supervisado"],
  ["guarderias", "Patio de Colas del Este", "Costa del Este", "Avenida El Dorado, Costa del Este", "Diurno", "1.5 km", 100, 18, "Guardería diurna"],
  ["guarderias", "Casa Alameda para Mascotas", "Bella Vista", "Avenida Balboa, Bella Vista", "Diurna y nocturna", "1.9 km", 94, 28, "Hotel para mascotas"],
  ["guarderias", "Refugio de Siestas del Rey", "Condado del Rey", "Calle Condado del Rey, Panamá", "Diurno", "2.4 km", 68, 20, "Guardería diurna"],
  ["guarderias", "Posada Patitas de Obarrio", "Obarrio", "Calle 57 Este, Obarrio", "Diurna y nocturna", "1.1 km", 75, 24, "Hospedaje supervisado"],
  ["guarderias", "Jardín de Huellas Punta Pacífica", "Punta Pacífica", "Avenida Punta Pacífica, Panamá", "Diurno", "1.4 km", 120, 32, "Guardería diurna"],
  ["guarderias", "Hotel Colinas de Cáceres", "Cáceres", "Avenida Cáceres, Panamá", "Diurna y nocturna", "1.7 km", 88, 26, "Hotel para mascotas"],
  ["guarderias", "Rincón Feliz de Tumba Muerto", "Tumba Muerto", "Vía Tumba Muerto, Panamá", "Diurno", "1.3 km", 61, 19, "Guardería diurna"],
  // Baño y peluquería (8)
  ["bano", "Estética Espuma & Pelos", "Bella Vista", "Calle Aquilino de la Guardia, Bella Vista", "Diurno", "1.9 km", 94, 22, "Baño sanitario"],
  ["bano", "Salón Rizo y Cepillo", "San Francisco", "Calle 50 Este, San Francisco", "Diurno", "1.2 km", 83, 20, "Corte y peinado"],
  ["bano", "Baños Burbuja del Este", "Costa del Este", "Avenida El Dorado, Costa del Este", "Diurna y nocturna", "1.5 km", 112, 26, "Baño completo"],
  ["bano", "Peluquería Cola Suave", "Condado del Rey", "Calle Condado del Rey, Panamá", "Diurno", "2.4 km", 57, 18, "Corte higiénico"],
  ["bano", "Centro de Aseo Huella Limpia", "Obarrio", "Calle 57 Este, Obarrio", "Diurno", "1.1 km", 69, 21, "Baño sanitario"],
  ["bano", "Estilo Canino Marbella", "Marbella", "Avenida Balboa, Marbella", "Diurno", "1.7 km", 104, 25, "Corte y peinado"],
  ["bano", "Aseo y Secado Punta Pacífica", "Punta Pacífica", "Avenida Punta Pacífica, Panamá", "Diurna y nocturna", "1.4 km", 76, 24, "Baño completo"],
  ["bano", "Taller del Pelaje Feliz", "El Cangrejo", "Calle Vía España, El Cangrejo", "Diurno", "2.0 km", 48, 17, "Corte higiénico"],
  // Entrenamiento (8)
  ["entrenamiento", "Academia Paso Firme", "Condado del Rey", "Calle Condado del Rey, Panamá", "Diurno", "2.4 km", 68, 30, "Obediencia básica"],
  ["entrenamiento", "Club Patas del Este", "Costa del Este", "Avenida El Dorado, Costa del Este", "Diurno", "1.5 km", 100, 18, "Socialización guiada"],
  ["entrenamiento", "Escuela Oído Atento", "San Francisco", "Calle 50 Este, San Francisco", "Diurno", "1.2 km", 91, 28, "Entrenamiento con refuerzo"],
  ["entrenamiento", "Paseo y Disciplina Bella Vista", "Bella Vista", "Avenida Balboa, Bella Vista", "Diurna y nocturna", "1.9 km", 64, 24, "Paseo entrenado"],
  ["entrenamiento", "Aula de Colas Obarrio", "Obarrio", "Calle 57 Este, Obarrio", "Diurno", "1.1 km", 79, 27, "Obediencia básica"],
  ["entrenamiento", "Campo de Juegos Cáceres", "Cáceres", "Avenida Cáceres, Panamá", "Diurno", "1.7 km", 53, 22, "Socialización guiada"],
  ["entrenamiento", "Guía de Pasos Punta Pacífica", "Punta Pacífica", "Avenida Punta Pacífica, Panamá", "Diurno", "1.4 km", 86, 32, "Entrenamiento avanzado"],
  ["entrenamiento", "Taller Mascota Atenta", "El Cangrejo", "Calle Vía España, El Cangrejo", "Diurno", "2.0 km", 44, 20, "Obediencia básica"],
  // Veterinarias (8)
  ["veterinarias", "Clínica Huellas San Francisco", "San Francisco", "Calle 50 Este, San Francisco", "Diurno", "1.2 km", 152, 25, "Consulta general"],
  ["veterinarias", "VetCare Costa del Este", "Costa del Este", "Avenida El Dorado, Costa del Este", "Diurna y nocturna", "1.5 km", 100, 30, "Hospitalización"],
  ["veterinarias", "Centro Veterinario Bella Vista", "Bella Vista", "Avenida Balboa, Bella Vista", "Diurno", "1.9 km", 94, 22, "Vacunación"],
  ["veterinarias", "Hospital Mascota del Rey", "Condado del Rey", "Calle Condado del Rey, Panamá", "Diurna y nocturna", "2.4 km", 68, 28, "Consulta general"],
  ["veterinarias", "Clínica Patas de Obarrio", "Obarrio", "Calle 57 Este, Obarrio", "Diurno", "1.1 km", 120, 26, "Desparasitación"],
  ["veterinarias", "Centro Médico Marbella Pet", "Marbella", "Avenida Balboa, Marbella", "Diurno", "1.7 km", 88, 29, "Consulta general"],
  ["veterinarias", "Veterinaria Colinas Verdes", "Cáceres", "Avenida Cáceres, Panamá", "Diurna y nocturna", "1.4 km", 75, 24, "Urgencias"],
  ["veterinarias", "Consultorio Huella Viva", "El Cangrejo", "Calle Vía España, El Cangrejo", "Diurno", "2.0 km", 61, 21, "Vacunación"],
];

export const LINK_PROVEEDOR_EJEMPLO =
  "https://appclientesstaging.pikety.com/discover/specialists/10?type=1";

const PORTADAS_SERVICIOS = asignarPortadas("negocios", BASE_SERVICIOS);
export const SERVICE_LISTINGS = BASE_SERVICIOS.map((fila, i) => {
  const base = fila[7];
  const servicio = fila[8];
  const fotos = galeriaDesde("negocios", PORTADAS_SERVICIOS[i]);
  return {
    id: `servicio-${i + 1}`,
    categoria: fila[0],
    nombre: fila[1],
    zona: fila[2],
    direccion: fila[3],
    horario: fila[4],
    distancia: fila[5],
    opiniones: fila[6],
    precioNum: base,
    precio: `Desde $${base} USD`,
    precios: [
      { etiqueta: servicio, valor: `Desde $${base} USD` },
      { etiqueta: `${servicio} ampliado`, valor: `$${base + 10} USD` },
      { etiqueta: `${servicio} mensual`, valor: `$${base + 20} USD` },
    ],
    servicios: [{ nombre: servicio }],
    disponibilidad: "Abierto",
    foto: fotos[0],
    fotos,
    link: LINK_PROVEEDOR_EJEMPLO,
  };
});

export const PRODUCT_CATEGORIES = {
  Alimentos: [
    "seco",
    "húmedo",
    "semi-húmedo",
    "clínico / dietético",
    "BARF",
    "deshidratado / liofilizado",
  ],
  "Salud y farmacia": [
    "medicamentos y fármacos",
    "antiparasitarios",
    "vacunas",
    "vitaminas y suplementos",
    "laboratorio",
  ],
  "Higiene y cuidado": [
    "higiene y cuidado diario",
    "higiene y cosmética medicinal",
  ],
  "Accesorios y estilo de vida": [
    "accesorios",
    "alimentación y bebederos",
    "paseo y viaje",
    "descanso y confort",
    "juguetes y entretenimiento",
  ],
};

const TIENDAS_PRODUCTOS = [
  ["Tienda Patitas Panamá", "Bella Vista"],
  ["Farmacia Veterinaria Huella", "San Francisco"],
  ["Boutique Mascota Bella", "Bella Vista"],
  ["Mercado Pet del Este", "Costa del Este"],
  ["Casa Animal San Francisco", "San Francisco"],
  ["Tienda Cola Feliz", "Condado del Rey"],
];

const BASE_PRODUCTOS = [
  ["Alimento seco para perros adultos", "Fórmula equilibrada para energía diaria", 24, true, "Alimentos", "seco", "Perros", 0, true, 180, false],
  ["Alimento húmedo en lata para gatos", "Salsa suave con trozos seleccionados", 9, false, "Alimentos", "húmedo", "Gatos", 1, false, 140, false],
  ["Alimento semi-húmedo para cachorros", "Textura tierna para crecimiento", 16, false, "Alimentos", "semi-húmedo", "Perros", 2, false, 95, true],
  ["Dieta clínica renal para gatos", "Control mineral para cuidado renal", 38, false, "Alimentos", "clínico / dietético", "Gatos", 3, false, 60, false],
  ["Mix BARF para perros", "Carne, vegetales y suplementos naturales", 22, false, "Alimentos", "BARF", "Perros", 4, true, 75, false],
  ["Alimento deshidratado para gatos", "Ligero y fácil de servir", 28, true, "Alimentos", "deshidratado / liofilizado", "Gatos", 5, false, 50, true],
  ["Analgésico veterinario", "Alivio breve indicado por veterinario", 18, false, "Salud y farmacia", "medicamentos y fármacos", "Perros", 1, false, 40, false],
  ["Antiparasitario interno", "Control de parásitos intestinales", 14, false, "Salud y farmacia", "antiparasitarios", "Perros", 3, true, 210, false],
  ["Vacuna antirrábica", "Inmunización anual en consulta", 12, false, "Salud y farmacia", "vacunas", "Perros", 4, false, 0, false],
  ["Vitaminas y suplementos para pelaje", "Apoyo nutricional para piel y manto", 15, false, "Salud y farmacia", "vitaminas y suplementos", "Gatos", 0, false, 120, true],
  ["Kit de laboratorio preventivo", "Toma de muestras para chequeo básico", 32, false, "Salud y farmacia", "laboratorio", "Otros", 5, false, 35, false],
  ["Champú suave diario", "Limpieza delicada para uso frecuente", 11, false, "Higiene y cuidado", "higiene y cuidado diario", "Perros", 2, false, 160, false],
  ["Cosmética medicinal dermatológica", "Cuidado específico para piel sensible", 21, true, "Higiene y cuidado", "higiene y cosmética medicinal", "Gatos", 1, false, 55, false],
  ["Arnés urbano ajustable", "Ajuste cómodo para paseos diarios", 19, false, "Accesorios y estilo de vida", "accesorios", "Perros", 0, true, 130, false],
  ["Bebedero automático", "Agua fresca disponible todo el día", 26, false, "Accesorios y estilo de vida", "alimentación y bebederos", "Gatos", 4, false, 85, true],
  ["Correa extensible de paseo", "Mayor libertad con control seguro", 17, true, "Accesorios y estilo de vida", "paseo y viaje", "Perros", 5, false, 110, false],
  ["Cama ortopédica", "Descanso firme para articulaciones", 42, false, "Accesorios y estilo de vida", "descanso y confort", "Perros", 3, false, 45, false],
  ["Juguete interactivo dispensador", "Estimulación con premios escondidos", 13, false, "Accesorios y estilo de vida", "juguetes y entretenimiento", "Perros", 2, true, 190, true],
  ["Alimento seco para gatos esterilizados", "Control de peso y pelaje brillante", 21, false, "Alimentos", "seco", "Gatos", 0, false, 150, false],
  ["Antiparasitario externo en gotas", "Protección mensual aplicable en casa", 16, true, "Salud y farmacia", "antiparasitarios", "Gatos", 3, false, 125, false],
  ["Vacuna felina triple", "Protección básica en consulta", 15, false, "Salud y farmacia", "vacunas", "Gatos", 4, false, 0, false],
  ["Cepillo desenredante", "Cuido suave del pelaje sin tirones", 9, false, "Higiene y cuidado", "higiene y cuidado diario", "Gatos", 1, false, 170, false],
  ["Transportadora de viaje", "Espacio ventilado y seguro", 35, false, "Accesorios y estilo de vida", "paseo y viaje", "Otros", 5, false, 65, true],
  ["Juguete de peluche resistente", "Costuras reforzadas para juego diario", 8, false, "Accesorios y estilo de vida", "juguetes y entretenimiento", "Perros", 2, false, 205, false],
];

const DISTANCIAS_PRODUCTOS = [
  "0.9 km", "1.1 km", "1.3 km", "1.5 km", "1.7 km", "1.9 km",
  "2.1 km", "2.3 km", "1.0 km", "1.2 km", "1.4 km", "1.6 km",
  "1.8 km", "2.0 km", "2.2 km", "2.4 km", "2.6 km", "2.8 km",
  "1.15 km", "1.35 km", "1.45 km", "1.65 km", "2.5 km", "2.7 km",
];

const PORTADAS_PRODUCTOS = asignarPortadas("productos", BASE_PRODUCTOS);
export const PRODUCT_CATALOG = BASE_PRODUCTOS.map((fila, i) => {
  const [nombre, descripcion, precioNum, oferta, categoria, subcategoria, mascota, tiendaIdx, recomendado, vendidos, nuevo] = fila;
  const fotos = galeriaDesde("productos", PORTADAS_PRODUCTOS[i], categoria);
  return {
    id: `producto-${i + 1}`,
    nombre,
    descripcion,
    precioNum,
    precio: `$${precioNum} USD`,
    oferta,
    categoria,
    subcategoria,
    mascota,
    tienda: TIENDAS_PRODUCTOS[tiendaIdx][0],
    zona: TIENDAS_PRODUCTOS[tiendaIdx][1],
    distancia: DISTANCIAS_PRODUCTOS[i],
    foto: fotos[0],
    fotos,
    recomendado,
    vendidos,
    nuevo,
    requiereReceta: subcategoria === "medicamentos y fármacos",
    sinCompra: subcategoria === "vacunas",
    link: LINK_PROVEEDOR_EJEMPLO,
  };
});

export const CATEGORY_SYNONYMS = {
  guarderias: [
    "guarderia", "hotel", "hoteles", "estancia", "alojamiento", "cuidado",
    "diurno", "nocturno", "cupos", "paseo", "socializacion",
  ],
  bano: [
    "bano", "pelo", "sucio", "peluqueria", "corte", "aseo", "limpieza",
    "unas", "secado", "champu", "estetica",
  ],
  entrenamiento: [
    "entrenamiento", "entrenar", "obediencia", "adiestramiento", "clases",
    "socializacion", "refuerzo",
  ],
  tiendas: [
    "tienda", "tiendas", "producto", "productos", "alimento", "comida",
    "juguete", "juguetes", "arnes", "correa", "higiene", "farmacia", "comprar",
  ],
  veterinarias: [
    "veterinaria", "veterinarias", "veterinario", "clinica", "doctor",
    "consulta", "vacuna", "vacunas", "desparasitacion", "hospital", "salud",
    "emergencia", "urgencia", "enfermo",
  ],
  petfriendly: [
    "pet", "friendly", "parque", "cafe", "restaurante", "terraza",
    "lugares", "pasear", "salidas", "mascota",
  ],
  adopcion: [
    "adopcion", "adoptar", "refugio", "ong", "hogar", "rescatar",
    "padrinazgo", "cachorro",
  ],
  perdidas: [
    "perdida", "perdidas", "perdido", "extraviado", "reporte",
    "avistamiento", "reunir", "buscar",
  ],
};

export function normalizarTexto(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function distanciaEdicion(a, b) {
  if (a === b) return 0;
  if (!a.length || !b.length) return Math.max(a.length, b.length);
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const fila = [i];
    for (let j = 1; j <= b.length; j++) {
      const costo = a[i - 1] === b[j - 1] ? 0 : 1;
      fila[j] = Math.min(
        fila[j - 1] + 1,
        prev[j] + 1,
        prev[j - 1] + costo
      );
    }
    prev = fila;
  }
  return prev[b.length];
}

function palabraCercana(word, target) {
  if (!word || !target) return false;
  if (word === target) return true;
  if (target.length >= 4 && (target.startsWith(word) || word.startsWith(target)))
    return true;
  const tol = word.length <= 4 ? 1 : 2;
  return distanciaEdicion(word, target) <= tol && Math.min(word.length, target.length) >= 4;
}

export function interpretarBusqueda(query) {
  const texto = normalizarTexto(query);
  if (!texto) return null;
  const palabras = texto.split(" ").filter(Boolean);
  let mejor = null;

  for (const circle of CATEGORY_CIRCLES) {
    const terms = [
      ...normalizarTexto(circle.label).split(" "),
      ...CATEGORY_SYNONYMS[circle.cat],
    ];
    let puntos = 0;
    for (const w of palabras) {
      if (terms.some((t) => palabraCercana(w, t))) puntos += 1;
    }
    if (puntos > 0 && (!mejor || puntos > mejor.puntos)) {
      mejor = { slug: circle.cat, puntos };
    }
  }

  for (const p of PROVIDERS) {
    const terms = [
      normalizarTexto(p.nombre),
      ...p.servicios.map((s) => normalizarTexto(s.nombre)),
      ...p.productos.map((pr) => normalizarTexto(pr.nombre)),
    ];
    const coincide = palabras.some((w) =>
      terms.some((t) => t.split(" ").some((parte) => palabraCercana(w, parte)))
    );
    if (coincide && p.categorias.length > 0 && (!mejor || mejor.puntos === 0)) {
      mejor = { slug: p.categorias[0], puntos: 1, nombre: p.nombre };
    }
  }

  return mejor ? { slug: mejor.slug } : null;
}

const STOPWORDS_HOME = new Set([
  "mi", "para", "necesito", "un", "una", "unos", "unas", "de", "del", "la",
  "el", "los", "las", "en", "con", "por", "q", "quiero", "busco", "hay", "al",
  "a", "o", "y", "su", "sus", "me", "se", "lo", "le", "eso", "ese", "esa",
  "algo", "bueno", "buena", "cerca", "zona", "mascota", "mascotas",
]);

const SINTOMAS_HOME = [
  "rasca", "rascarse", "picor", "vomita", "vomitar", "enfermo", "enferma",
  "dolor", "fiebre", "diarrea", "tos", "herida", "cojea", "come", "decaido",
  "decaida", "letargo", "alergia", "sangre", "mal", "pulgas", "garrapatas",
];

const ESPECIALES_HOME = {
  adopcion: "adopcion",
  adoptar: "adopcion",
  refugio: "adopcion",
  perdida: "perdidas",
  perdidas: "perdidas",
  perdido: "perdidas",
  extraviado: "perdidas",
  pet: "petfriendly",
  friendly: "petfriendly",
  parque: "petfriendly",
  cafe: "petfriendly",
  restaurante: "petfriendly",
};

const PRODUCT_SYNONYMS_HOME = {
  Alimentos: CATEGORY_SYNONYMS.tiendas,
  "Salud y farmacia": CATEGORY_SYNONYMS.veterinarias,
  "Higiene y cuidado": CATEGORY_SYNONYMS.bano,
  "Accesorios y estilo de vida": CATEGORY_SYNONYMS.tiendas,
};

function textoBuscableHome(item, esServicio) {
  return normalizarTexto(
    [
      item.nombre,
      item.descripcion,
      item.categoria,
      item.subcategoria || "",
      item.zona,
      item.direccion || "",
      item.tienda || "",
      ...(item.servicios || []).map((s) => s.nombre),
      ...(esServicio
        ? CATEGORY_SYNONYMS[item.categoria] || []
        : PRODUCT_SYNONYMS_HOME[item.categoria] || []),
    ].join(" ")
  );
}

export function buscarHome(texto) {
  const limpio = normalizarTexto(texto);
  if (!limpio) return { servicios: [], productos: [], especial: null, zona: null };
  const palabras = limpio.split(" ").filter((w) => w && !STOPWORDS_HOME.has(w));

  const zona = ZONAS.map((z) => z.value).find(
    (z) => z !== "todas" && limpio.includes(normalizarTexto(z))
  ) || null;

  const mascota = palabras.some((w) => w.startsWith("perro") || w === "canino")
    ? "Perros"
    : palabras.some((w) => w.startsWith("gato") || w === "felino")
      ? "Gatos"
      : null;

  const especial =
    palabras.map((w) => ESPECIALES_HOME[w]).find(Boolean) || null;
  if (especial) return { servicios: [], productos: [], especial, zona };

  const sintoma = palabras.some((w) =>
    SINTOMAS_HOME.some(
      (s) =>
        w.includes(s) ||
        (s.length >= 4 && distanciaEdicion(w, s) <= 1)
    )
  );

  const mascotaPalabras = new Set([
    "perro", "perros", "canino", "gato", "gatos", "felino",
  ]);
  const zonaPalabras = zona
    ? new Set(normalizarTexto(zona).split(" "))
    : new Set();
  const clave = palabras.filter(
    (w) => !mascotaPalabras.has(w) && !zonaPalabras.has(w)
  );

  const coincide = (item, esServicio) => {
    if (clave.length === 0) return true;
    const texto = textoBuscableHome(item, esServicio);
    const terminos = texto.split(" ").filter(Boolean);
    return clave.some((w) => terminos.some((t) => palabraCercana(w, t)));
  };

  const porDistancia = (a, b) =>
    parseFloat(a.distancia || "99") - parseFloat(b.distancia || "99");
  const enZona = (p) => !zona || p.zona === zona;
  const enMascota = (p) =>
    !mascota || !p.mascota || p.mascota === mascota || p.mascota === "Otros";

  let servicios = SERVICE_LISTINGS.filter(
    (p) =>
      enZona(p) &&
      enMascota(p) &&
      (sintoma
        ? p.categoria === "veterinarias"
        : coincide(p, true))
  )
    .sort(porDistancia)
    .slice(0, 4);

  let productos = sintoma
    ? PRODUCT_CATALOG.filter(
        (p) =>
          enZona(p) &&
          enMascota(p) &&
          (p.subcategoria === "antiparasitarios" ||
            p.subcategoria === "medicamentos y fármacos")
      )
        .sort(porDistancia)
        .slice(0, 4)
    : PRODUCT_CATALOG.filter(
        (p) => enZona(p) && enMascota(p) && coincide(p, false)
      )
        .sort(porDistancia)
        .slice(0, 4);

  if (sintoma && servicios.length === 0 && productos.length === 0) {
    servicios = SERVICE_LISTINGS.filter(
      (p) => enZona(p) && enMascota(p) && p.categoria === "veterinarias"
    )
      .sort(porDistancia)
      .slice(0, 4);
  }

  return { servicios, productos, especial: null, zona, sintoma };
}
