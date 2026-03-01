import { Link } from "react-router-dom";
import { categories, products } from "@/data/products";

export default function Categories() {
  return (
    <main className="container py-6">
      <h1 className="text-2xl font-bold mb-6">الأقسام</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map(cat => {
          const catProducts = products.filter(p => p.category === cat.id);
          return (
            <Link
              key={cat.id}
              to={`/shop?cat=${cat.id}`}
              className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all"
            >
              <div className="aspect-[2/1] relative overflow-hidden bg-muted">
                {catProducts[0] && (
                  <img src={catProducts[0].images[0]} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
                <div className="absolute bottom-4 right-4">
                  <span className="text-3xl ml-2">{cat.icon}</span>
                  <h2 className="text-xl font-bold text-primary-foreground">{cat.name}</h2>
                  <p className="text-primary-foreground/70 text-sm">{catProducts.length} منتج</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
