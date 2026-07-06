import { Award, Star, Wrench, Clock, MapPin, Phone, Mail } from "lucide-react";

const VALUES = [
  { icon: Award, title: "Calidad", text: "Materiales de primera seleccion y procesos de fabricacion rigurosos en cada producto." },
  { icon: Star, title: "Experiencia", text: "Mas de 20 años en el mercado industrial y comercial chileno nos respaldan." },
  { icon: Wrench, title: "Fabricacion Propia", text: "Produccion nacional que nos permite personalizar y adaptar a las necesidades del cliente." },
  { icon: Clock, title: "Compromiso", text: "Plazos cumplidos, atencion personalizada y soporte post-venta de primer nivel." },
];

export default function Nosotros() {
  return (
    <div style={{ backgroundColor: "#ffffff", minHeight: "100vh" }}>
      {/* Hero */}
      <section className="py-20 px-4 sm:px-6" style={{ backgroundColor: "#f7f7f7", borderBottom: "1px solid #e5e5e5" }}>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img
              src="https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783367357/ChatGPT_Image_19_jun_2026_12_15_25_yru69d.png"
              alt="Quienes Somos - Procarros"
              className="w-full rounded-xl shadow-lg"
              style={{ objectFit: "cover", maxHeight: 420 }}
            />
          </div>
          <div className="order-1 lg:order-2 text-center lg:text-left">
            <span
              className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded inline-block mb-6"
              style={{ backgroundColor: "rgba(232,66,10,0.09)", color: "#e8420a" }}
            >
              La empresa
            </span>
            <h1
              className="mb-6"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2.5rem, 7vw, 4rem)",
                letterSpacing: "0.05em",
                color: "#111111",
              }}
            >
              QUIENES SOMOS
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: "#6b7280" }}>
              Somos una empresa chilena con mas de dos decadas fabricando y comercializando
              soluciones de carga y equipamiento industrial para el comercio y la industria nacional.
            </p>
          </div>
        </div>
      </section>

      {/* Historia */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="mb-6"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
                  letterSpacing: "0.05em",
                  color: "#111111",
                }}
              >
                NUESTRA HISTORIA
              </h2>
              <div className="flex flex-col gap-4">
                <p className="leading-relaxed" style={{ color: "#6b7280" }}>
                  Comenzamos siendo <span style={{ color: "#111111", fontWeight: 600 }}>INADER</span> (Industria Nacional de Ruedas)
                  hasta 1990, donde nos dedicabamos exclusivamente a la fabricacion de ruedas de alta resistencia.
                </p>
                <p className="leading-relaxed" style={{ color: "#6b7280" }}>
                  Desde entonces evolucionamos hacia una empresa completa de equipamiento industrial y comercial,
                  incorporando carros de carga, maquinaria pesada, escaleras, y una creciente linea de productos
                  para el hogar y la gastronomia.
                </p>
                <p className="leading-relaxed" style={{ color: "#6b7280" }}>
                  Hoy, <span style={{ color: "#111111", fontWeight: 600 }}>Procarros</span> es sinonimo de calidad y confianza
                  en la industria chilena, atendiendo a grandes empresas, comercios y distribuidores a lo largo de todo el pais.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "+20", label: "Años de experiencia" },
                { value: "100%", label: "Fabricacion nacional" },
                { value: "Todo", label: "Chile cubierto" },
                { value: "+500", label: "Clientes activos" },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className="procarros-card flex flex-col items-center justify-center py-8 px-4 text-center gap-2"
                >
                  <span
                    className="text-4xl"
                    style={{ fontFamily: "'Bebas Neue', sans-serif", color: "#e8420a", letterSpacing: "0.05em" }}
                  >
                    {value}
                  </span>
                  <span className="text-sm" style={{ color: "#6b7280" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4 sm:px-6" style={{ backgroundColor: "#f7f7f7" }}>
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-center mb-10"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
              letterSpacing: "0.05em",
              color: "#111111",
            }}
          >
            NUESTROS VALORES
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="procarros-card p-6 flex flex-col gap-4">
                <div
                  className="flex items-center justify-center rounded-xl self-start"
                  style={{ backgroundColor: "rgba(232,66,10,0.08)", width: 44, height: 44 }}
                >
                  <Icon size={22} style={{ color: "#e8420a" }} />
                </div>
                <h3 className="font-bold uppercase" style={{ fontFamily: "'Inter', sans-serif", color: "#111111" }}>
                  {title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6b7280" }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div
            className="rounded-xl p-8 flex flex-col gap-6"
            style={{ backgroundColor: "#f7f7f7", border: "1px solid #e5e5e5" }}
          >
            <h2
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", letterSpacing: "0.05em", color: "#111111" }}
            >
              DONDE ENCONTRARNOS
            </h2>
            <div className="flex flex-col gap-4">
              {[
                { Icon: MapPin, text: "Baquedano 561, San Bernardo, Santiago, Chile" },
                { Icon: Phone, text: "+569 26388832 / +569 63682810" },
                { Icon: Mail, text: "ventas@procarros.cl" },
              ].map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <Icon size={18} style={{ color: "#e8420a", flexShrink: 0 }} />
                  <span style={{ color: "#6b7280" }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
