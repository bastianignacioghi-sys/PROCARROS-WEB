import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";
import { categories } from "@/data/products";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#111111", borderTop: "1px solid #222222" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
            <span
              className="text-3xl font-bebas tracking-wide"
              style={{ fontFamily: "'Bebas Neue', sans-serif", color: "#e8420a" }}
            >
              PROCARROS
            </span>
            <p className="text-sm leading-relaxed" style={{ color: "#9ca3af" }}>
              Mas de 20 anos fabricando carros de carga, ruedas industriales y equipamiento para el comercio y la industria chilena.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-white uppercase text-sm tracking-wider">Productos</h4>
            {categories.slice(0, 5).map(cat => (
              <Link key={cat.id} href={`/categoria/${cat.slug}`}>
                <span
                  className="text-sm cursor-pointer hover:text-white transition-colors block"
                  style={{ color: "#9ca3af" }}
                >
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-white uppercase text-sm tracking-wider">Empresa</h4>
            {[
              { label: "Inicio", href: "/" },
              { label: "Productos", href: "/productos" },
              { label: "Quienes Somos", href: "/nosotros" },
              { label: "Canal Mayorista", href: "/mayoristas" },
              { label: "Contacto", href: "/contacto" },
            ].map(link => (
              <Link key={link.href} href={link.href}>
                <span
                  className="text-sm cursor-pointer hover:text-white transition-colors block"
                  style={{ color: "#9ca3af" }}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-white uppercase text-sm tracking-wider">Contacto</h4>
            <div className="flex items-center gap-2" style={{ color: "#9ca3af" }}>
              <Phone size={14} style={{ color: "#e8420a", flexShrink: 0 }} />
              <span className="text-sm">+569 26388832</span>
            </div>
            <div className="flex items-center gap-2" style={{ color: "#9ca3af" }}>
              <Phone size={14} style={{ color: "#e8420a", flexShrink: 0 }} />
              <span className="text-sm">+569 63682810</span>
            </div>
            <div className="flex items-center gap-2" style={{ color: "#9ca3af" }}>
              <Mail size={14} style={{ color: "#e8420a", flexShrink: 0 }} />
              <span className="text-sm">ventas@procarros.cl</span>
            </div>
            <div className="flex items-center gap-2" style={{ color: "#9ca3af" }}>
              <MapPin size={14} style={{ color: "#e8420a", flexShrink: 0 }} />
              <span className="text-sm">Baquedano 561, San Bernardo</span>
            </div>
          </div>
        </div>

        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid #222222" }}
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
