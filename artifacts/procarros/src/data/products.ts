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
  fichaTecnica?: string;
}

export const categories: Category[] = [
  {
    id: "carros", slug: "carros", name: "Carros de Carga",
    description: "Fabricación y venta de carros de carga industriales de alta resistencia para logística, minería, construcción y bodegas. Explora nuestro catálogo de carros yegua, carros planos, carros para cilindros de gas y soluciones especiales fabricadas en Chile para uso profesional.",
    icon: "Truck",
    subcategories: [
      { id: "carros-yeguas", slug: "carros-yeguas", name: "Carros Yegua" },
      { id: "carros-planos", slug: "carros-planos", name: "Carros Planos" },
      { id: "carros-comunitarios", slug: "carros-comunitarios", name: "Carros Comunitarios" },
      { id: "carros-gas", slug: "carros-gas", name: "Carros para Gas Licuado" },
      { id: "carros-especifico", slug: "carros-especifico", name: "Carros de Oxígeno" },
      { id: "carros-construccion", slug: "carros-construccion", name: "Carros Construcción" },
      { id: "otros-carros", slug: "otros-carros", name: "Trabajos especiales" },
    ]
  },
  {
    id: "ruedas", slug: "ruedas", name: "Ruedas Industriales",
    description: "Venta de ruedas industriales nacionales e importadas para carros de carga, equipos logísticos, maquinaria liviana y soluciones de transporte interno.",
    icon: "Circle",
    subcategories: [
      { id: "ruedas-importadas", slug: "ruedas-importadas", name: "Ruedas Importadas" },
      { id: "ruedas-nacionales", slug: "ruedas-nacionales", name: "Ruedas Nacionales" },
    ]
  },
  {
    id: "escaleras", slug: "escaleras", name: "Escaleras",
    description: "Escaleras industriales de aluminio y acero.",
    icon: "ArrowUp",
    subcategories: []
  },
  {
    id: "trabajos-especiales", slug: "trabajos-especiales", name: "Trabajos Especiales",
    description: "Fabricación a medida de equipamiento industrial metalmecánico. Diseñamos y construimos soluciones especiales según tus necesidades, con más de 20 años de experiencia respaldando cada proyecto.",
    icon: "Wrench",
    subcategories: []
  },
];

export const products: Product[] = [

  // ─── CARROS YEGUA ────────────────────────────────────────────────────────────
  {
    id: "cy-150k-liviano", name: "Carro Yegua 150 Kilos Liviano",
    categoryId: "carros", subcategoryId: "carros-yeguas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783449650/carroyegua_150k_r0zsb7.png",
    specs: { "Código": "CY 150 K Liviano", "Capacidad de Carga": "150 Kg", "Dimensiones (cm)": "125 × 40 × 36", "Rueda": '8" Importada (negra-metal)', "Fabricación": "Nacional" },
    description: "Carro yegua liviano de fabricación nacional para traslado manual de hasta 150 kilos en bodegas, talleres, comercios y reparto. Su formato compacto, medidas 125x40x36 y rueda importada de 8 pulgadas entregan maniobrabilidad, resistencia y comodidad para mover cargas medianas en espacios reducidos.",
  },
  {
    id: "cy-150k-normal", name: "Carro Yegua 150 Kilos Normal",
    categoryId: "carros", subcategoryId: "carros-yeguas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783449650/carroyegua_150k_r0zsb7.png",
    specs: { "Código": "CY 150 K Normal", "Capacidad de Carga": "150 Kg", "Dimensiones (cm)": "116 × 36 × 35", "Rueda": '8" Importada (negra-metal)', "Fabricación": "Nacional" },
    description: "Carro yegua de 150 kilos para uso diario en comercio, logística, talleres y bodegas. Fabricado en Chile, con medidas 116x36x35 y rueda importada de 8 pulgadas, ofrece una solución resistente y práctica para transportar cajas, sacos, herramientas e insumos con seguridad.",
  },
  {
    id: "cy-150ka-abatible", name: "Carro Yegua Abatible 150 Kilos",
    categoryId: "carros", subcategoryId: "carros-yeguas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783449824/ChatGPT_Image_7_jul_2026_14_43_38_tuoyit.png",
    specs: { "Código": "CY 150 K-A (Abatible)", "Capacidad de Carga": "150 Kg", "Dimensiones (cm)": "125 × 40 × 36", "Rueda": '8" Importada (negra-metal)', "Fabricación": "Nacional", "Característica": "Plataforma abatible" },
    description: "Carro yegua abatible de 150 kilos con plataforma plegable, ideal para optimizar espacio de almacenamiento y facilitar el transporte de productos en bodegas, tiendas, reparto y mantención. Su fabricación nacional, medidas 125x40x36 y rueda importada de 8 pulgadas aseguran resistencia y movilidad confiable.",
  },
  {
    id: "cy-250k-normal", name: "Carro Yegua 250 Kilos",
    categoryId: "carros", subcategoryId: "carros-yeguas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783450107/Gemini_Generated_Image_9bc69j9bc69j9bc6_c7marl.png",
    specs: { "Código": "CY 250 K (normal)", "Capacidad de Carga": "250 Kg", "Dimensiones (cm)": "132 × 40 × 45", "Rueda": '10" Importada (negra-metal)', "Fabricación": "Nacional" },
    description: "Carro yegua de 250 kilos de fabricación nacional, recomendado para cargas medianas y pesadas en ambientes industriales, comerciales y logísticos. Sus medidas 132x40x45 y rueda importada de 10 pulgadas entregan mayor estabilidad, capacidad y desplazamiento seguro en jornadas de trabajo exigentes.",
  },
  {
    id: "cy-250ka-abatible", name: "Carro Yegua Abatible 250 Kilos",
    categoryId: "carros", subcategoryId: "carros-yeguas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783450133/carroyegua_250K_plegable_1_cskz1b.webp",
    specs: { "Código": "CY 250 K-A (Abatible)", "Capacidad de Carga": "250 Kg", "Dimensiones (cm)": "132 × 40 × 45", "Rueda": '10" Importada (negra-metal)', "Fabricación": "Nacional", "Característica": "Plataforma abatible" },
    description: "Carro yegua abatible de 250 kilos para empresas que necesitan resistencia, capacidad y ahorro de espacio. La plataforma plegable facilita su almacenamiento, mientras su estructura nacional, medidas 132x40x45 y rueda importada de 10 pulgadas permiten transportar cargas pesadas con control y seguridad.",
  },
  {
    id: "cy-300k-rodillo", name: "Carro Yegua con Rodillo 300 Kilos",
    categoryId: "carros", subcategoryId: "carros-yeguas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783450228/Gemini_Generated_Image_1sycte1sycte1syc_wl539c.png",
    specs: { "Código": "CY 300 KR Con Rodillo", "Capacidad de Carga": "300 Kg", "Dimensiones (cm)": "140 × 40 × 50", "Rueda": '8" Nacional (caucho macizo, flanche aluminio)', "Fabricación": "Nacional" },
    description: "Carro yegua con rodillo de 300 kilos, diseñado para mover cargas pesadas con mejor apoyo y deslizamiento durante la operación. Fabricado en Chile, incorpora rueda nacional de 8 pulgadas de caucho macizo con flanche de aluminio, ideal para talleres, bodegas, industria y logística interna.",
  },
  {
    id: "cy-400k-normal", name: "Carro Yegua 400 Kilos",
    categoryId: "carros", subcategoryId: "carros-yeguas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783450444/Gemini_Generated_Image_ejyvh5ejyvh5ejyv_gctkhs.png",
    specs: { "Código": "CY400 K", "Capacidad de Carga": "400 Kg", "Dimensiones (cm)": "140 × 40 × 50", "Rueda": '8" Nacional (caucho macizo, flanche aluminio)', "Fabricación": "Nacional" },
    description: "Carro yegua de 400 kilos para trabajos de alta exigencia en bodegas, talleres, construcción e industria. Su fabricación nacional, medidas 140x40x50 y ruedas nacionales de caucho macizo con flanche de aluminio ofrecen máxima resistencia, estabilidad y durabilidad para transporte manual pesado.",
  },
  {
    id: "carro-porta-bidones", name: "Carro Porta Bidones",
    categoryId: "carros", subcategoryId: "carros-yeguas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783446758/carro_portabidon_rh7ruc.png",
    specs: { "Código": "CPB130", "Capacidad": "4 bidones de agua", "Fabricación": "Nacional" },
    description: "Carro fabricado en Chile, capacidad para 4 bidones de agua.",
  },
  {
    id: "porta-bidon", name: "Porta Bidón",
    categoryId: "carros", subcategoryId: "carros-yeguas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783446760/portabidon_qbj9cq.png",
    specs: { "Código": "PB130", "Capacidad": "4 bidones", "Fabricación": "Nacional" },
    description: "Fabricación nacional, capacidad de almacenaje de 4 bidones.",
  },

  // ─── CARROS PLANOS ───────────────────────────────────────────────────────────
  {
    id: "cpl300k", name: "Carro Plano 300 Kilos",
    categoryId: "carros", subcategoryId: "carros-planos",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783448528/carro_plano_nbqw9y.png",
    specs: { "Código": "CPL300K", "Capacidad de Carga": "300 Kg", "Dimensiones (cm)": "100 × 70 × 100", "Ruedas": "2 fijas + 2 giratorias 5\"" },
    description: "Carro plano de 300 kilos para transportar cajas, mercadería, herramientas e insumos en bodegas, comercios e industrias. Su plataforma 100x70x100 y combinación de 2 ruedas fijas y 2 giratorias de 5 pulgadas permiten maniobrar con precisión en pasillos y zonas de trabajo.",
  },
  {
    id: "cpl400k", name: "Carro Plano 400 Kilos",
    categoryId: "carros", subcategoryId: "carros-planos",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783448528/carro_plano_nbqw9y.png",
    specs: { "Código": "CPL400K", "Capacidad de Carga": "400 Kg", "Dimensiones (cm)": "120 × 80 × 105", "Ruedas": '4 ruedas 6" (fija y giro)' },
    description: "Carro plano de 400 kilos con plataforma 120x80x105, ideal para logística interna, distribución, almacenamiento y movimiento de cargas en empresas. Sus 4 ruedas de 6 pulgadas, fijas y giratorias, facilitan un desplazamiento estable, seguro y eficiente en superficies de trabajo exigentes.",
  },
  {
    id: "cpl500k", name: "Carro Plano 500 Kilos",
    categoryId: "carros", subcategoryId: "carros-planos",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783448528/carro_plano_nbqw9y.png",
    specs: { "Código": "CPL500K", "Capacidad de Carga": "500 Kg", "Dimensiones (cm)": "150 × 100 × 120", "Ruedas": '4 ruedas 8" (fija/giro)' },
    description: "Carro plano de 500 kilos para operaciones industriales y comerciales que requieren mover cargas voluminosas o pesadas. Su plataforma 150x100x120 y ruedas de 8 pulgadas fijas/giratorias entregan alta capacidad, estabilidad y maniobrabilidad para bodegas, talleres y centros de distribución.",
  },

  // ─── CARROS COMUNITARIOS ─────────────────────────────────────────────────────
  {
    id: "carro-comunitario-14a", name: "Carro Comunitario 14A (100 Litros)",
    categoryId: "carros", subcategoryId: "carros-comunitarios",
    image: "https://procarros.cl/wp-content/uploads/2021/12/14a-100l-300x300.jpg",
    specs: { "Código": "RA14", "Dimensiones (cm)": "50 × 64 × 109", "Capacidad de Carga": "150 Kg", "Volumen": "100 Litros" },
    description: "Ideal para edificios, condominios, comunidades y comercios que necesitan un carro comunitario resistente para transportar compras, cajas y mercadería. Su capacidad de 150 kg y volumen de 100 litros permiten mover carga de forma cómoda por pasillos, halls y ascensores.",
  },

  // ─── CARROS PARA GAS LICUADO ─────────────────────────────────────────────────
  {
    id: "carro-multiformato-11-15kg", name: "Carro Multiformato 11-15 Kg",
    categoryId: "carros", subcategoryId: "carros-gas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783446382/11_15_KG_multi_nisl33.png",
    specs: { "Alto": "1,65 m", "Ancho": "51 cm", "Capacidad de Carga": "300 Kg", "Estructura": "Fierro", "Rueda": '10" Caucho macizo', "Acabado": "Pintura sintética Renner" },
    description: "Carro multiformato para cilindros de gas de 11 a 15 kg, fabricado con estructura de fierro soldada y ruedas de caucho macizo de 10 pulgadas. Es una solución segura y resistente para distribución, comercio, bodegas e industrias que requieren transportar balones de gas con estabilidad.",
  },
  {
    id: "carro-porta-gas-11kg", name: "Carro Porta Gas 11 Kg",
    categoryId: "carros", subcategoryId: "carros-gas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783446440/15kg_mljeas.jpg",
    specs: { "Alto": "1,65 m", "Ancho": "51 cm", "Capacidad de Carga": "300 Kg", "Estructura": "Fierro", "Rueda": '10" Caucho macizo' },
    description: "Carro porta gas 11 kg diseñado para mover cilindros de forma segura en operaciones domiciliarias, comerciales e industriales. Su estructura de fierro, acabado con pintura sintética Renner y ruedas de caucho macizo de 10 pulgadas entregan resistencia, durabilidad y buena maniobrabilidad.",
  },
  {
    id: "carro-porta-gas-5kg", name: "Carro Porta Gas 5 Kg",
    categoryId: "carros", subcategoryId: "carros-gas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783452920/5KG_nfk2fk.png",
    specs: { "Alto": "1,60 m", "Ancho": "53 cm", "Capacidad de Carga": "300 Kg", "Estructura": "Fierro", "Rueda": '10" Caucho macizo' },
    description: "Carro porta gas 5 kg para traslado seguro de balones pequeños en hogares, comercios, bodegas y servicios de reparto. Su construcción soldada, capacidad de 300 kg, ruedas de caucho macizo de 10 pulgadas y pintura sintética Renner garantizan resistencia y uso práctico.",
  },
  {
    id: "carro-porta-gas-45kg", name: "Carro Porta Gas 45 Kg",
    categoryId: "carros", subcategoryId: "carros-gas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783446473/45KG_quusgs.png",
    specs: { "Alto": "1,40 m", "Ancho": "62 cm", "Capacidad de Carga": "300 Kg", "Estructura": "Fierro", "Rueda": '10" Caucho macizo' },
    description: "Carro porta gas 45 kg fabricado para transportar cilindros de mayor tamaño con seguridad y control. Su estructura metálica soldada, ruedas de caucho macizo de 10 pulgadas y capacidad de carga de 300 kg lo hacen ideal para distribución, comercio, industria y uso logístico.",
  },
  {
    id: "carro-porta-gas-15kg", name: "Carro Porta Gas 15 Kg",
    categoryId: "carros", subcategoryId: "carros-gas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783446440/15kg_mljeas.jpg",
    specs: { "Alto": "1,45 m", "Ancho": "53 cm", "Capacidad de Carga": "300 Kg", "Estructura": "Fierro", "Rueda": '10" Caucho macizo' },
    description: "Carro porta gas 15 kg para traslado de cilindros en reparto, comercio, bodegas y operaciones industriales. Cuenta con estructura de fierro soldada, ruedas de caucho macizo de 10 pulgadas, pintura sintética Renner y capacidad de carga de 300 kg para un transporte estable y seguro.",
  },
  {
    id: "carro-porta-gas-domiciliario", name: "Carro Porta Gas Domiciliario",
    categoryId: "carros", subcategoryId: "carros-gas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783446223/carro_gas_simple_ip5nr6.png",
    specs: { "Uso": "Domiciliario / Edificios / Comercio" },
    description: "Carro porta gas domiciliario para transportar balones de gas de manera cómoda, segura y práctica en hogares, edificios, pequeños comercios y servicios de entrega. Su diseño facilita el movimiento manual del cilindro, reduciendo esfuerzo y mejorando la estabilidad durante el traslado.",
  },

  // ─── CARROS DE OXÍGENO ───────────────────────────────────────────────────────
  {
    id: "eq130-oxigeno-acetileno", name: "Porta Equipo Cilindro Oxígeno - Acetileno",
    categoryId: "carros", subcategoryId: "carros-especifico",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783447566/ChatGPT_Image_7_jul_2026_14_05_57_hk29ke.png",
    specs: { "Código": "EQ130", "Capacidad de Carga": "130 Kg", "Rueda": '10" Importada', "Uso": "Oxígeno-Acetileno" },
    description: "Porta equipo para cilindros de oxígeno y acetileno, diseñado para aplicaciones de soldadura, mantención e industria. Soporta hasta 130 kg e incorpora rueda importada de 10 pulgadas para facilitar el traslado seguro de cilindros, herramientas y equipos en talleres y faenas.",
  },
  {
    id: "eq131-oxigeno-propano", name: "Porta Equipo Cilindro Oxígeno - Propano",
    categoryId: "carros", subcategoryId: "carros-especifico",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783447195/oxigeno_propano_q8ab9j.png",
    specs: { "Código": "EQ131", "Capacidad de Carga": "130 Kg", "Rueda": '10" Importada', "Uso": "Oxígeno-Propano" },
    description: "Carro porta cilindros de oxígeno y propano para uso técnico, soldadura, mantención y trabajos industriales. Su capacidad de 130 kg y rueda importada de 10 pulgadas permiten mover cilindros con estabilidad, orden y seguridad dentro de talleres, bodegas y zonas de trabajo.",
  },
  {
    id: "eq132-oxigeno-simple", name: "Porta Equipo Cilindro Oxígeno Simple",
    categoryId: "carros", subcategoryId: "carros-especifico",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783447160/yegua_oxigeno_rjrjpr.png",
    specs: { "Código": "EQ132", "Capacidad de Carga": "100 Kg", "Rueda": '8" Importada', "Uso": "Oxígeno simple" },
    description: "Carro porta cilindro de oxígeno simple para transporte seguro de cilindros de hasta 100 kg. Equipado con rueda importada de 8 pulgadas, es una solución práctica para talleres, servicios técnicos, mantención, bodegas y operaciones donde se requiere movilidad controlada del cilindro.",
  },
  {
    id: "eq133-oxigeno-propano-caja", name: "Porta Equipo Oxígeno-Propano con Caja",
    categoryId: "carros", subcategoryId: "carros-especifico",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783447109/oxi_propano_pbljlx.jpg",
    specs: { "Código": "EQ133", "Capacidad de Carga": "150 Kg", "Rueda": '10" Importada', "Extras": "Caja herramientas + porta extintor" },
    description: "Porta equipo para oxígeno y propano con caja de herramientas y porta extintor, ideal para faenas que requieren orden, seguridad y movilidad. Soporta 150 kg e incorpora rueda importada de 10 pulgadas para transportar cilindros y accesorios técnicos en una sola solución.",
  },
  {
    id: "eq134-oxigeno-acetileno-caja", name: "Porta Equipo Oxígeno-Acetileno con Caja",
    categoryId: "carros", subcategoryId: "carros-especifico",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783447037/oxi_acetileno_uodqtr.png",
    specs: { "Código": "EQ134", "Capacidad de Carga": "150 Kg", "Rueda": '16" Importada', "Extras": "Caja herramientas + porta extintor" },
    description: "Carro porta cilindros de oxígeno y acetileno con caja para herramientas y porta extintor, diseñado para trabajos de soldadura y mantención industrial. Su capacidad de 150 kg y rueda importada de 16 pulgadas mejoran estabilidad, resistencia y traslado en terrenos de mayor exigencia.",
  },
  {
    id: "eq135-oxigeno-rueda-apoyo", name: "Porta Equipo Oxígeno Simple con Rueda de Apoyo",
    categoryId: "carros", subcategoryId: "carros-especifico",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783447646/oxigeno_rueda_apoyo_qfwtrt.jpg",
    specs: { "Código": "EQ135", "Capacidad de Carga": "100 Kg", "Rueda principal": '8" Importada', "Rueda apoyo": '3"' },
    description: "Carro porta cilindro de oxígeno simple con tercera rueda de apoyo, pensado para mejorar la estabilidad durante el traslado. Soporta 100 kg e integra rueda importada de 8 pulgadas más rueda de apoyo de 3 pulgadas, ideal para uso técnico, talleres y mantención.",
  },
  {
    id: "eq136-flextec", name: "Carro Máquina Oxígeno FLEXTEC",
    categoryId: "carros", subcategoryId: "carros-especifico",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783446879/flextec_N_2_hkgoiu.png",
    specs: { "Código": "EQ136", "Ruedas": '2 fijas + 2 giratorias 6"', "Uso": "Porta máquina + cilindro oxígeno" },
    description: "Carro máquina oxígeno FLEXTEC para transportar máquina y cilindro de oxígeno en una estructura práctica y resistente. Sus 2 ruedas fijas y 2 giratorias de 6 pulgadas permiten mover equipos con mayor control, ideal para talleres, soldadura, mantención y uso industrial.",
  },
  {
    id: "carro-oxigeno-4-ruedas", name: "Carro Oxígeno 4 Ruedas",
    categoryId: "carros", subcategoryId: "carros-especifico",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783447675/oxigeno_simple_4ruedas_w5c5af.png",
    specs: { "Ruedas": "4", "Uso": "Transporte cilindro oxígeno" },
    description: "Carro transportador de oxígeno con apoyo en las 4 ruedas. Mucho más estable que sus otros hermanos y más fácil de trasladar.",
  },

  // ─── CARROS CONSTRUCCIÓN ─────────────────────────────────────────────────────
  {
    id: "cp130-porta-placa-4-ruedas", name: "Carro Porta Placa 4 Ruedas",
    categoryId: "carros", subcategoryId: "carros-construccion",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783448531/carro_portaplaca_pryish.png",
    specs: { "Código": "CP130", "Dimensiones (cm)": "60 × 106 × 120", "Capacidad de Carga": "350 Kg", "Ruedas": '4 × 6" (2 giro + 2 fija)' },
    description: "Carro porta placa de 4 ruedas para transportar placas, paneles y materiales de construcción con seguridad. Sus medidas 60x106x120, capacidad de 350 kg y ruedas de 6 pulgadas (2 giratorias y 2 fijas), facilitan el movimiento en obra, bodegas y talleres.",
  },
  {
    id: "cp131-porta-placa-6-ruedas", name: "Carro Porta Placa 6 Ruedas",
    categoryId: "carros", subcategoryId: "carros-construccion",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783449312/ChatGPT_Image_7_jul_2026_14_35_04_azz2xx.png",
    specs: { "Código": "CP131", "Dimensiones (cm)": "75 × 150 × 120", "Capacidad de Carga": "450 Kg", "Ruedas": '4 giratorias + 2 fijas 8"' },
    description: "Carro porta placa de 6 ruedas para traslado de placas grandes, paneles y materiales voluminosos en construcción e industria. Con medidas 75x150x120, capacidad de 450 kg, 4 ruedas giratorias y 2 fijas de 8 pulgadas, entrega mayor estabilidad y maniobrabilidad en faenas.",
  },
  {
    id: "cv132-vulcanita", name: "Carro Vulcanita",
    categoryId: "carros", subcategoryId: "carros-construccion",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783448532/carro_portavulcanita_ua1eas.png",
    specs: { "Código": "CV132", "Dimensiones (cm)": "110 × 60 × 115", "Capacidad de Carga": "300 Kg", "Ruedas": '4 × 6" (2 giro + 2 fija)' },
    description: "Carro para vulcanita diseñado para mover planchas de yeso-cartón, paneles y materiales de obra de forma segura y eficiente. Sus medidas 110x60x115, 4 ruedas de 6 pulgadas (2 giratorias y 2 fijas), y capacidad de 300 kg lo hacen ideal para construcción.",
  },

  // ─── TRABAJOS ESPECIALES ─────────────────────────────────────────────────────
  {
    id: "trabajo-especial-1", name: "Fabricación a Medida",
    categoryId: "carros", subcategoryId: "otros-carros",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783451397/C.3B_2_ulgheq.jpg",
    specs: { "Tipo": "Trabajo especial", "Proceso": "Desde diseño hasta fabricación final" },
    description: "En Procarros diseñamos y fabricamos trabajos especiales a medida para empresas, comercios e industrias con necesidades fuera de nuestro catálogo estándar. Con más de 20 años de experiencia en metalmecánica, cumplimos la premisa que nos define: si no existe, lo fabricamos.",
  },
  {
    id: "trabajo-especial-2", name: "Proyectos Industriales a Medida",
    categoryId: "carros", subcategoryId: "otros-carros",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783451423/LO_VALLEDOR_mcdhcp.jpg",
    specs: { "Tipo": "Trabajo especial", "Proceso": "Diseño y fabricación personalizada" },
    description: "Si tu proyecto requiere un carro, estructura metálica o equipo con características específicas de tamaño, capacidad o funcionalidad, nuestro equipo técnico lo desarrolla desde cero. Cuéntanos tu requerimiento y te asesoramos para encontrar la solución más eficiente.",
  },
  {
    id: "trabajo-especial-3", name: "Soluciones de Transporte Especial",
    categoryId: "carros", subcategoryId: "otros-carros",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783451463/2008-06-20_17-01-35-671_zhbyra.png",
    specs: { "Tipo": "Trabajo especial", "Proceso": "Metalmecánica a medida" },
    description: "Fabricamos equipamiento especial en metalmecánica: diseñamos y construimos según tus necesidades. Más de 20 años de experiencia respaldan la calidad y durabilidad de cada proyecto especial. Cotiza tu proyecto con nosotros.",
  },

  // ─── RUEDAS NACIONALES ───────────────────────────────────────────────────────
  {
    id: "rfn08-fija-nacional", name: "Rueda Fija Nacional 8\"",
    categoryId: "ruedas", subcategoryId: "ruedas-nacionales",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783451290/Gemini_Generated_Image_f3tyrnf3tyrnf3ty_1_pxjzad.png",
    specs: { "Código": "RFN08", "Tipo": "Fija", "Diámetro": '8"', "Origen": "Nacional" },
    description: "Rueda fija nacional de 8 pulgadas para carros de carga, carros yegua y equipos de transporte manual que requieren desplazamiento firme y estable. Recomendada para uso en bodegas, talleres, comercio e industria, aportando resistencia y durabilidad en operaciones diarias.",
  },
  {
    id: "rgn08-giratoria-nacional", name: "Rueda Giratoria Nacional 8\"",
    categoryId: "ruedas", subcategoryId: "ruedas-nacionales",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783451117/giratoria_8_10_14_u5fqsc.png",
    specs: { "Código": "RGN08", "Tipo": "Giratoria 360°", "Diámetro": '8"', "Origen": "Nacional" },
    description: "Rueda giratoria nacional de 8 pulgadas para carros industriales que necesitan mejor maniobrabilidad en espacios reducidos. Ideal para carros planos, carros de carga y equipos logísticos, permite giros suaves y controlados en bodegas, pasillos, talleres y zonas de trabajo.",
  },
  {
    id: "rsn-8-sola", name: "Rueda SOLA 8\"",
    categoryId: "ruedas", subcategoryId: "ruedas-nacionales",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783451067/cauchoMaciza_8_10_chud16.png",
    specs: { "Código": "RSN-8", "Tipo": "Sola (sin horquilla)", "Diámetro": '8"', "Origen": "Nacional" },
    description: "Rueda sola nacional de 8 pulgadas para reposición o fabricación de carros de carga, carros yegua y equipos industriales. Es una alternativa resistente para mantener la movilidad de carros usados en bodegas, talleres, comercios, construcción y transporte interno.",
  },
  {
    id: "rsn-10-sola", name: "Rueda Sola 10\"",
    categoryId: "ruedas", subcategoryId: "ruedas-nacionales",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783451067/cauchoMaciza_8_10_chud16.png",
    specs: { "Código": "RSN-10", "Tipo": "Sola (sin horquilla)", "Diámetro": '10"', "Origen": "Nacional" },
    description: "Rueda sola nacional de 10 pulgadas para aplicaciones que requieren mayor altura, mejor desplazamiento y resistencia en carros de carga. Recomendada para transporte manual en industria, construcción, bodegas y talleres donde se movilizan cargas medianas o pesadas.",
  },
  {
    id: "rfn14-giratoria-14", name: "Rueda Giratoria 14\"",
    categoryId: "ruedas", subcategoryId: "ruedas-nacionales",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783451117/giratoria_8_10_14_u5fqsc.png",
    specs: { "Código": "RFN14", "Tipo": "Giratoria", "Diámetro": '14"', "Origen": "Nacional" },
    description: "Rueda giratoria nacional de 14 pulgadas para carros y equipos de transporte que necesitan alta movilidad y capacidad de maniobra. Su mayor diámetro facilita el desplazamiento en superficies de trabajo exigentes, ideal para uso industrial, logístico y de fabricación especial.",
  },
  {
    id: "rgn10-giratoria-10", name: "Rueda Giratoria 10\"",
    categoryId: "ruedas", subcategoryId: "ruedas-nacionales",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783451117/giratoria_8_10_14_u5fqsc.png",
    specs: { "Tipo": "Giratoria", "Diámetro": '10"', "Origen": "Nacional" },
    description: "Rueda giratoria nacional de 10 pulgadas para carros y equipos de transporte que necesitan alta movilidad y capacidad de maniobra. Facilita el desplazamiento en superficies de trabajo exigentes, ideal para uso industrial, logístico y de fabricación especial.",
  },

  // ─── RUEDAS IMPORTADAS ───────────────────────────────────────────────────────
  {
    id: "ri-goma-pp-freno", name: "Rueda Giratoria con Freno Goma Núcleo PP",
    categoryId: "ruedas", subcategoryId: "ruedas-importadas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783697793/Gemini_Generated_Image_6e2scw6e2scw6e2s_drvdgg.png",
    specs: {},
    description: "Maximiza la maniobrabilidad y seguridad de tus equipos de carga con la Rueda Industrial Giratoria con Freno. Este modelo integra una rueda de goma con núcleo de polipropileno (PP) montada sobre un soporte de acero galvanizado giratorio, equipado con un sistema de freno total que bloquea tanto el giro como el avance de la rueda para garantizar un posicionamiento firme y seguro.",
    fichaTecnica: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783699594/69720dee-a345-4df3-97f8-2832425ba2cf.png",
  },
  {
    id: "ri-goma-pp-giratoria", name: "Rueda Giratoria Goma Núcleo PP",
    categoryId: "ruedas", subcategoryId: "ruedas-importadas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783697437/Gemini_Generated_Image_grrlabgrrlabgrrl_jorano.png",
    specs: {},
    description: "Optimiza la agilidad de tus equipos de transporte con la Rueda Industrial Giratoria. Diseñada para ofrecer un giro fluido de 360°, esta horquilla giratoria facilita los cambios de dirección en espacios reducidos, convirtiéndola en la solución ideal para la logística interna de bodegas, fábricas y talleres. Combina una banda de rodadura de goma de alta calidad con un núcleo de polipropileno (PP), garantizando un desplazamiento silencioso, amortiguado y libre de vibraciones que protege tanto la carga como la superficie del suelo.",
    fichaTecnica: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783699548/6bf2f706-38f6-42c4-8237-1f65e649b7bd.png",
  },
  {
    id: "ri-goma-pp-sola", name: "Rueda Goma Núcleo PP",
    categoryId: "ruedas", subcategoryId: "ruedas-importadas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783697968/Gemini_Generated_Image_5fo3ui5fo3ui5fo3_omclmy.png",
    specs: {},
    description: "Optimiza el movimiento y la logística de tus equipos con nuestra Rueda Industrial de Goma con Núcleo de Polipropileno (PP). Diseñada específicamente para el exigente trabajo en bodegas, maestranzas y transporte de carga, esta rueda combina la absorción de impactos de la goma con la resistencia y ligereza de un centro de polipropileno de alta densidad.",
    fichaTecnica: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783699511/e00adb38-b8e3-4c1d-84ac-f5142ce80941.png",
  },
  {
    id: "ri-goma-pp-fija", name: "Rueda Fija Goma Núcleo PP",
    categoryId: "ruedas", subcategoryId: "ruedas-importadas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783697302/Gemini_Generated_Image_89ltys89ltys89lt_hw84nv.png",
    specs: {},
    description: "Garantiza la estabilidad direccional y el control en el transporte de tus cargas con la Rueda Industrial Fija. Este modelo de horquilla rígida está diseñado para mantener una guía precisa en línea recta, siendo el complemento indispensable para combinar con nuestras ruedas giratorias y armar configuraciones óptimas en todo tipo de carros industriales. Equipada con una banda de rodadura de goma y un centro de polipropileno (PP) de alta densidad, ofrece un desplazamiento suave que absorbe los impactos, protege el pavimento y reduce la fatiga del operario al mitigar las vibraciones.",
    fichaTecnica: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783699441/331b9502-b107-4815-b670-8a5d656b4d08.png",
  },
  {
    id: "ri-22013-fija-poliamida", name: "Rueda Fija Poliamida-Poliuretano",
    categoryId: "ruedas", subcategoryId: "ruedas-importadas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783450992/Gemini_Generated_Image_sfag3msfag3msfag_zcaser.png",
    specs: { "Código": "22013", "Diámetro": "200 mm", "Capacidad de Carga": "400 Kg", "Núcleo": "Poliamida inyectado", "Buje": "Acero 20mm", "Horquilla": "Acero", "Origen": "Importada" },
    description: "Rueda fija industrial de poliamida-poliuretano con diámetro 200 mm y capacidad de 400 kg, ideal para carros de carga, plataformas y equipos logísticos de alto rendimiento. Su núcleo de poliamida, buje de acero de 20 mm y horquilla de acero entregan resistencia y estabilidad.",
  },
  {
    id: "ri-22010-sola-poliamida", name: "Rueda Sola Poliamida-Poliuretano",
    categoryId: "ruedas", subcategoryId: "ruedas-importadas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783450989/Gemini_Generated_Image_rzxbx2rzxbx2rzxb_ynnmvb.png",
    specs: { "Código": "22010", "Diámetro": "200 mm", "Capacidad de Carga": "400 Kg", "Núcleo": "Poliamida inyectado", "Buje": "Acero 20mm", "Origen": "Importada" },
    description: "Rueda sola de poliamida-poliuretano de 200 mm para fabricación, reparación o mejora de carros industriales y equipos de transporte interno. Con núcleo de poliamida inyectado, buje de acero de 20 mm y capacidad de 400 kg, ofrece durabilidad, resistencia al desgaste y desplazamiento eficiente.",
  },
  {
    id: "rsge-goma-elastica-aluminio", name: "Rueda Goma Elástica Aluminio",
    categoryId: "ruedas", subcategoryId: "ruedas-importadas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783450498/goma_elastica_8_10_l4qyin.png",
    specs: { "Código": "RSGE", "Núcleo": "Aluminio", "Eje": "20mm", "Banda": "Goma elástica", "Origen": "Importada" },
    description: "Rueda goma elástica de alta resistencia con núcleo de aluminio. Diseñada para entornos industriales exigentes, combina la resistencia estructural del aluminio con la versatilidad y suavidad de la goma elástica de alta calidad, garantizando un rendimiento superior en diversas aplicaciones logísticas y de transporte de carga pesada.",
    fichaTecnica: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783700879/25987f74-878b-48d8-a4e7-0a74e5bbe37a.png",
  },
  {
    id: "ri-goma-metal", name: "Rueda Goma Metal",
    categoryId: "ruedas", subcategoryId: "ruedas-importadas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783961736/ChatGPT_Image_13_jul_2026_12_55_29_q5pssi.png",
    specs: { "Diámetro": '8" (200 mm) / 10" (250 mm)', "Capacidad de Carga": "120 Kg", "Banda": "Goma", "Soporte": "Metal", "Origen": "Importada" },
    description: "La rueda industrial de 8 pulgadas (200 mm) y 10 pulgadas (250 mm) es una excelente opción para la fabricación, reparación o reemplazo de carros de carga y equipos de transporte. Fabricada con materiales de alta calidad, ofrece un desplazamiento suave, gran resistencia al desgaste y una capacidad de carga de hasta 120 kg. Ideal para aplicaciones industriales, comerciales, bodegas y talleres donde se requiere durabilidad y un rendimiento confiable.",
  },
  {
    id: "ri-fija-goma-metal", name: "Rueda Fija Goma Metal",
    categoryId: "ruedas", subcategoryId: "ruedas-importadas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783961914/ChatGPT_Image_13_jul_2026_12_58_28_whbnst.png",
    specs: { "Diámetro": '8" (200 mm) / 10" (250 mm)', "Capacidad de Carga": "120 Kg", "Banda": "Goma", "Soporte": "Acero galvanizado fijo", "Origen": "Importada" },
    description: "La rueda industrial fija de 8 pulgadas (200 mm) y 10 pulgadas (250 mm) está diseñada para mantener un desplazamiento recto y estable en carros de carga, plataformas y equipos industriales. Su soporte de acero galvanizado proporciona una gran resistencia a la corrosión y al uso intensivo, soportando hasta 120 kg de carga. Es la solución ideal para aplicaciones donde se prioriza la estabilidad y la resistencia durante el transporte de materiales.",
  },
  {
    id: "ri-giratoria-goma-metal", name: "Rueda Giratoria Goma Metal",
    categoryId: "ruedas", subcategoryId: "ruedas-importadas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783962338/ChatGPT_Image_13_jul_2026_13_05_34_eqcw3o.png",
    specs: { "Diámetro": '8" (200 mm) / 10" (250 mm)', "Capacidad de Carga": "120 Kg", "Giro": "360°", "Soporte": "Acero galvanizado", "Origen": "Importada" },
    description: "La rueda industrial giratoria de 8 pulgadas (200 mm) y 10 pulgadas (250 mm) ofrece un giro de 360°, facilitando el movimiento y la maniobrabilidad de carros de carga, equipos industriales y plataformas en espacios reducidos. Su estructura de acero galvanizado garantiza una larga vida útil, mientras que su capacidad de carga de 120 kg la convierte en una alternativa confiable para industrias, bodegas, centros logísticos y comercios.",
  },
  {
    id: "ri-giratoria-freno-goma-metal", name: "Rueda Giratoria con Freno Goma Metal",
    categoryId: "ruedas", subcategoryId: "ruedas-importadas",
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783962210/ChatGPT_Image_13_jul_2026_13_03_24_vckrzh.png",
    specs: { "Diámetro": '8" (200 mm) / 10" (250 mm)', "Capacidad de Carga": "120 Kg", "Giro": "360°", "Freno": "Integrado", "Soporte": "Acero galvanizado", "Origen": "Importada" },
    description: "La rueda industrial giratoria con freno de 8 pulgadas (200 mm) y 10 pulgadas (250 mm) combina movilidad y seguridad para todo tipo de equipos de transporte. Su sistema de giro de 360° permite un desplazamiento preciso, mientras que el freno integrado bloquea la rueda para mantener el equipo inmovilizado cuando sea necesario. Con una capacidad de carga de hasta 120 kg y un soporte de acero galvanizado de alta resistencia, es ideal para carros de carga, mesas móviles, plataformas y equipos logísticos.",
  },


  // ─── ESCALERAS ───────────────────────────────────────────────────────────────
  {
    id: "escalera-avion-certificada", name: "Escalera Avión Certificada",
    categoryId: "escaleras", subcategoryId: null,
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783700372/Gemini_Generated_Image_h9o6kgh9o6kgh9o6_snnx6i.png",
    specs: {
      "Tipo de Producto": "Escalera de Plataforma Móvil (Tipo Avión)",
      "Condición": "Certificada para uso industrial pesado",
      "Material de la Estructura": "Acero estructural de alta resistencia",
      "Acabado": "Pintura electroestática termo-convertible (Color Azul Industrial)",
      "Altura a la Plataforma": "200 cm (2.0 metros)",
      "Altura de la Baranda de Seguridad": "90 cm",
      "Altura Total del Equipo": "290 cm (2.90 metros)",
      "Largo de la Base (Profundidad)": "170 cm",
      "Ancho de la Base": "70 cm",
      "Cantidad de Niveles": "8 peldaños + 1 plataforma superior de trabajo",
      "Tipo de Peldaño": "Acero con diseño diamantado antideslizante",
      "Sistema de Movilidad": "4 ruedas industriales con freno integrado de seguridad",
      "Capacidad de Carga Máxima": "150 kg – 200 kg",
    },
    description: "Optimiza las operaciones de almacenamiento y preparación de pedidos en altura con la Escalera Tipo Avión Certificada de 2.0 Metros. Diseñada especialmente para centros de distribución, bodegas logísticas y tareas de mantenimiento industrial, esta escalera combina una robusta estructura de acero con una movilidad excepcional, permitiendo un acceso rápido, seguro y eficiente a racks y estanterías elevadas. Fabricada bajo estrictos estándares de seguridad industrial, ofrece un entorno de trabajo ergonómico que disminuye el riesgo de accidentes laborales y mejora los tiempos de picking.",
  },
  {
    id: "escalera-seguridad-magna-efp04", name: "Escalera de Seguridad Magna EFP-04",
    categoryId: "escaleras", subcategoryId: null,
    image: "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783699786/523_lm1pqd.png",
    specs: {
      "Marca": "Magna",
      "Línea": "Industrial Heavy Duty",
      "Modelo": "EFP-04",
      "Material del Perfil": "Fibra de Vidrio (dieléctrico, no conductor de electricidad)",
      "Cantidad de Peldaños": "4 peldaños (incluyendo la plataforma)",
      "Capacidad de Carga Máxima": "150 kg",
      "Alcance Máximo del Usuario": "3.11 metros",
      "Altura a la Plataforma": "109 cm (1.09 m)",
      "Altura Total (Hasta la baranda superior)": "207 cm (2.07 m)",
      "Ancho de Base Abierta (Profundidad)": "71 cm",
      "Dimensiones de la Plataforma": "40 x 40 cm",
      "Peso Neto del Equipo": "13.7 kg",
      "Certificaciones": "Testeada por CESMEC / Bureau Veritas",
      "Garantía": "1 año de garantía de fábrica",
    },
    description: "Optimiza la seguridad y eficiencia en trabajos de altura con la Escalera de Plataforma en Fibra de Vidrio Magna EFP-04. Diseñada bajo estándares industriales exigentes, esta escalera tipo plataforma es la solución perfecta para tareas de mantenimiento, instalaciones eléctricas y operaciones en bodegas o talleres que demandan la máxima estabilidad y protección. Fabricada con perfiles de fibra de vidrio de alta resistencia, esta estructura es completamente no conductora de electricidad, proporcionando un entorno de trabajo dieléctrico totalmente seguro para electricistas y técnicos de mantenimiento industrial.",
  },

];

// Helpers
export const getProductsByCategory = (categoryId: string) => products.filter(p => p.categoryId === categoryId);
export const getProductsBySubcategory = (subcategoryId: string) => products.filter(p => p.subcategoryId === subcategoryId);
export const getProductById = (id: string) => products.find(p => p.id === id);
export const getCategoryById = (id: string) => categories.find(c => c.id === id);
export const getCategoryBySlug = (slug: string) => categories.find(c => c.slug === slug);
