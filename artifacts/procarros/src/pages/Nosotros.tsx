import { Award, Star, Wrench, Clock, MapPin, Phone, Mail } from "lucide-react";

const VALUES = [
  { icon: Award, title: "Calidad", text: "Materiales de primera seleccion y procesos de fabricacion rigurosos en cada producto." },
  { icon: Star, title: "Experiencia", text: "Mas de 20 anos en el mercado industrial y comercial chileno nos respaldan." },
  { icon: Wrench, title: "Fabricacion Propia", text: "Produccion nacional que nos permite personalizar y adaptar a las necesidades del cliente." },
  { icon: Clock, title: "Compromiso", text: "Plazos cumplidos, atencion personalizada y soporte post-venta de primer nivel." },
];

export default function Nosotros() {
  return (
    <div style={{ backgroundColor: "#0a0a0a", minHeight: "100vh" }}>
      {/* Hero */}
      <section
        className="py-20 px-4 sm:px-6"
        style={{ backgroundColor: "#111111", borderBottom: "1px solid #222222" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <span
            className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded inline-block mb-6"
            style={{ backgroundColor: "rgba(232,66,10,0.15)", color: "#e8420a" }}
          >
            La empresa
          </span>
          <h1
            className="text-white mb-6"
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 7vw, 5rem)", letterSpacing: "0.05em" }}
          >
            QUIENES SOMOS
          </h1>
          <p className="text-lg leading-relaxed" style={{ color: "#9ca3af" }}>
            Somos una empresa chilena con mas de dos decadas fabricando y comercializando
            soluciones de carga y equipamiento industrial para el comercio y la industria nacional.
          </p>
        </div>
      </section>

      {/* Historia */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="text-white mb-6"
                style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.5rem)", letterSpacing: "0.05em" }}
              >
                NUESTRA HISTORIA
              </h2>
              <div className="flex flex-col gap-4">
                <p className="leading-relaxed" style={{ color: "#9ca3af" }}>
                  Comenzamos siendo <span className="text-white font-semibold">INADER</span> (Industria Nacional de Ruedas)
                  hasta 1990, donde nos dedicabamos exclusivamente a la fabricacion de ruedas de alta resistencia.
                </p>
                <p className="leading-relaxed" style={{ color: "#9ca3af" }}>
                  Desde entonces evolucionamos hacia una empresa completa de equipamiento industrial y comercial,
                  incorporando carros de carga, maquinaria pesada, escaleras, y una creciente linea de productos
                  para el hogar y la gastronomia.
                </p>
                <p className="leading-relaxed" style={{ color: "#9ca3af" }}>
                  Hoy, <span className="text-white font-semibold">Procarros</span> es sinonimo de calidad y confianza
                  en la industria chilena, atendiendo a grandes empresas, comercios y distribuidores a lo largo de todo el pais.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "+20", label: "Anos de experiencia" },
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
                  <span className="text-sm" style={{ color: "#9ca3af" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4 sm:px-6" style={{ backgroundColor: "#0d0d0d" }}>
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-white text-center mb-10"
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.5rem)", letterSpacing: "0.05em" }}
          >
            NUESTROS VALORES
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="procarros-card p-6 flex flex-col gap-4">
                <div
                  className="flex items-center justify-center rounded-lg self-start"
                  style={{ backgroundColor: "rgba(232,66,10,0.12)", width: 44, height: 44 }}
                >
                  <Icon size={22} style={{ color: "#e8420a" }} />
                </div>
                <h3 className="text-white font-bold uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#9ca3af" }}>{text}</p>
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
            style={{ backgroundColor: "#111111", border: "1px solid #222222" }}
          >
            <h2
              className="text-white"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", letterSpacing: "0.05em" }}
            >
              DONDE ENCONTRARNOS
            </h2>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <MapPin size={18} style={{ color: "#e8420a", flexShrink: 0 }} />
                <span style={{ color: "#9ca3af" }}>Baquedano 561, San Bernardo, Santiago, Chile</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} style={{ color: "#e8420a", flexShrink: 0 }} />
                <span style={{ color: "#9ca3af" }}>+569 26388832 / +569 63682810</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} style={{ color: "#e8420a", flexShrink: 0 }} />
                <span style={{ color: "#9ca3af" }}>ventas@procarros.cl</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
