import { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Contacto() {
  const [form, setForm] = useState({ nombre: "", telefono: "", mensaje: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hola%2C%20quiero%20contactarlos.%0ANombre%3A%20${encodeURIComponent(form.nombre)}%0ATel%C3%A9fono%3A%20${encodeURIComponent(form.telefono)}%0AMensaje%3A%20${encodeURIComponent(form.mensaje)}`;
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

  const CONTACT_INFO = [
    {
      icon: Phone,
      label: "Telefono",
      lines: ["+569 26388832", "+569 63682810"],
    },
    {
      icon: Mail,
      label: "Correo electronico",
      lines: ["ventas@procarros.cl", "ventasinacar@gmail.com"],
    },
    {
      icon: MapPin,
      label: "Direccion",
      lines: ["Baquedano 561", "San Bernardo, Santiago, Chile"],
    },
    {
      icon: Clock,
      label: "Horario de atencion",
      lines: ["Lunes a Viernes: 9:00 - 18:00", "Sabado: 9:00 - 13:00"],
    },
  ];

  return (
    <div style={{ backgroundColor: "#0a0a0a", minHeight: "100vh" }}>
      {/* Hero */}
      <section
        className="py-16 px-4 sm:px-6"
        style={{ backgroundColor: "#111111", borderBottom: "1px solid #222222" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h1
            className="text-white mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 7vw, 4rem)", letterSpacing: "0.05em" }}
          >
            CONTACTO
          </h1>
          <p className="text-lg" style={{ color: "#9ca3af" }}>
            Estamos disponibles para atenderte. Escribenos y te respondemos a la brevedad.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Contact info */}
            <div className="flex flex-col gap-6">
              <h2
                className="text-white"
                style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", letterSpacing: "0.05em" }}
              >
                DATOS DE CONTACTO
              </h2>

              {CONTACT_INFO.map(({ icon: Icon, label, lines }) => (
                <div key={label} className="flex items-start gap-4">
                  <div
                    className="flex items-center justify-center rounded-lg flex-shrink-0"
                    style={{ backgroundColor: "rgba(232,66,10,0.12)", width: 40, height: 40 }}
                  >
                    <Icon size={18} style={{ color: "#e8420a" }} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#9ca3af" }}>
                      {label}
                    </p>
                    {lines.map(line => (
                      <p key={line} className="text-white text-sm">{line}</p>
                    ))}
                  </div>
                </div>
              ))}

              <a
                href="https://wa.me/56926388832"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent py-3 px-6 font-bold text-base text-center mt-4 inline-flex items-center justify-center gap-3"
                data-testid="btn-wa-contacto"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.557 4.123 1.528 5.855L0 24l6.335-1.508A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.651-.502-5.176-1.379l-.37-.221-3.762.896.952-3.668-.242-.384A9.944 9.944 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
                Chatear por WhatsApp
              </a>
            </div>

            {/* Form */}
            <div
              className="rounded-xl p-8"
              style={{ backgroundColor: "#111111", border: "1px solid #222222" }}
            >
              <h2
                className="text-white mb-6"
                style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", letterSpacing: "0.05em" }}
              >
                ENVIANOS UN MENSAJE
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
                    placeholder="Tu nombre"
                    style={inputStyle}
                    required
                    data-testid="input-nombre-contacto"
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
                    data-testid="input-telefono-contacto"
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
                    placeholder="En que podemos ayudarte?"
                    rows={5}
                    style={{ ...inputStyle, resize: "vertical" }}
                    required
                    data-testid="textarea-mensaje-contacto"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-accent py-3 font-bold text-base mt-2"
                  data-testid="btn-submit-contacto"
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
