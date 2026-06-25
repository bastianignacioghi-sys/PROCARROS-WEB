import { Link, useLocation } from "wouter";
import { Truck, Circle, Package, ArrowUp, Droplets, Bike, Flame } from "lucide-react";
import { type Category } from "@/data/products";

const ICON_MAP: Record<string, React.ElementType> = {
  Truck, Circle, Package, ArrowUp, Droplets, Bike, Flame, Grill: Flame,
};

const COVER_IMAGE: Record<string, string> = {
  carros:          "https://procarros.cl/wp-content/uploads/2021/12/5-6-300x300.jpg",
  ruedas:          "https://procarros.cl/wp-content/uploads/2021/12/8giratoria-300x300.jpg",
  "maquinaria-carga": "https://procarros.cl/wp-content/uploads/2021/12/portaplaca4ruedas-300x300.jpg",
  escaleras:       "https://procarros.cl/wp-content/uploads/2021/12/escalera-6-peldanos-300x300.jpg",
  portabidones:    "https://procarros.cl/wp-content/uploads/2021/12/1yeg-300x300.jpg",
  bicicletero:     "https://procarros.cl/wp-content/uploads/2021/12/1-2-3-4-5-300x300.png",
  estufas:         "https://procarros.cl/wp-content/uploads/2022/07/estufa-baja-300x300.jpg",
  parrillas:       "https://procarros.cl/wp-content/uploads/2022/07/parrilla-300x300.jpg",
};

interface CategoryCardProps {
  category: Category;
  productCount?: number;
  showSubcategories?: boolean;
}

export default function CategoryCard({ category, productCount, showSubcategories }: CategoryCardProps) {
  const Icon = ICON_MAP[category.icon] ?? Package;
  const coverImg = COVER_IMAGE[category.slug] ?? "";
  const [, navigate] = useLocation();

  return (
      <div
        className="group cursor-pointer relative overflow-hidden"
        data-testid={`card-category-${category.id}`}
        onClick={() => navigate(`/categoria/${category.slug}`)}
        style={{
          borderRadius: 16,
          minHeight: 280,
          border: "2px solid transparent",
          transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.borderColor = "var(--accent)";
          el.style.boxShadow = "0 12px 30px rgba(232,66,10,0.25)";
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.borderColor = "transparent";
          el.style.boxShadow = "none";
        }}
      >
        {/* Background image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: coverImg ? `url(${coverImg})` : undefined,
            backgroundColor: coverImg ? undefined : "#1a1a1a",
            backgroundSize: "cover",
            backgroundPosition: "center",
            transition: "transform 0.4s ease",
          }}
          ref={el => {
            if (!el) return;
            const card = el.parentElement as HTMLDivElement;
            const enter = () => { el.style.transform = "scale(1.08)"; };
            const leave = () => { el.style.transform = "scale(1)"; };
            card.addEventListener("mouseenter", enter);
            card.addEventListener("mouseleave", leave);
          }}
        />

        {/* Dark gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)",
          }}
        />

        {/* Content — pinned to bottom */}
        <div className="absolute inset-0 flex flex-col justify-end p-5 gap-2">
          {/* Icon circle */}
          <div
            className="flex items-center justify-center rounded-full mb-1"
            style={{
              backgroundColor: "var(--accent)",
              width: 48,
              height: 48,
              flexShrink: 0,
            }}
          >
            <Icon size={22} color="#ffffff" />
          </div>

          {/* Title */}
          <h3
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              letterSpacing: "0.06em",
              fontSize: "1.2rem",
              color: "#ffffff",
              lineHeight: 1.2,
            }}
          >
            {category.name.toUpperCase()}
          </h3>

          {/* Description */}
          <p
            className="text-xs leading-relaxed"
            style={{ color: "rgba(255,255,255,0.88)" }}
          >
            {category.description}
          </p>

          {/* Product count */}
          {productCount !== undefined && (
            <span
              className="text-xs font-semibold"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              {productCount} producto{productCount !== 1 ? "s" : ""}
            </span>
          )}

          {/* Subcategory pills */}
          {showSubcategories && category.subcategories.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-1">
              {category.subcategories.map(sub => (
                <Link
                  key={sub.id}
                  href={`/categoria/${category.slug}/${sub.slug}`}
                  onClick={e => e.stopPropagation()}
                >
                  <span
                    className="text-xs font-semibold uppercase px-2 py-0.5 rounded cursor-pointer hover:opacity-80 transition-opacity"
                    style={{
                      backgroundColor: "rgba(232,66,10,0.75)",
                      color: "#ffffff",
                    }}
                  >
                    {sub.name}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
  );
}
