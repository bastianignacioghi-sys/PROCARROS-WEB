import { useState } from "react";
import { useParams } from "wouter";
import { Package, MessageCircle } from "lucide-react";
import { products, categories } from "@/data/products";
import Breadcrumb from "@/components/Breadcrumb";
import SpecTable from "@/components/SpecTable";
import ProductCard from "@/components/ProductCard";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [imgError, setImgError] = useState(false);

  const product = products.find(p => p.id === id);
  const category = product ? categories.find(c => c.id === product.categoryId) : null;
  const subcategory = category?.subcategories.find(s => s.id === product?.subcategoryId);

  if (!product || !category) {
    return (
      <div style={{ backgroundColor: "#ffffff", minHeight: "100vh" }} className="flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", color: "#111111" }}>
            Producto no encontrado
          </h1>
        </div>
      </div>
    );
  }

  const waLink = `https://wa.me/${import.meta.env.VITE_WA_NUMBER}?text=Hola%2C%20me%20interesa%20cotizar%20el%20siguiente%20producto%3A%20${encodeURIComponent(product.name)}`;

  const related = products
    .filter(p =>
      p.id !== product.id &&
      (product.subcategoryId
        ? p.subcategoryId === product.subcategoryId
        : p.categoryId === product.categoryId)
    )
    .slice(0, 4);

  return (
    <div style={{ backgroundColor: "#ffffff", minHeight: "100vh" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <Breadcrumb
          items={[
            { label: "Inicio", href: "/" },
            { label: "Productos", href: "/productos" },
            { label: category.name, href: `/categoria/${category.slug}` },
            { label: product.name },
          ]}
        />

        <div className="grid lg:grid-cols-2 gap-10 mt-4">
          {/* Image */}
          <div
            className="rounded-xl overflow-hidden"
            style={{ backgroundColor: "#f7f7f7", border: "1px solid #e5e5e5", minHeight: 400 }}
          >
            {imgError ? (
              <div className="flex flex-col items-center justify-center gap-3 w-full h-full min-h-96" style={{ color: "#9ca3af" }}>
                <Package size={64} />
                <span>Sin imagen disponible</span>
              </div>
            ) : (
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                style={{ minHeight: 400 }}
                onError={() => setImgError(true)}
                data-testid="img-product-detail"
              />
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-6">
            {subcategory && (
              <span
                className="text-xs font-bold uppercase px-3 py-1 rounded self-start"
                style={{ backgroundColor: "rgba(232,66,10,0.09)", color: "#e8420a" }}
              >
                {subcategory.name}
              </span>
            )}

            <h1
              className="leading-tight"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2rem, 5vw, 3rem)",
                letterSpacing: "0.05em",
                color: "#111111",
              }}
              data-testid="text-product-name"
            >
              {product.name}
            </h1>

            <p className="leading-relaxed" style={{ color: "#6b7280" }}>
              {product.description}
            </p>

            {(Object.keys(product.specs).length > 0 || product.fichaTecnica) && (
              <div>
                <h3 className="font-semibold uppercase text-sm mb-3 tracking-wider" style={{ color: "#111111" }}>
                  Especificaciones Tecnicas
                </h3>
                {Object.keys(product.specs).length > 0 && <SpecTable specs={product.specs} />}
                {product.fichaTecnica && (
                  <div className="mt-4 rounded-xl overflow-hidden border" style={{ borderColor: "#e5e5e5" }}>
                    <img
                      src={product.fichaTecnica}
                      alt={`Ficha técnica ${product.name}`}
                      className="w-full object-contain"
                    />
                  </div>
                )}
              </div>
            )}

            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent px-8 py-4 text-base font-bold inline-flex items-center justify-center gap-3 mt-2"
              data-testid="btn-wa-product"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.557 4.123 1.528 5.855L0 24l6.335-1.508A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.651-.502-5.176-1.379l-.37-.221-3.762.896.952-3.668-.242-.384A9.944 9.944 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
              Solicitar Cotizacion por WhatsApp
            </a>

            <p className="text-xs" style={{ color: "#9ca3af" }}>
              Despacho a todo Chile · Consulta disponibilidad
            </p>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2
              className="mb-6"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", letterSpacing: "0.05em", color: "#111111" }}
            >
              PRODUCTOS RELACIONADOS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {related.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
