import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import HeroBanner from "@/components/HeroBanner";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/data/products";

const Index = () => {
  const featured = products.filter(p => p.badge);
  const bestSellers = products.filter(p => p.rating >= 4.5);
  const newArrivals = products.slice(-4);

  return (
    <main>
      {/* Hero */}
      <section className="container">
        <HeroBanner />
      </section>

      {/* Categories */}
      <section className="container mt-12">
        <h2 className="text-2xl font-bold mb-6">تصفح الأقسام</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={`/shop?cat=${cat.id}`}
                className="flex flex-col items-center gap-2 bg-card border border-border rounded-xl p-6 hover:border-primary hover:shadow-md transition-all"
              >
                <span className="text-4xl">{cat.icon}</span>
                <span className="font-semibold text-sm">{cat.name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="container mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">عروض مميزة</h2>
          <Link to="/shop" className="text-sm text-primary font-medium hover:underline">عرض الكل ←</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="container mt-12">
        <h2 className="text-2xl font-bold mb-6">الأكثر مبيعاً</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {bestSellers.slice(0, 4).map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container mt-12">
        <h2 className="text-2xl font-bold mb-6">وصل حديثاً</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {newArrivals.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mt-12">
        <h2 className="text-2xl font-bold mb-6">آراء العملاء</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: "أحمد محمد", text: "تجربة ممتازة! المنتجات وصلت بحالة ممتازة والتوصيل كان سريع جداً." },
            { name: "سارة علي", text: "أسعار تنافسية وجودة عالية. أنصح الجميع بالتسوق من أناقة." },
            { name: "محمد حسن", text: "خدمة عملاء رائعة واستبدال سريع. شكراً أناقة!" },
          ].map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-xl p-5"
            >
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, j) => <span key={j} className="text-gold text-sm">★</span>)}
              </div>
              <p className="text-sm text-muted-foreground mb-3">"{t.text}"</p>
              <p className="font-semibold text-sm">— {t.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="container mt-12">
        <div className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl font-bold mb-2">اشترك في نشرتنا البريدية</h2>
          <p className="text-primary-foreground/70 text-sm mb-6">احصل على أحدث العروض والخصومات مباشرة في بريدك</p>
          <form onSubmit={e => e.preventDefault()} className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="بريدك الإلكتروني"
              className="flex-1 bg-primary-foreground/20 backdrop-blur text-primary-foreground placeholder:text-primary-foreground/50 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary-foreground/30 border border-primary-foreground/20"
            />
            <button className="bg-accent text-accent-foreground px-6 py-3 rounded-lg font-semibold text-sm hover:bg-accent/90 transition-colors shrink-0">
              اشترك
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Index;
