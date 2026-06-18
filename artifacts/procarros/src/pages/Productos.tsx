import { categories, products } from "@/data/products";
import Breadcrumb from "@/components/Breadcrumb";
import CategoryCard from "@/components/CategoryCard";

export default function Productos() {
  const productCount = (catId: string) => products.filter(p => p.categoryId === catId).length;

  return (
    <div style={{ backgroundColor: "#ffffff", minHeight: "100vh" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <Breadcrumb
          items={[
            { label: "Inicio", href: "/" },
            { label: "Productos" },
          ]}
        />

        <div className="mb-10">
          <h1
            className="mb-3"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(2rem, 6vw, 4rem)",
              letterSpacing: "0.05em",
              color: "#111111",
            }}
          >
            CATALOGO DE PRODUCTOS
          </h1>
          <p style={{ color: "#6b7280" }}>Selecciona una categoria para explorar el catalogo completo</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map(cat => (
            <CategoryCard
              key={cat.id}
              category={cat}
              productCount={productCount(cat.id)}
              showSubcategories
            />
          ))}
        </div>
      </div>
    </div>
  );
}
