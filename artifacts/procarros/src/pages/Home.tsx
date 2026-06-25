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
  { icon: Award, title: "Reconocidos", text: "Mas de 20 años en el mercado nacional, evolucionando continuamente en procesos y materiales." },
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

const HERO_CATEGORIES = [
  { slug: "carros",          cta: "Conoce nuestros carros" },
  { slug: "ruedas",          cta: "Ver nuestras ruedas" },
  { slug: "maquinaria-carga",cta: "Ver maquinaria" },
  { slug: "escaleras",       cta: "Ver escaleras" },
];

function FlipCard({ cat, Icon, cta }: { cat: { name: string; slug: string }; Icon: React.ElementType; cta: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      style={{ perspective: 1000, height: 180 }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transition: "transform 0.55s cubic-bezier(0.4,0.2,0.2,1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          style={{
            position: "absolute", inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            backgroundColor: "rgba(255,255,255,0.12)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            border: "1.5px solid rgba(255,255,255,0.25)",
            borderRadius: 20,
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center", gap: 14,
          }}
        >
          <div style={{
            width: 72, height: 72, borderRadius: 16,
            backgroundColor: "#e8420a",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Icon size={38} style={{ color: "#ffffff" }} />
          </div>
          <span style={{
            fontWeight: 700, fontSize: 12,
            letterSpacing: "0.08em", textTransform: "uppercase",
            color: "#ffffff", textAlign: "center", lineHeight: 1.3, padding: "0 12px",
          }}>
            {cat.name}
          </span>
        </div>

        {/* Back */}
        <div
          style={{
            position: "absolute", inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            backgroundColor: "#e8420a",
            borderRadius: 20,
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center", gap: 12, padding: 20,
          }}
        >
          <div style={{
            width: 64, height: 64, borderRadius: 14,
            backgroundColor: "rgba(255,255,255,0.2)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Icon size={34} style={{ color: "#ffffff" }} />
          </div>
          <span style={{
            fontWeight: 700, fontSize: 12,
            letterSpacing: "0.08em", textTransform: "uppercase",
            color: "#ffffff", textAlign: "center", lineHeight: 1.3,
          }}>
            {cat.name}
          </span>
          <span style={{
            fontSize: 11, color: "rgba(255,255,255,0.9)",
            textAlign: "center", lineHeight: 1.5,
            padding: "6px 12px",
            backgroundColor: "rgba(0,0,0,0.15)",
            borderRadius: 20,
          }}>
            {cta} →
          </span>
        </div>
      </div>
    </div>
  );
}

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
      <section style={{ position: "relative", overflow: "hidden", minHeight: 620, borderBottom: "1px solid #e5e5e5" }}>

        {/* Full-bleed carousel background */}
        {HERO_IMAGES.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`Procarros imagen ${i + 1}`}
            style={{
              position: "absolute", inset: 0,
              width: "100%", height: "100%", objectFit: "cover",
              opacity: i === slide ? 1 : 0,
              transition: "opacity 1s ease-in-out",
            }}
          />
        ))}

        {/* Gradient overlay — strong on left for text, softer in center */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: "linear-gradient(to right, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.45) 100%)",
        }} />

        {/* Content over the image */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6" style={{ position: "relative", zIndex: 1, paddingTop: 80, paddingBottom: 80 }}>
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left — headline + CTAs */}
            <div className="flex flex-col gap-6">
              <span
                className="text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded self-start"
                style={{ backgroundColor: "#e8420a", color: "#ffffff" }}
              >
                Hecho en Chile · +20 Años
              </span>
              <h1
                className="leading-none"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(3.5rem, 7vw, 6rem)",
                  letterSpacing: "0.04em",
                  color: "#ffffff",
                  textShadow: "0 2px 24px rgba(0,0,0,0.5)",
                }}
              >
                ALIVIANANDO
                <br />
                <span style={{ color: "#e8420a" }}>LA CARGA</span>
              </h1>
              <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.85)", maxWidth: 420 }}>
                Diseño, fabricacion y tecnologia para el comercio y la industria chilena. Cotiza directamente con nosotros.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/productos">
                  <span
                    className="btn-accent px-7 py-3 text-sm font-semibold cursor-pointer inline-block"
                    data-testid="btn-ver-catalogo"
                  >
                    Ver Catalogo
                  </span>
                </Link>
                <a
                  href={WA_GENERIC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold rounded"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.12)",
                    color: "#ffffff",
                    border: "1.5px solid rgba(255,255,255,0.45)",
                    backdropFilter: "blur(6px)",
                  }}
                  data-testid="btn-wa-hero"
                >
                  <MessageCircle size={16} />
                  Cotizar
                </a>
              </div>
            </div>

            {/* Right — flip cards 2×2 */}
            <div className="grid grid-cols-2 gap-5">
              {HERO_CATEGORIES.map(({ slug, cta }) => {
                const cat = categories.find(c => c.slug === slug);
                if (!cat) return null;
                const Icon = ICON_MAP[cat.icon] ?? Package;
                return (
                  <Link key={slug} href={`/categoria/${slug}`} data-testid={`hero-card-${cat.id}`}>
                    <FlipCard cat={cat} Icon={Icon} cta={cta} />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Slide dots — bottom center */}
        <div style={{
          position: "absolute", bottom: 24, left: "50%",
          transform: "translateX(-50%)", display: "flex", gap: 8, zIndex: 2,
        }}>
          {HERO_IMAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              style={{
                width: i === slide ? 24 : 8, height: 8, borderRadius: 4,
                border: "none", cursor: "pointer", transition: "all 0.3s ease",
                backgroundColor: i === slide ? "#e8420a" : "rgba(255,255,255,0.45)",
              }}
            />
          ))}
        </div>
      </section>
      {/* STATS BAR */}
      <div style={{ backgroundColor: "#f7f7f7", borderBottom: "1px solid #e5e5e5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-0 sm:divide-x divide-gray-200">
            {["+20 Años en el mercado", "Despacho a todo Chile", "Fabricacion a medida"].map((stat, i) => (
              <div key={i} className="px-10 text-center">
                <span className="font-semibold text-sm sm:text-base" style={{ color: "#111111" }}>{stat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* CLIENT MARQUEE */}
      <div style={{ backgroundColor: "var(--bg-tint)", borderBottom: "1px solid #e5e5e5", overflow: "hidden", position: "relative", padding: "20px 0" }}>
        {/* Fade masks on edges */}
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 80, background: "linear-gradient(to right, var(--bg-tint), transparent)", zIndex: 1, pointerEvents: "none" }} />
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 80, background: "linear-gradient(to left, var(--bg-tint), transparent)", zIndex: 1, pointerEvents: "none" }} />
        <div className="marquee-track">
          {[...CLIENT_NAMES, ...CLIENT_NAMES].map((name, i) => (
            <div
              key={i}
              className="flex items-center justify-center font-bold text-sm rounded-xl flex-shrink-0"
              style={{
                backgroundColor: "#f7f7f7",
                border: "1px solid #e5e5e5",
                width: 140,
                height: 52,
                marginRight: 16,
                color: "#6b7280",
                letterSpacing: "0.04em",
              }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
      {/* CATEGORIES SECTION */}
      <section className="py-20 px-4 sm:px-6" style={{ backgroundColor: "var(--bg-tint)" }}>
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
      <section className="py-20 px-4 sm:px-6" style={{ backgroundColor: "var(--dark-section)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="mb-3"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2rem, 5vw, 3rem)",
                letterSpacing: "0.05em",
                color: "#ffffff",
              }}
            >PERO, ¿POR QUÉ PROCARROS?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="flex flex-col gap-4 p-6 rounded-xl"
                style={{ backgroundColor: "var(--dark-section-2)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <div
                  className="flex items-center justify-center rounded-xl self-start"
                  style={{ backgroundColor: "var(--accent-soft)", width: 44, height: 44 }}
                >
                  <Icon size={22} style={{ color: "#e8420a" }} />
                </div>
                <h3 className="font-bold text-lg uppercase" style={{ fontFamily: "'Inter', sans-serif", color: "#ffffff" }}>
                  {title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>{text}</p>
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
    </div>
  );
}
