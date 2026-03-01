import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { ShoppingCart, Star, ChevronRight } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";
import { toast } from "sonner";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { addItem } = useCart();
  const [selectedColor, setSelectedColor] = useState<string | undefined>();
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="container py-20 text-center">
        <p className="text-xl text-muted-foreground">المنتج غير موجود</p>
        <Link to="/shop" className="text-primary mt-4 inline-block">العودة للمتجر</Link>
      </div>
    );
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;

  return (
    <main className="container py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-primary">الرئيسية</Link>
        <ChevronRight className="w-3 h-3 rotate-180" />
        <Link to="/shop" className="hover:text-primary">المتجر</Link>
        <ChevronRight className="w-3 h-3 rotate-180" />
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Image */}
        <div className="aspect-square rounded-xl overflow-hidden bg-muted">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Info */}
        <div>
          {product.badge && (
            <span className="inline-block bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full mb-3">
              {product.badge}
            </span>
          )}
          <h1 className="text-2xl md:text-3xl font-bold mb-2">{product.name}</h1>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-gold text-gold" />
              <span className="text-sm font-medium">{product.rating}</span>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full ${product.stockStatus === "متوفر" ? "bg-primary/10 text-primary" : product.stockStatus === "محدود" ? "bg-accent/10 text-accent" : "bg-destructive/10 text-destructive"}`}>
              {product.stockStatus}
            </span>
          </div>

          <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{product.shortDescription}</p>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-extrabold text-primary">{product.price} ج.م</span>
            {product.oldPrice && (
              <>
                <span className="text-lg text-muted-foreground line-through">{product.oldPrice} ج.م</span>
                <span className="bg-destructive/10 text-destructive text-xs font-bold px-2 py-1 rounded-full">-{discount}%</span>
              </>
            )}
          </div>

          {/* Variants */}
          {product.variants?.colors && (
            <div className="mb-4">
              <label className="text-sm font-semibold mb-2 block">اللون</label>
              <div className="flex gap-2 flex-wrap">
                {product.variants.colors.map(c => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${selectedColor === c ? "border-primary bg-primary/10 text-primary" : "border-border hover:border-primary/50"}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.variants?.sizes && (
            <div className="mb-6">
              <label className="text-sm font-semibold mb-2 block">المقاس</label>
              <div className="flex gap-2 flex-wrap">
                {product.variants.sizes.map(s => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`w-10 h-10 rounded-lg text-xs font-medium border flex items-center justify-center transition-colors ${selectedSize === s ? "border-primary bg-primary/10 text-primary" : "border-border hover:border-primary/50"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add */}
          <div className="flex items-center gap-4">
            <div className="flex items-center border border-border rounded-lg overflow-hidden">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 hover:bg-muted transition-colors">−</button>
              <span className="px-4 py-2 font-medium text-sm">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-3 py-2 hover:bg-muted transition-colors">+</button>
            </div>
            <button
              onClick={() => {
                if (product.variants?.colors && !selectedColor) {
                  toast.error("الرجاء اختيار اللون");
                  return;
                }
                if (product.variants?.sizes && !selectedSize) {
                  toast.error("الرجاء اختيار المقاس");
                  return;
                }
                addItem(product, qty, selectedColor, selectedSize);
              }}
              className="flex-1 bg-primary text-primary-foreground py-3 rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-4 h-4" />
              أضف إلى السلة
            </button>
          </div>

          {/* WhatsApp */}
          <a
            href={`https://wa.me/201062049652?text=${encodeURIComponent(`استفسار عن: ${product.name}`)}`}
            target="_blank"
            rel="noopener"
            className="mt-3 block text-center bg-[hsl(142,70%,45%)] text-primary-foreground py-3 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            💬 استفسر عبر واتساب
          </a>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold mb-6">منتجات مشابهة</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </main>
  );
}
