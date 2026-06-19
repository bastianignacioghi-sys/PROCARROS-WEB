import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, Truck, Circle, Package, ArrowUp, Droplets, Bike, Flame } from "lucide-react";
import { categories } from "@/data/products";
import logo from "@assets/LOGO.ROJO_1781882188680.webp";

const ICON_MAP: Record<string, React.ElementType> = {
  Truck, Circle, Package, ArrowUp, Droplets, Bike, Flame, Grill: Flame,
};

const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Productos", href: "/productos", hasMega: true },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Mayoristas", href: "/mayoristas" },
  { label: "Contacto", href: "/contacto" },
];

export default function Navbar() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <header
      className="sticky top-0 z-50"
      style={{ backgroundColor: "#ffffff", borderBottom: "1px solid #e5e5e5", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" data-testid="link-logo">
            <img
              src={logo}
              alt="Procarros"
              className="cursor-pointer"
              style={{ height: 38, width: "auto" }}
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" onMouseLeave={() => setMegaOpen(false)}>
            {NAV_LINKS.map(link => (
              <div key={link.href} className="relative">
                {link.hasMega ? (
                  <button
                    className="flex items-center gap-1 px-4 py-2 text-sm font-medium rounded transition-colors"
                    style={{ color: isActive(link.href) ? "#e8420a" : "#444444" }}
                    onMouseEnter={() => setMegaOpen(true)}
                    onClick={() => setMegaOpen(!megaOpen)}
                    data-testid="btn-mega-menu"
                  >
                    {link.label}
                    <ChevronDown size={14} />
                  </button>
                ) : (
                  <Link href={link.href}>
                    <span
                      className="px-4 py-2 text-sm font-medium rounded transition-colors cursor-pointer block"
                      style={{ color: isActive(link.href) ? "#e8420a" : "#444444" }}
                      data-testid={`link-nav-${link.label.toLowerCase()}`}
                    >
                      {link.label}
                    </span>
                  </Link>
                )}

                {link.hasMega && megaOpen && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-1 rounded-xl p-4 w-[600px] grid grid-cols-3 gap-2"
                    style={{
                      backgroundColor: "#ffffff",
                      border: "1px solid #e5e5e5",
                      boxShadow: "0 12px 32px rgba(0,0,0,0.10)",
                    }}
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                  >
                    {categories.map(cat => {
                      const Icon = ICON_MAP[cat.icon] ?? Package;
                      return (
                        <Link key={cat.id} href={`/categoria/${cat.slug}`} onClick={() => setMegaOpen(false)}>
                          <div className="flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors hover:bg-gray-50">
                            <Icon size={18} style={{ color: "#e8420a", flexShrink: 0 }} />
                            <span className="text-sm font-medium" style={{ color: "#111111" }}>{cat.name}</span>
                          </div>
                        </Link>
                      );
                    })}
                    <div className="col-span-3 pt-2" style={{ borderTop: "1px solid #e5e5e5" }}>
                      <Link href="/productos" onClick={() => setMegaOpen(false)}>
                        <span className="text-sm font-semibold" style={{ color: "#e8420a" }}>
                          Ver catalogo completo →
                        </span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a
              href="https://wa.me/56926388832?text=Hola%2C%20me%20interesa%20cotizar%20un%20producto"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent px-5 py-2 text-sm"
              data-testid="btn-cotizar-nav"
            >
              Cotizar
            </a>
          </div>

          <button
            className="lg:hidden p-2"
            style={{ color: "#111111" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            data-testid="btn-mobile-menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 top-16 z-40 flex flex-col p-6 gap-4"
          style={{ backgroundColor: "#ffffff" }}
        >
          {NAV_LINKS.map(link => (
            <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
              <span
                className="text-lg font-medium py-3 block"
                style={{
                  color: isActive(link.href) ? "#e8420a" : "#111111",
                  borderBottom: "1px solid #e5e5e5",
                }}
              >
                {link.label}
              </span>
            </Link>
          ))}
          <a
            href="https://wa.me/56926388832?text=Hola%2C%20me%20interesa%20cotizar%20un%20producto"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent px-6 py-3 text-center mt-4"
          >
            Cotizar por WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
