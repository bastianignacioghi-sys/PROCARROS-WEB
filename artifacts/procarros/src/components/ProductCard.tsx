import { useState } from "react";
import { useLocation } from "wouter";
import { Package } from "lucide-react";
import { type Product, categories } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [, navigate] = useLocation();
  const specEntries = Object.entries(product.specs).slice(0, 2);
  const category = categories.find(c => c.id === product.categoryId);
  const subcategory = category?.subcategories.find(s => s.id === product.subcategoryId);

  const waLink = `https://wa.me/${import.meta.env.VITE_WA_NUMBER}?text=Hola%2C%20me%20interesa%20cotizar%20el%20siguiente%20producto%3A%20${encodeURIComponent(product.name)}`;

  return (
    <div
      className="procarros-card cursor-pointer h-full flex flex-col overflow-hidden"
      onClick={() => navigate(`/producto/${product.id}`)}
      data-testid={`card-product-${product.id}`}
    >
      <div
        className="relative flex items-center justify-center p-4"
        style={{ backgroundColor: "#f7f7f7", height: "180px" }}
      >
        {subcategory && (
          <span
            className="absolute top-2 left-2 text-xs font-semibold uppercase px-2 py-1 rounded"
            style={{ backgroundColor: "rgba(232,66,10,0.10)", color: "#e8420a" }}
          >
            {subcategory.name}
          </span>
        )}
        {imgError ? (
          <div className="flex flex-col items-center justify-center gap-2" style={{ color: "#9ca3af" }}>
            <Package size={40} />
            <span className="text-xs">Sin imagen</span>
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.name}
            className="max-h-full max-w-full object-contain"
            onError={() => setImgError(true)}
          />
        )}
      </div>

      <div className="flex flex-col flex-1 p-4 gap-3">
        <h3
          className="font-bold uppercase leading-tight"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.875rem",
            color: "#111111",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {product.name}
        </h3>

        {specEntries.length > 0 && (
          <div className="flex flex-col gap-1">
            {specEntries.map(([key, value]) => (
              <div key={key} className="flex justify-between text-xs gap-2">
                <span style={{ color: "#9ca3af" }}>{key}</span>
                <span className="font-medium text-right" style={{ color: "#111111" }}>{value}</span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-auto flex gap-2">
          <span
            className="flex-1 text-center py-2 text-xs font-semibold rounded"
            style={{ backgroundColor: "#f0f0f0", color: "#e8420a" }}
          >
            Ver Detalles
          </span>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="px-3 py-2 text-xs font-semibold rounded text-white"
            style={{ backgroundColor: "#e8420a" }}
            data-testid={`btn-wa-${product.id}`}
          >
            WA
          </a>
        </div>
      </div>
    </div>
  );
}
