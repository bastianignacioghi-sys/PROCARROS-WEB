import { Link } from "wouter";
import { Award, DollarSign, Layers, Clock, MessageCircle } from "lucide-react";
import { categories, products } from "@/data/products";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";

const WA_GENERIC = "https://wa.me/56926388832?text=Hola%2C%20me%20interesa%20cotizar%20un%20producto";

const FEATURED_IDS = [
  "cy-150k-liviano",
  "cy-250k-normal",
  "cpl300k",
  "rfn08-fija-nacional",
  "rgn08-giratoria-nacional",
  "piso-escala-titan",
  "estufa-patio-baja",
  "parrilla-fogon-zeus",
];

const PILLARS = [
  {
    icon: Award,
    title: "Reconocidos",
    text: "Mas de 20 anos en el mercado nacional, evolucionando continuamente en procesos y materiales.",
  },
  {
    icon: DollarSign,
    title: "Precios convenientes",
    text: "Fabricacion local de alta calidad y productos importados seleccionados.",
  },
  {
    icon: Layers,
    title: "Portafolio",
    text: "Si no existe lo fabricamos, si no esta en Chile podemos importarlo.",
  },
  {
    icon: Clock,
    title: "Compromiso",
    text: "Cumplimos con los plazos de fabricacion y ofrecemos soporte de primer nivel.",
  },
];

const CLIENT_NAMES = ["Sodimac", "Falabella", "SMU", "Cencosud", "Arauco", "CMPC", "Codelco", "BHP"];

const heroImages = [
  "https://procarros.cl/wp-content/uploads/2021/12/1yeg-300x300.jpg",
  "https://procarros.cl/wp-content/uploads/2021/12/8fija-300x300.jpg",
  "https://procarros.cl/wp-content/uploads/2021/12/1-2-3-4-5-300x300.png",
  "https://procarros.cl/wp-content/uploads/2021/12/8-300x300.jpg",
];

export default function Home() {
  const featuredProducts = FEATURED_IDS.map(id => products.find(p => p.id === id)).filter(Boolean) as typeof products;

  return (
    <div style={{ backgroundColor: "#0a0a0a" }}>
      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center dot-pattern"
        style={{ backgroundColor: "#0a0a0a" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full py-20">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            {/* Left */}
            <div className="lg:col-span-3 flex flex-col gap-6">
              <span
                className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded self-start"
                style={{ backgroundColor: "rgba(232,66,10,0.15)", color: "#e8420a" }}
              >
                Hecho en Chile · +20 Anos en el Mercado
              </span>

              <h1
                className="leading-none text-white"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(3rem, 8vw, 6rem)",
                  letterSpacing: "0.04em",
                }}
              >
                ALIVIANANDO
                <br />
                <span style={{ color: "#e8420a" }}>LA CARGA</span>
              </h1>

              <p className="text-lg leading-relaxed max-w-lg" style={{ color: "#9ca3af" }}>
                Diseno, fabricacion y tecnologia para el comercio y la industria.
                Cotiza directamente con nosotros.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/productos">
                  <span
                    className="btn-accent px-8 py-3 text-base font-semibold cursor-pointer inline-block"
                    data-testid="btn-ver-catalogo"
                  >
                    Ver Catalogo
                  </span>
                </Link>
                <a
                  href={WA_GENERIC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-accent px-8 py-3 text-base font-semibold inline-flex items-center gap-2"
                  data-testid="btn-wa-hero"
                >
                  <MessageCircle size={18} />
                  Cotizar por WhatsApp
                </a>
              </div>
            </div>

            {/* Right — product image collage */}
            <div className="lg:col-span-2 grid grid-cols-2 gap-3">
              {heroImages.map((src, i) => (
                <div
                  key={i}
                  className="procarros-card flex items-center justify-center p-4"
                  style={{ height: "140px" }}
                >
                  <img
                    src={src}
                    alt="Producto Procarros"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <div style={{ backgroundColor: "#111111", borderTop: "1px solid #222222", borderBottom: "1px solid #222222" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-0 sm:divide-x divide-[#333]">
            {["+20 Anos en el mercado", "Despacho a todo Chile", "Fabricacion a medida"].map((stat, i) => (
              <div key={i} className="px-8 text-center">
                <span className="font-semibold text-white text-sm sm:text-base">{stat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CATEGORIES */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-white mb-3"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)", letterSpacing: "0.05em" }}
            >
              NUESTROS PRODUCTOS
            </h2>
            <p style={{ color: "#9ca3af" }}>Encuentra el equipamiento que necesitas</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map(cat => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-20 px-4 sm:px-6" style={{ backgroundColor: "#0d0d0d" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-white mb-3"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)", letterSpacing: "0.05em" }}
            >
              PRODUCTOS MAS CONSULTADOS
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/productos">
              <span className="btn-outline-accent px-8 py-3 text-base cursor-pointer inline-block" data-testid="btn-catalogo-completo">
                Ver Catalogo Completo
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* WHY PROCARROS */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-white mb-3"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)", letterSpacing: "0.05em" }}
            >
              POR QUE PROCARROS
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex flex-col gap-4 p-6 procarros-card">
                <div
                  className="flex items-center justify-center rounded-lg self-start"
                  style={{ backgroundColor: "rgba(232,66,10,0.12)", width: 44, height: 44 }}
                >
                  <Icon size={22} style={{ color: "#e8420a" }} />
                </div>
                <h3 className="text-white font-bold text-lg uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#9ca3af" }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ backgroundColor: "#e8420a" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center flex flex-col items-center gap-6">
          <h2
            className="text-white"
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2rem, 6vw, 4rem)", letterSpacing: "0.05em" }}
          >
            COTIZA CON NOSOTROS
          </h2>
          <p className="text-white/90 text-lg">
            Despachamos a todo Chile · Fabricacion a medida · Atencion personalizada
          </p>
          <a
            href={WA_GENERIC}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white font-bold px-10 py-4 rounded-lg text-lg inline-flex items-center gap-3 transition-opacity hover:opacity-90"
            style={{ color: "#0a0a0a" }}
            data-testid="btn-wa-cta-banner"
          >
            <MessageCircle size={22} />
            Escribir por WhatsApp
          </a>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="py-16 px-4 sm:px-6" style={{ backgroundColor: "#0d0d0d" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2
              className="text-white mb-2"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(1.5rem, 4vw, 2.5rem)", letterSpacing: "0.05em" }}
            >
              EMPRESAS QUE CONFIAN EN NOSOTROS
            </h2>
            <p className="text-sm" style={{ color: "#9ca3af" }}>Llevan anos eligiendo la calidad Procarros</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {CLIENT_NAMES.map(name => (
              <div
                key={name}
                className="flex items-center justify-center rounded-lg font-bold text-sm"
                style={{
                  backgroundColor: "#161616",
                  border: "1px solid #222222",
                  width: 120,
                  height: 56,
                  color: "#9ca3af",
                }}
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
