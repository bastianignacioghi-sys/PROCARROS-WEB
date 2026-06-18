import { Link } from "wouter";
import { Truck, Circle, Package, ArrowUp, Droplets, Bike, Flame, ChevronRight } from "lucide-react";
import { type Category } from "@/data/products";

const ICON_MAP: Record<string, React.ElementType> = {
  Truck,
  Circle,
  Package,
  ArrowUp,
  Droplets,
  Bike,
  Flame,
  Grill: Flame,
};

interface CategoryCardProps {
  category: Category;
  productCount?: number;
  showSubcategories?: boolean;
}

export default function CategoryCard({ category, productCount, showSubcategories }: CategoryCardProps) {
  const Icon = ICON_MAP[category.icon] ?? Package;

  return (
    <Link href={`/categoria/${category.slug}`} data-testid={`card-category-${category.id}`}>
      <div className="procarros-card cursor-pointer h-full flex flex-col p-6 gap-4 group">
        <div className="flex items-start justify-between">
          <div
            className="flex items-center justify-center rounded-lg"
            style={{ backgroundColor: "rgba(232,66,10,0.12)", width: 52, height: 52 }}
          >
            <Icon size={26} style={{ color: "#e8420a" }} />
          </div>
          <ChevronRight
            size={20}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ color: "#e8420a" }}
          />
        </div>

        <div className="flex flex-col gap-2 flex-1">
          <h3
            className="text-white text-xl font-bebas tracking-wide"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}
          >
            {category.name}
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: "#9ca3af" }}>
            {category.description}
          </p>
          {productCount !== undefined && (
            <span className="text-xs font-semibold" style={{ color: "#9ca3af" }}>
              {productCount} producto{productCount !== 1 ? "s" : ""}
            </span>
          )}
        </div>

        {showSubcategories && category.subcategories.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {category.subcategories.map(sub => (
              <Link
                key={sub.id}
                href={`/categoria/${category.slug}/${sub.slug}`}
                onClick={e => e.stopPropagation()}
              >
                <span
                  className="text-xs font-semibold uppercase px-2 py-1 rounded hover:opacity-80 transition-opacity cursor-pointer"
                  style={{ backgroundColor: "rgba(232,66,10,0.15)", color: "#e8420a" }}
                >
                  {sub.name}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
