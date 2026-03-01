import { Link } from "react-router-dom";
import { Trash2, Plus, Minus } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Cart() {
  const { items, removeItem, updateQuantity, clearCart, subtotal, shipping, total, itemCount } = useCart();

  if (items.length === 0) {
    return (
      <main className="container py-20 text-center">
        <p className="text-6xl mb-4">🛒</p>
        <h1 className="text-2xl font-bold mb-2">السلة فارغة</h1>
        <p className="text-muted-foreground mb-6">لم تضف أي منتجات بعد</p>
        <Link to="/shop" className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold text-sm">
          تصفح المتجر
        </Link>
      </main>
    );
  }

  return (
    <main className="container py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">سلة التسوق ({itemCount})</h1>
        <button onClick={clearCart} className="text-sm text-destructive hover:underline">مسح السلة</button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Items */}
        <div className="md:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item.id} className="bg-card border border-border rounded-xl p-4 flex gap-4">
              <Link to={`/product/${item.product.id}`} className="shrink-0">
                <img src={item.product.images[0]} alt={item.product.name} className="w-20 h-20 rounded-lg object-cover" />
              </Link>
              <div className="flex-1 min-w-0">
                <Link to={`/product/${item.product.id}`}>
                  <h3 className="font-semibold text-sm truncate hover:text-primary">{item.product.name}</h3>
                </Link>
                {(item.selectedColor || item.selectedSize) && (
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {item.selectedColor && `اللون: ${item.selectedColor}`}
                    {item.selectedColor && item.selectedSize && " • "}
                    {item.selectedSize && `المقاس: ${item.selectedSize}`}
                  </p>
                )}
                <p className="text-primary font-bold mt-1">{item.product.price} ج.م</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center border border-border rounded-lg overflow-hidden">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1.5 hover:bg-muted">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-3 text-sm font-medium">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1.5 hover:bg-muted">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-destructive p-1.5 hover:bg-destructive/10 rounded-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-card border border-border rounded-xl p-6 h-fit sticky top-20">
          <h2 className="font-bold mb-4">ملخص الطلب</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">المجموع الفرعي</span>
              <span>{subtotal} ج.م</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">الشحن</span>
              <span>{shipping === 0 ? "مجاني" : `${shipping} ج.م`}</span>
            </div>
            <div className="border-t border-border pt-3 flex justify-between font-bold text-base">
              <span>الإجمالي</span>
              <span className="text-primary">{total} ج.م</span>
            </div>
          </div>
          <Link
            to="/checkout"
            className="block w-full bg-primary text-primary-foreground text-center py-3 rounded-lg font-semibold text-sm mt-6 hover:bg-primary/90 transition-colors"
          >
            إتمام الطلب
          </Link>
        </div>
      </div>
    </main>
  );
}
