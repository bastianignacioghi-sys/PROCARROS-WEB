import { useState } from "react";
import { Building2, Package, TrendingUp, Users } from "lucide-react";

const BENEFITS = [
  { icon: Package, title: "Precios especiales", text: "Accede a tarifas preferenciales por volumen de compra." },
  { icon: TrendingUp, title: "Stock garantizado", text: "Prioridad en despacho y disponibilidad de productos." },
  { icon: Users, title: "Atencion dedicada", text: "Ejecutivo de cuenta exclusivo para distribuidores." },
  { icon: Building2, title: "Credito comercial", text: "Condiciones de pago flexibles para distribuidores calificados." },
];

export default function Mayoristas() {
  const [form, setForm] = useState({ nombre: "", empresa: "", telefono: "", mensaje: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hola%2C%20soy%20mayorista.%0ANombre%3A%20${encodeURIComponent(form.nombre)}%0AEmpresa%3A%20${encodeURIComponent(form.empresa)}%0ATel%C3%A9fono%3A%20${encodeURIComponent(form.telefono)}%0AMensaje%3A%20${encodeURIComponent(form.mensaje)}`;
    window.open(`https://wa.me/56926388832?text=${text}`, "_blank");
  };

  const inputStyle = {
    backgroundColor: "#161616",
    border: "1px solid #222222",
    borderRadius: "6px",
    color: "#ffffff",
    padding: "10px 14px",
    width: "100%",
    outline: "none",
    fontFamily: "'Inter', sans-serif",
  };

  return (
    <div style={{ backgroundColor: "#0a0a0a", minHeight: "100vh" }}>
      {/* Hero */}
      <section
        className="py-16 px-4 sm:px-6"
        style={{ backgroundColor: "#111111", borderBottom: "1px solid #222222" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <span
            className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded inline-block mb-6"
            style={{ backgroundColor: "rgba(232,66,10,0.15)", color: "#e8420a" }}
          >
            Para distribuidores
          </span>
          <h1
            className="text-white mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 7vw, 4rem)", letterSpacing: "0.05em" }}
          >
            CANAL MAYORISTA
          </h1>
          <p className="text-lg leading-relaxed" style={{ color: "#9ca3af" }}>
            Si eres distribuidor o empresa con alto volumen de compra, contactanos para acceder a precios especiales
            y condiciones preferenciales.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="procarros-card p-6 flex flex-col gap-4">
                <div
                  className="flex items-center justify-center rounded-lg self-start"
                  style={{ backgroundColor: "rgba(232,66,10,0.12)", width: 44, height: 44 }}
                >
                  <Icon size={22} style={{ color: "#e8420a" }} />
                </div>
                <h3 className="text-white font-bold uppercase text-sm">{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#9ca3af" }}>{text}</p>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="max-w-xl mx-auto">
            <div
              className="rounded-xl p-8"
              style={{ backgroundColor: "#111111", border: "1px solid #222222" }}
            >
              <h2
                className="text-white mb-6"
                style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", letterSpacing: "0.05em" }}
              >
                SOLICITAR INFORMACION
              </h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "#9ca3af" }}>
                    Nombre
                  </label>
                  <input
                    name="nombre"
                    value={form.nombre}
                    onChange={handleChange}
                    placeholder="Tu nombre completo"
                    style={inputStyle}
                    required
                    data-testid="input-nombre-mayorista"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "#9ca3af" }}>
                    Empresa
                  </label>
                  <input
                    name="empresa"
                    value={form.empresa}
                    onChange={handleChange}
                    placeholder="Nombre de tu empresa"
                    style={inputStyle}
                    required
                    data-testid="input-empresa"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "#9ca3af" }}>
                    Telefono
                  </label>
                  <input
                    name="telefono"
                    value={form.telefono}
                    onChange={handleChange}
                    placeholder="+56 9 XXXX XXXX"
                    style={inputStyle}
                    required
                    data-testid="input-telefono-mayorista"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "#9ca3af" }}>
                    Mensaje
                  </label>
                  <textarea
                    name="mensaje"
                    value={form.mensaje}
                    onChange={handleChange}
                    placeholder="Cuantanos sobre tu negocio y volumenes de compra"
                    rows={4}
                    style={{ ...inputStyle, resize: "vertical" }}
                    data-testid="textarea-mensaje-mayorista"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-accent py-3 font-bold text-base mt-2"
                  data-testid="btn-submit-mayorista"
                >
                  Enviar por WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
