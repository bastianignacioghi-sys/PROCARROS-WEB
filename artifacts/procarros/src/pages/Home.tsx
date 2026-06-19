import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Award, DollarSign, Layers, Clock, MessageCircle, Truck, Circle, Package, ArrowUp, Droplets, Bike, Flame, ChevronRight } from "lucide-react";
import { categories, products } from "@/data/products";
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
  { icon: Award, title: "Reconocidos", text: "Mas de 20 anos en el mercado nacional, evolucionando continuamente en procesos y materiales." },
  { icon: DollarSign, title: "Precios convenientes", text: "Fabricacion local de alta calidad y productos importados seleccionados." },
  { icon: Layers, title: "Portafolio", text: "Si no existe lo fabricamos, si no esta en Chile podemos importarlo." },
  { icon: Clock, title: "Compromiso", text: "Cumplimos con los plazos de fabricacion y ofrecemos soporte de primer nivel." },
];

const CLIENT_NAMES = ["Sodimac", "Falabella", "SMU", "Cencosud", "Arauco", "CMPC", "Codelco", "BHP"];

const ICON_MAP: Record<string, React.ElementType> = {
  Truck, Circle, Package, ArrowUp, Droplets, Bike, Flame, Grill: Flame,
};

const HERO_IMAGES = [
  "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1781885789/ChatGPT_Image_19_jun_2026_12_15_25_mkmjud.png",
  "https://res.cloudinary.com/dnlpxcjpw/image/upload/v1781886682/Gemini_Generated_Image_kc92phkc92phkc92_jmej3m.png",
];

export default function Home() {
  const featuredProducts = FEATURED_IDS
    .map(id => products.find(p => p.id === id))
    .filter(Boolean) as typeof products;

  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % HERO_IMAGES.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ backgroundColor: "#ffffff" }}>

      {/* ── HERO ── */}
      <section style={{ backgroundColor: "#ffffff", borderBottom: "1px solid #e5e5e5", overflow: "hidden" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div className="grid lg:grid-cols-5 gap-6 items-stretch">

            {/* Left — auto-sliding carousel */}
            <div
              className="lg:col-span-3 relative rounded-2xl overflow-hidden"
              style={{ minHeight: 520 }}
            >
              {/* Slides */}
              {HERO_IMAGES.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`Procarros imagen ${i + 1}`}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{
                    opacity: i === slide ? 1 : 0,
                    transition: "opacity 0.9s ease-in-out",
                  }}
                />
              ))}

              {/* Bottom gradient — headline overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.18) 55%, transparent 100%)",
                  pointerEvents: "none",
                }}
              />

              {/* Right-edge fade to white — blends into category grid */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to right, transparent 55%, #ffffff 100%)",
                  pointerEvents: "none",
                }}
              />

              {/* Text overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-7" style={{ paddingRight: "28%" }}>
                <span
                  className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded inline-block mb-3"
                  style={{ backgroundColor: "rgba(232,66,10,0.85)", color: "#ffffff" }}
                >
                  Hecho en Chile · +20 Anos
                </span>
                <h1
                  className="leading-none mb-4"
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "clamp(2.4rem, 5vw, 4rem)",
                    letterSpacing: "0.04em",
                    color: "#ffffff",
                    textShadow: "0 2px 12px rgba(0,0,0,0.4)",
                  }}
                >
                  ALIVIANANDO
                  <br />
                  <span style={{ color: "#e8420a" }}>LA CARGA</span>
                </h1>
                <p className="text-sm leading-relaxed mb-5" style={{ color: "rgba(255,255,255,0.85)" }}>
                  Diseno, fabricacion y tecnologia para el comercio y la industria.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/productos">
                    <span
                      className="btn-accent px-5 py-2.5 text-sm font-semibold cursor-pointer inline-block"
                      data-testid="btn-ver-catalogo"
                    >
                      Ver Catalogo
                    </span>
                  </Link>
                  <a
                    href={WA_GENERIC}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.15)",
                      color: "#ffffff",
                      border: "1.5px solid rgba(255,255,255,0.5)",
                      backdropFilter: "blur(4px)",
                    }}
                    data-testid="btn-wa-hero"
                  >
                    <MessageCircle size={15} />
                    Cotizar
                  </a>
                </div>
              </div>

              {/* Slide dots */}
              <div className="absolute bottom-4 right-4 flex gap-2" style={{ paddingRight: "5%" }}>
                {HERO_IMAGES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSlide(i)}
                    style={{
                      width: i === slide ? 20 : 8,
                      height: 8,
                      borderRadius: 4,
                      border: "none",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      backgroundColor: i === slide ? "#e8420a" : "rgba(255,255,255,0.5)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Right — category icon cards grid (4 main categories) */}
            <div className="lg:col-span-2 grid grid-cols-2 gap-3 content-center">
              {categories.filter(cat => !["portabidones","bicicletero","estufas","parrillas"].includes(cat.slug)).map(cat => {
                const Icon = ICON_MAP[cat.icon] ?? Package;
                return (
                  <Link key={cat.id} href={`/categoria/${cat.slug}`} data-testid={`hero-card-${cat.id}`}>
                    <div
                      className="group flex flex-col items-center justify-center gap-3 rounded-xl cursor-pointer transition-all duration-200"
                      style={{
                        border: "1.5px solid #e5e5e5",
                        backgroundColor: "#ffffff",
                        padding: "24px 12px",
                        minHeight: "120px",
                      }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLDivElement).style.borderColor = "#e8420a";
                        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 16px rgba(232,66,10,0.12)";
                        (e.currentTarget as HTMLDivElement).style.backgroundColor = "#fffaf9";
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLDivElement).style.borderColor = "#e5e5e5";
                        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                        (e.currentTarget as HTMLDivElement).style.backgroundColor = "#ffffff";
                      }}
                    >
                      <div
                        className="flex items-center justify-center rounded-xl"
                        style={{
                          width: 52,
                          height: 52,
                          backgroundColor: "rgba(232,66,10,0.08)",
                        }}
                      >
                        <Icon size={26} style={{ color: "#e8420a" }} />
                      </div>
                      <span
                        className="text-center leading-tight font-semibold text-xs uppercase tracking-wide"
                        style={{ color: "#111111" }}
                      >
                        {cat.name}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <div style={{ backgroundColor: "#f7f7f7", borderBottom: "1px solid #e5e5e5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-0 sm:divide-x divide-gray-200">
            {["+20 Anos en el mercado", "Despacho a todo Chile", "Fabricacion a medida"].map((stat, i) => (
              <div key={i} className="px-10 text-center">
                <span className="font-semibold text-sm sm:text-base" style={{ color: "#111111" }}>{stat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CATEGORIES SECTION */}
      <section className="py-20 px-4 sm:px-6" style={{ backgroundColor: "#ffffff" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2
                className="mb-2"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(2rem, 5vw, 3rem)",
                  letterSpacing: "0.05em",
                  color: "#111111",
                }}
              >
                NUESTROS PRODUCTOS
              </h2>
              <p style={{ color: "#6b7280" }}>Encuentra el equipamiento que necesitas</p>
            </div>
            <Link href="/productos">
              <span className="hidden sm:flex items-center gap-1 text-sm font-semibold cursor-pointer" style={{ color: "#e8420a" }}>
                Ver todos <ChevronRight size={16} />
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map(cat => {
              const Icon = ICON_MAP[cat.icon] ?? Package;
              return (
                <Link key={cat.id} href={`/categoria/${cat.slug}`}>
                  <div
                    className="procarros-card group cursor-pointer h-full flex flex-col p-6 gap-4"
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className="flex items-center justify-center rounded-xl"
                        style={{ backgroundColor: "rgba(232,66,10,0.08)", width: 52, height: 52 }}
                      >
                        <Icon size={26} style={{ color: "#e8420a" }} />
                      </div>
                      <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "#e8420a" }} />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.25rem", letterSpacing: "0.05em", color: "#111111" }}>
                        {cat.name}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: "#6b7280" }}>{cat.description}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-20 px-4 sm:px-6" style={{ backgroundColor: "#f7f7f7" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2
                className="mb-2"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(2rem, 5vw, 3rem)",
                  letterSpacing: "0.05em",
                  color: "#111111",
                }}
              >
                PRODUCTOS MAS CONSULTADOS
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/productos">
              <span
                className="btn-outline-accent px-8 py-3 text-base cursor-pointer inline-block"
                data-testid="btn-catalogo-completo"
              >
                Ver Catalogo Completo
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* WHY PROCARROS */}
      <section className="py-20 px-4 sm:px-6" style={{ backgroundColor: "#ffffff" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="mb-3"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2rem, 5vw, 3rem)",
                letterSpacing: "0.05em",
                color: "#111111",
              }}
            >
              POR QUE PROCARROS
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex flex-col gap-4 p-6 procarros-card">
                <div
                  className="flex items-center justify-center rounded-xl self-start"
                  style={{ backgroundColor: "rgba(232,66,10,0.08)", width: 44, height: 44 }}
                >
                  <Icon size={22} style={{ color: "#e8420a" }} />
                </div>
                <h3 className="font-bold text-lg uppercase" style={{ fontFamily: "'Inter', sans-serif", color: "#111111" }}>
                  {title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6b7280" }}>{text}</p>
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
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(2rem, 6vw, 4rem)",
              letterSpacing: "0.05em",
            }}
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
            style={{ color: "#e8420a" }}
            data-testid="btn-wa-cta-banner"
          >
            <MessageCircle size={22} />
            Escribir por WhatsApp
          </a>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="py-16 px-4 sm:px-6" style={{ backgroundColor: "#f7f7f7" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2
              className="mb-2"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
                letterSpacing: "0.05em",
                color: "#111111",
              }}
            >
              EMPRESAS QUE CONFIAN EN NOSOTROS
            </h2>
            <p className="text-sm" style={{ color: "#6b7280" }}>Llevan anos eligiendo la calidad Procarros</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {CLIENT_NAMES.map(name => (
              <div
                key={name}
                className="flex items-center justify-center rounded-xl font-bold text-sm"
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e5e5e5",
                  width: 120,
                  height: 56,
                  color: "#6b7280",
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
