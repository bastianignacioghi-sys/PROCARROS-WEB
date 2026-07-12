import Breadcrumb from "@/components/Breadcrumb";

const WA_LINK = `https://wa.me/${import.meta.env.VITE_WA_NUMBER}?text=Hola%2C%20me%20interesa%20cotizar%20un%20trabajo%20especial`;

export default function TrabajosEspeciales() {
  return (
    <div style={{ backgroundColor: "#ffffff", minHeight: "100vh" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <Breadcrumb
          items={[
            { label: "Inicio", href: "/" },
            { label: "Productos", href: "/productos" },
            { label: "Trabajos Especiales" },
          ]}
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center mt-8">
          {/* Left — text */}
          <div className="flex flex-col gap-8">
            <div>
              <h1
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(2.5rem, 6vw, 4rem)",
                  letterSpacing: "0.05em",
                  color: "#111111",
                  lineHeight: 1.1,
                }}
              >
                TRABAJOS
                <br />
                <span style={{ color: "#e8420a" }}>ESPECIALES</span>
              </h1>
            </div>

            <p
              className="leading-relaxed text-base"
              style={{ color: "#4b5563", maxWidth: 540 }}
            >
              Fabricamos carros de carga a medida para proyectos especiales y necesidades industriales específicas. Si el equipo que busca no existe o requiere características particulares, diseñamos y fabricamos una solución personalizada según sus requerimientos. Desarrollamos carros para minería, logística, bodegas, construcción, manufactura y otras industrias, utilizando materiales de alta resistencia y más de 30 años de experiencia para entregar productos seguros, duraderos y adaptados a cada operación.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent px-8 py-4 text-base font-bold inline-flex items-center justify-center gap-3"
                data-testid="btn-wa-trabajos-especiales"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.557 4.123 1.528 5.855L0 24l6.335-1.508A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.651-.502-5.176-1.379l-.37-.221-3.762.896.952-3.668-.242-.384A9.944 9.944 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
                Solicitar Cotización
              </a>
            </div>
          </div>

          {/* Right — image */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: "1px solid #e5e5e5" }}
          >
            <img
              src="https://res.cloudinary.com/dnlpxcjpw/image/upload/v1783867989/experienced-worker-is-repairing-metal_q3wkdl.jpg"
              alt="Trabajos especiales industriales"
              className="w-full h-full object-cover"
              style={{ minHeight: 420 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
