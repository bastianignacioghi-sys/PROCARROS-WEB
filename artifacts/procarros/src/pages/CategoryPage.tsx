import { useState, useEffect } from "react";
import { useParams } from "wouter";
import { MessageCircle } from "lucide-react";
import { categories, products } from "@/data/products";
import Breadcrumb from "@/components/Breadcrumb";
import ProductCard from "@/components/ProductCard";

export default function CategoryPage() {
  const params = useParams<{ slug: string; sub?: string }>();
  const { slug, sub } = params;

  const category = categories.find(c => c.slug === slug);
  const firstSub = category?.subcategories[0]?.id ?? null;
  const [activeSubId, setActiveSubId] = useState<string | null>(null);

  useEffect(() => {
    if (sub && category) {
      const found = category.subcategories.find(s => s.slug === sub);
      setActiveSubId(found ? found.id : null);
    } else if (category) {
      setActiveSubId(firstSub);
    } else {
      setActiveSubId(null);
    }
  }, [sub, category, firstSub]);

  if (!category) {
    return (
      <div style={{ backgroundColor: "#ffffff", minHeight: "100vh" }} className="flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bebas mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", color: "#111111" }}>
            Categoria no encontrada
          </h1>
        </div>
      </div>
    );
  }

  const filteredProducts = activeSubId
    ? products.filter(p => p.categoryId === category.id && p.subcategoryId === activeSubId)
    : products.filter(p => p.categoryId === category.id);

  const WA_LINK = `https://wa.me/${import.meta.env.VITE_WA_NUMBER}?text=Hola%2C%20me%20interesa%20cotizar%20un%20producto`;

  return (
    <div style={{ backgroundColor: "#ffffff", minHeight: "100vh" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <Breadcrumb
          items={[
            { label: "Inicio", href: "/" },
            { label: "Productos", href: "/productos" },
            { label: category.name },
          ]}
        />

        <div className="mb-8">
          <h1
            className="mb-2"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(2rem, 6vw, 3.5rem)",
              letterSpacing: "0.05em",
              color: "#111111",
            }}
          >
            {category.name}
          </h1>
          <p style={{ color: "#6b7280" }}>{category.description}</p>
        </div>

        {category.subcategories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            <button
              onClick={() => setActiveSubId(null)}
              className="px-4 py-2 text-sm font-semibold rounded transition-all"
              style={{
                backgroundColor: activeSubId === null ? "#e8420a" : "#f0f0f0",
                color: activeSubId === null ? "#ffffff" : "#444444",
                border: "1px solid",
                borderColor: activeSubId === null ? "#e8420a" : "#e5e5e5",
              }}
              data-testid="filter-todos"
            >
              Todos
            </button>
            {category.subcategories.map(sub => (
              <button
                key={sub.id}
                onClick={() => setActiveSubId(activeSubId === sub.id ? null : sub.id)}
                className="px-4 py-2 text-sm font-semibold rounded transition-all"
                style={{
                  backgroundColor: activeSubId === sub.id ? "#e8420a" : "#f0f0f0",
                  color: activeSubId === sub.id ? "#ffffff" : "#444444",
                  border: "1px solid",
                  borderColor: activeSubId === sub.id ? "#e8420a" : "#e5e5e5",
                }}
                data-testid={`filter-sub-${sub.id}`}
              >
                {sub.name}
              </button>
            ))}
          </div>
        )}

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div
            className="text-center py-20 rounded-xl"
            style={{ backgroundColor: "#f7f7f7", border: "1px solid #e5e5e5" }}
          >
            <p className="text-xl mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", color: "#111111" }}>
              Proximamente mas productos
            </p>
            <p className="mb-6" style={{ color: "#6b7280" }}>
              Cotiza directamente con nosotros para conocer disponibilidad.
            </p>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent px-6 py-3 inline-flex items-center gap-2"
            >
              <MessageCircle size={18} />
              Cotizar por WhatsApp
            </a>
          </div>
        )}

        <div
          className="mt-12 rounded-xl text-center py-12 px-6"
          style={{ backgroundColor: "#e8420a" }}
        >
          <h3
            className="text-white mb-3"
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", letterSpacing: "0.05em" }}
          >
            NO ENCUENTRAS LO QUE BUSCAS?
          </h3>
          <p className="text-white/90 mb-6">
            Si no esta en el catalogo, lo fabricamos o importamos para ti.
          </p>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white font-bold px-8 py-3 rounded-lg inline-flex items-center gap-2 transition-opacity hover:opacity-90"
            style={{ color: "#e8420a" }}
            data-testid="btn-wa-category-cta"
          >
            <MessageCircle size={18} />
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
