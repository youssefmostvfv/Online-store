import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";

export default function Checkout() {
  const { items, subtotal, shipping, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", address: "", notes: "" });

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) return;

    const productLines = items
      .map(i => `- ${i.product.name} × ${i.quantity} = ${i.product.price * i.quantity} ج.م`)
      .join("\n");

    const message = `طلب جديد 🛒
الاسم: ${form.name}
الهاتف: ${form.phone}
العنوان: ${form.address}
${form.notes ? `ملاحظات: ${form.notes}` : ""}

المنتجات:
${productLines}

الشحن: ${shipping === 0 ? "مجاني" : `${shipping} ج.م`}
الإجمالي النهائي: ${total} ج.م`;

    const waUrl = `https://wa.me/201062049652?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank");
    clearCart();
    navigate("/success");
  };

  return (
    <main className="container py-6 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">إتمام الطلب</h1>

      {/* Order summary */}
      <div className="bg-card border border-border rounded-xl p-4 mb-6">
        <h2 className="font-semibold mb-3 text-sm">ملخص الطلب</h2>
        {items.map(i => (
          <div key={i.product.id} className="flex justify-between text-sm py-1.5 border-b border-border last:border-0">
            <span>{i.product.name} × {i.quantity}</span>
            <span className="font-medium">{i.product.price * i.quantity} ج.م</span>
          </div>
        ))}
        <div className="flex justify-between text-sm pt-2">
          <span className="text-muted-foreground">الشحن</span>
          <span>{shipping === 0 ? "مجاني" : `${shipping} ج.م`}</span>
        </div>
        <div className="flex justify-between font-bold pt-2 border-t border-border mt-2">
          <span>الإجمالي</span>
          <span className="text-primary">{total} ج.م</span>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold mb-1.5">الاسم الكامل *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            className="w-full bg-muted rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/30"
            placeholder="محمد أحمد"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5">رقم الهاتف *</label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={e => setForm({ ...form, phone: e.target.value })}
            className="w-full bg-muted rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/30"
            placeholder="01012345678"
            dir="ltr"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5">العنوان بالتفصيل *</label>
          <textarea
            required
            value={form.address}
            onChange={e => setForm({ ...form, address: e.target.value })}
            className="w-full bg-muted rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/30 min-h-[80px]"
            placeholder="المحافظة، المدينة، الشارع، رقم العمارة..."
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5">ملاحظات (اختياري)</label>
          <input
            type="text"
            value={form.notes}
            onChange={e => setForm({ ...form, notes: e.target.value })}
            className="w-full bg-muted rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/30"
            placeholder="أي ملاحظات إضافية..."
          />
        </div>
        <button
          type="submit"
          className="w-full bg-[hsl(142,70%,45%)] text-primary-foreground py-4 rounded-lg font-bold text-base hover:opacity-90 transition-opacity"
        >
          💬 إرسال الطلب عبر واتساب
        </button>
      </form>
    </main>
  );
}
