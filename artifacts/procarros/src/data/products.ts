export interface Subcategory {
  id: string;
  slug: string;
  name: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  subcategories: Subcategory[];
}

export interface Product {
  id: string;
  name: string;
  categoryId: string;
  subcategoryId: string | null;
  image: string;
  specs: Record<string, string>;
  description: string;
}

export const categories: Category[] = [
  {
    id: "carros", slug: "carros", name: "Carros de Carga",
    description: "Soluciones de transporte manual para industria y comercio.",
    icon: "Truck",
    subcategories: [
      { id: "carros-yeguas", slug: "carros-yeguas", name: "Carros Yegua" },
      { id: "carros-planos", slug: "carros-planos", name: "Carros para Construcción" },
      { id: "carros-comunitarios", slug: "carros-comunitarios", name: "Carros Comunitarios" },
      { id: "carros-gas", slug: "carros-gas", name: "Carros para Gas" },
      { id: "carros-especifico", slug: "carros-especifico", name: "Carros de Oxígeno" },
      { id: "otros-carros", slug: "otros-carros", name: "Otros Carros" },
    ]
  },
  {
    id: "ruedas", slug: "ruedas", name: "Ruedas Industriales",
    description: "Ruedas de alta resistencia nacionales e importadas.",
    icon: "Circle",
    subcategories: [
      { id: "ruedas-nacionales", slug: "ruedas-nacionales", name: "Ruedas Nacionales" },
      { id: "ruedas-importadas", slug: "ruedas-importadas", name: "Ruedas Importadas" },
    ]
  },
  {
    id: "maquinaria-carga", slug: "maquinaria-carga", name: "Maquinaria de Carga",
    description: "Equipamiento industrial para manejo y transporte de carga pesada.",
    icon: "Package",
    subcategories: []
  },
  {
    id: "escaleras", slug: "escaleras", name: "Escaleras",
    description: "Escaleras industriales de aluminio y acero.",
    icon: "ArrowUp",
    subcategories: []
  },
  {
    id: "portabidones", slug: "portabidones", name: "Porta Bidones de Agua",
    description: "Soportes y carros para bidones de agua de 20 litros.",
    icon: "Droplets",
    subcategories: []
  },
  {
    id: "bicicletero", slug: "bicicletero", name: "Bicicleteros",
    description: "Soportes y estacionamientos para bicicletas.",
    icon: "Bike",
    subcategories: []
  },
  {
    id: "estufas", slug: "estufas", name: "Estufas de Patio",
    description: "Estufas y calefactores para exteriores e industria.",
    icon: "Flame",
    subcategories: []
  },
  {
    id: "parrillas", slug: "parrillas", name: "Parrillas",
    description: "Parrillas y fogones de alta calidad.",
    icon: "Grill",
    subcategories: []
  },
];

export const products: Product[] = [
  // CARROS YEGUA
  {
    id: "cy-150k-liviano", name: "CY 150 K Liviano",
    categoryId: "carros", subcategoryId: "carros-yeguas",
    image: "https://procarros.cl/wp-content/uploads/2021/12/1yeg-300x300.jpg",
    specs: { "Modelo": "CY150K (L) Liviano", "Capacidad de Carga": "130–150 Kg", "Uso": "Carga General", "Dimensiones (cm)": "125 × 40 × 36", "Rueda (diámetro)": '7" Maciza' },
    description: "Carro yegua liviano ideal para carga general en bodegas, comercio y pequeña industria.",
  },
  {
    id: "cy-150k-normal", name: "CY 150 K Normal",
    categoryId: "carros", subcategoryId: "carros-yeguas",
    image: "https://procarros.cl/wp-content/uploads/2021/12/2yeg-300x300.jpg",
    specs: { "Modelo": "CY150K Normal", "Capacidad de Carga": "150 Kg", "Uso": "Carga General", "Rueda (diámetro)": '7" Maciza' },
    description: "Carro yegua estándar de uso intensivo para comercio e industria.",
  },
  {
    id: "cy-150ka-abatible", name: "CY 150 K-A Abatible",
    categoryId: "carros", subcategoryId: "carros-yeguas",
    image: "https://procarros.cl/wp-content/uploads/2021/12/3-4yeg-300x300.jpg",
    specs: { "Modelo": "CY150K-A", "Capacidad de Carga": "150 Kg", "Uso": "Carga General / Almacenamiento compacto", "Rueda (diámetro)": '7" Maciza', "Característica": "Asa abatible" },
    description: "Carro yegua con asa abatible para mayor facilidad de almacenamiento.",
  },
  {
    id: "cy-150kn-neumatico", name: "CY 150 K-N (R. Neumático)",
    categoryId: "carros", subcategoryId: "carros-yeguas",
    image: "https://procarros.cl/wp-content/uploads/2021/12/3-4yeg-300x300.jpg",
    specs: { "Modelo": "CY150K-N", "Capacidad de Carga": "150 Kg", "Uso": "Terrenos irregulares / exterior", "Rueda (diámetro)": '7" Neumática' },
    description: "Carro yegua con rueda neumática para superficies irregulares y trabajo en exterior.",
  },
  {
    id: "cy-250k-normal", name: "CY 250 K (normal)",
    categoryId: "carros", subcategoryId: "carros-yeguas",
    image: "https://procarros.cl/wp-content/uploads/2021/12/5-6-300x300.jpg",
    specs: { "Modelo": "CY250K", "Capacidad de Carga": "250 Kg", "Uso": "Industria / Bodega", "Rueda (diámetro)": '8" Maciza' },
    description: "Carro yegua de mayor capacidad para industria, bodegas y distribución.",
  },
  {
    id: "cy-250ka-abatible", name: "CY 250 K-A (Abatible)",
    categoryId: "carros", subcategoryId: "carros-yeguas",
    image: "https://procarros.cl/wp-content/uploads/2021/12/5-6-300x300.jpg",
    specs: { "Modelo": "CY250K-A", "Capacidad de Carga": "250 Kg", "Uso": "Industria / Bodega", "Característica": "Asa abatible" },
    description: "Carro yegua 250 Kg con asa abatible para fácil almacenamiento en espacios reducidos.",
  },
  {
    id: "cy-300k-rodillo", name: "CY 300 K – R (con rodillo)",
    categoryId: "carros", subcategoryId: "carros-yeguas",
    image: "https://procarros.cl/wp-content/uploads/2021/12/8-300x300.jpg",
    specs: { "Modelo": "CY300K-R", "Capacidad de Carga": "300 Kg", "Uso": "Carga pesada / Distribución", "Característica": "Rodillo frontal" },
    description: "Carro yegua 300 Kg con rodillo frontal para subir escalones y superficies difíciles.",
  },
  {
    id: "cy-400kn-carretilla", name: "CY 400 K – N (R. Carretilla)",
    categoryId: "carros", subcategoryId: "carros-yeguas",
    image: "https://procarros.cl/wp-content/uploads/2021/12/9-10aa-300x300.webp",
    specs: { "Modelo": "CY400K-N", "Capacidad de Carga": "400 Kg", "Uso": "Carga pesada industrial", "Rueda": "Neumática tipo carretilla" },
    description: "Carro yegua de alta capacidad con ruedas neumáticas tipo carretilla para terrenos exigentes.",
  },
  {
    id: "cy-400k-normal", name: "CY 400 K (normal)",
    categoryId: "carros", subcategoryId: "carros-yeguas",
    image: "https://procarros.cl/wp-content/uploads/2021/12/9-10aa-300x300.jpg",
    specs: { "Modelo": "CY400K", "Capacidad de Carga": "400 Kg", "Uso": "Industria pesada / Minería", "Rueda": "Maciza reforzada" },
    description: "Carro yegua de máxima capacidad, fabricado en acero de alta resistencia.",
  },
  // CARROS PLANOS
  {
    id: "cpl300k", name: "CPL300K",
    categoryId: "carros", subcategoryId: "carros-planos",
    image: "https://procarros.cl/wp-content/uploads/2021/12/1-2-3-4-5-300x300.png",
    specs: { "Modelo": "CPL300K", "Capacidad de Carga": "300 Kg", "Uso": "Carga general / Bodega" },
    description: "Carro plano de 300 Kg para transporte de mercancías en superficie plana.",
  },
  {
    id: "cpl400k", name: "CPL400K",
    categoryId: "carros", subcategoryId: "carros-planos",
    image: "https://procarros.cl/wp-content/uploads/2021/12/1-2-3-4-5-300x300.png",
    specs: { "Modelo": "CPL400K", "Capacidad de Carga": "400 Kg", "Uso": "Industria / Distribución" },
    description: "Carro plano reforzado de 400 Kg para uso industrial intensivo.",
  },
  // CARROS COMUNITARIOS
  {
    id: "carro-comunitario-14a", name: "Carro Comunitario 14A (100 Litros)",
    categoryId: "carros", subcategoryId: "carros-comunitarios",
    image: "https://procarros.cl/wp-content/uploads/2021/12/14a-100l-300x300.jpg",
    specs: { "Modelo": "14A", "Capacidad": "100 Litros", "Uso": "Recolección residuos / Comunidades" },
    description: "Carro comunitario de 100 litros para recolección de residuos en condominios y comunidades.",
  },
  // RUEDAS NACIONALES
  {
    id: "rfn08-fija-nacional", name: "RFN08 – Rueda Fija Nacional",
    categoryId: "ruedas", subcategoryId: "ruedas-nacionales",
    image: "https://procarros.cl/wp-content/uploads/2021/12/8fija-300x300.jpg",
    specs: { "Código": "RFN08", "Tipo": "Fija", "Diámetro": '8"', "Origen": "Nacional", "Material": "Goma maciza / núcleo metálico" },
    description: "Rueda fija nacional de 8\" con núcleo metálico reforzado y banda de rodadura de goma.",
  },
  {
    id: "rgn08-giratoria-nacional", name: "RGN08 – Rueda Giratoria Nacional",
    categoryId: "ruedas", subcategoryId: "ruedas-nacionales",
    image: "https://procarros.cl/wp-content/uploads/2021/12/8giratoria-300x300.jpg",
    specs: { "Código": "RGN08", "Tipo": "Giratoria 360°", "Diámetro": '8"', "Origen": "Nacional" },
    description: "Rueda giratoria nacional de 8\" con rotación 360° para mayor maniobrabilidad en carros.",
  },
  {
    id: "rueda-horquilla-giratoria-masisa", name: "Rueda Horquilla Giratoria Masisa",
    categoryId: "ruedas", subcategoryId: "ruedas-nacionales",
    image: "https://procarros.cl/wp-content/uploads/2024/07/rueda_horquilla_giratoria_masisa-300x300.webp",
    specs: { "Tipo": "Horquilla giratoria", "Uso": "Industria de la madera / Masisa", "Origen": "Nacional" },
    description: "Rueda con horquilla giratoria especialmente diseñada para la industria maderera.",
  },
  {
    id: "rueda-8-giratoria", name: "Rueda 8 Pulgadas Giratoria",
    categoryId: "ruedas", subcategoryId: "ruedas-nacionales",
    image: "https://procarros.cl/wp-content/uploads/2024/07/rueda-8-giratoria-300x300.webp",
    specs: { "Tipo": "Giratoria", "Diámetro": '8"' },
    description: "Rueda giratoria de 8 pulgadas de fabricación nacional para carros industriales.",
  },
  {
    id: "rgdv-fija-3", name: "Rueda Fija 3 Pulgadas",
    categoryId: "ruedas", subcategoryId: "ruedas-nacionales",
    image: "https://procarros.cl/wp-content/uploads/2024/07/RGDV-300x300.webp",
    specs: { "Tipo": "Fija", "Diámetro": '3"' },
    description: "Rueda fija de 3 pulgadas para carros livianos y equipamiento menor.",
  },
  {
    id: "rgf5-fija-giratoria-5", name: "Rueda Fija y Giratoria 5 Pulgadas",
    categoryId: "ruedas", subcategoryId: "ruedas-nacionales",
    image: "https://procarros.cl/wp-content/uploads/2024/07/RGF_5-300x300.webp",
    specs: { "Tipo": "Fija / Giratoria", "Diámetro": '5"' },
    description: "Disponible en versión fija y giratoria, de 5 pulgadas, para carros de uso medio.",
  },
  // RUEDAS IMPORTADAS
  {
    id: "neu-300", name: "Neu 300",
    categoryId: "ruedas", subcategoryId: "ruedas-importadas",
    image: "https://procarros.cl/wp-content/uploads/2022/07/Neu300-3-300x300.jpeg",
    specs: { "Código": "NEU-300", "Tipo": "Neumática", "Origen": "Importada" },
    description: "Rueda neumática importada para carros en terrenos irregulares y aplicaciones exigentes.",
  },
  {
    id: "rfj01-200mm", name: "RFJ01 – Rueda 200mm",
    categoryId: "ruedas", subcategoryId: "ruedas-importadas",
    image: "https://procarros.cl/wp-content/uploads/2021/12/RFJ01-Rueda-200mm-300x300.jpg",
    specs: { "Código": "RFJ01", "Diámetro": "200 mm", "Origen": "Importada" },
    description: "Rueda importada de 200 mm con horquilla fija de alta resistencia.",
  },
  {
    id: "rgi04-goma-gris", name: "RGI04 – Rueda Importada Goma Gris",
    categoryId: "ruedas", subcategoryId: "ruedas-importadas",
    image: "https://procarros.cl/wp-content/uploads/2021/12/RGI04-Rueda-importada-Goma-gris-300x300.jpg",
    specs: { "Código": "RGI04", "Material banda": "Goma gris", "Origen": "Importada" },
    description: "Rueda importada con banda de goma gris, ideal para superficies sensibles como pisos pulidos.",
  },
  {
    id: "rgi05-100mm-goma-metal", name: "RGI05 – Rueda 100mm Goma Metal",
    categoryId: "ruedas", subcategoryId: "ruedas-importadas",
    image: "https://procarros.cl/wp-content/uploads/2021/12/RGI05-Rueda-100mm-goma-metal-300x300.jpg",
    specs: { "Código": "RGI05", "Diámetro": "100 mm", "Material": "Goma + núcleo metálico", "Origen": "Importada" },
    description: "Rueda importada 100mm con combinación goma-metal para cargas medianas.",
  },
  {
    id: "rueda-14-goma-maciza", name: 'Rueda 14" Goma Maciza',
    categoryId: "ruedas", subcategoryId: "ruedas-importadas",
    image: "https://procarros.cl/wp-content/uploads/2021/12/rueda14-300x300.jpeg",
    specs: { "Diámetro": '14"', "Material": "Goma maciza", "Origen": "Importada" },
    description: 'Rueda de gran tamaño 14" en goma maciza para carros de alta capacidad.',
  },
  {
    id: "rueda-16", name: "Rueda 16 Pulgadas",
    categoryId: "ruedas", subcategoryId: "ruedas-importadas",
    image: "https://procarros.cl/wp-content/uploads/2024/07/RUEDA-16-300x300.webp",
    specs: { "Diámetro": '16"', "Origen": "Importada" },
    description: "Rueda de 16 pulgadas para equipamiento industrial de gran tonelaje.",
  },
  {
    id: "rueda-16-neumatica", name: 'Rueda 16" Neumática 350',
    categoryId: "ruedas", subcategoryId: "ruedas-importadas",
    image: "https://procarros.cl/wp-content/uploads/2021/12/rueda14-300x300.jpeg",
    specs: { "Diámetro": '16"', "Tipo": "Neumática 350", "Origen": "Importada" },
    description: 'Rueda neumática 16" modelo 350, para carros y maquinaria en terrenos exteriores.',
  },
  // ESCALERAS
  {
    id: "piso-escala-titan", name: "Piso Escala Titan (Rojo o Azul)",
    categoryId: "escaleras", subcategoryId: null,
    image: "https://procarros.cl/wp-content/uploads/2021/12/escalera-6-peldanos-300x300.jpg",
    specs: { "Modelo": "Titan", "Colores": "Rojo / Azul", "Uso": "Industrial / Doméstico" },
    description: "Escalera tipo Titan de alta resistencia, disponible en color rojo o azul.",
  },
  // MAQUINARIA DE CARGA
  {
    id: "carro-porta-placa-4-ruedas", name: "Carro Porta Placa 4 Ruedas",
    categoryId: "maquinaria-carga", subcategoryId: null,
    image: "https://procarros.cl/wp-content/uploads/2021/12/portaplaca4ruedas-300x300.jpg",
    specs: { "Ruedas": "4", "Uso": "Transporte de placas / Vidrio / Materiales planos" },
    description: "Carro especializado para transporte de placas, vidrios y materiales de gran formato.",
  },
  // ESTUFAS
  {
    id: "estufa-patio-baja", name: "Estufa de Patio Baja",
    categoryId: "estufas", subcategoryId: null,
    image: "https://procarros.cl/wp-content/uploads/2022/07/estufa-baja-300x300.jpg",
    specs: { "Tipo": "Estufa de patio", "Altura": "Baja", "Combustible": "Gas" },
    description: "Estufa de patio de perfil bajo para espacios exteriores residenciales y gastronómicos.",
  },
  // PARRILLAS
  {
    id: "parrilla-fogon-zeus", name: "Parrilla Fogón Circular Zeus",
    categoryId: "parrillas", subcategoryId: null,
    image: "https://procarros.cl/wp-content/uploads/2022/07/parrilla-300x300.jpg",
    specs: { "Modelo": "Zeus", "Forma": "Circular", "Tipo": "Fogón" },
    description: "Parrilla fogón circular modelo Zeus, fabricada en acero resistente al calor.",
  },
];

// Helpers
export const getProductsByCategory = (categoryId: string) => products.filter(p => p.categoryId === categoryId);
export const getProductsBySubcategory = (subcategoryId: string) => products.filter(p => p.subcategoryId === subcategoryId);
export const getProductById = (id: string) => products.find(p => p.id === id);
export const getCategoryById = (id: string) => categories.find(c => c.id === id);
export const getCategoryBySlug = (slug: string) => categories.find(c => c.slug === slug);
