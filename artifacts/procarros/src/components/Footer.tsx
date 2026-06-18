import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";
import { categories } from "@/data/products";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#f7f7f7", borderTop: "1px solid #e5e5e5" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
            <span
              className="text-3xl font-bebas tracking-wide"
              style={{ fontFamily: "'Bebas Neue', sans-serif", color: "#e8420a" }}
            >
              PROCARROS
            </span>
            <p className="text-sm leading-relaxed" style={{ color: "#6b7280" }}>
              Mas de 20 anos fabricando carros de carga, ruedas industriales y equipamiento para el comercio y la industria chilena.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-semibold uppercase text-sm tracking-wider" style={{ color: "#111111" }}>Productos</h4>
            {categories.slice(0, 5).map(cat => (
              <Link key={cat.id} href={`/categoria/${cat.slug}`}>
                <span
                  className="text-sm cursor-pointer hover:text-[#e8420a] transition-colors block"
                  style={{ color: "#6b7280" }}
                >
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-semibold uppercase text-sm tracking-wider" style={{ color: "#111111" }}>Empresa</h4>
            {[
              { label: "Inicio", href: "/" },
              { label: "Productos", href: "/productos" },
              { label: "Quienes Somos", href: "/nosotros" },
              { label: "Canal Mayorista", href: "/mayoristas" },
              { label: "Contacto", href: "/contacto" },
            ].map(link => (
              <Link key={link.href} href={link.href}>
                <span
                  className="text-sm cursor-pointer hover:text-[#e8420a] transition-colors block"
                  style={{ color: "#6b7280" }}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-semibold uppercase text-sm tracking-wider" style={{ color: "#111111" }}>Contacto</h4>
            {[
              { Icon: Phone, text: "+569 26388832" },
              { Icon: Phone, text: "+569 63682810" },
              { Icon: Mail, text: "ventas@procarros.cl" },
              { Icon: MapPin, text: "Baquedano 561, San Bernardo" },
            ].map(({ Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon size={14} style={{ color: "#e8420a", flexShrink: 0 }} />
                <span className="text-sm" style={{ color: "#6b7280" }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid #e5e5e5" }}
        >
          <span className="text-xs" style={{ color: "#9ca3af" }}>
            © 2024 Procarros — Todos los derechos reservados
          </span>
          <a
            href="https://wa.me/56926388832?text=Hola%2C%20me%20interesa%20cotizar%20un%20producto"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent text-sm px-4 py-2"
          >
            Cotizar por WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
