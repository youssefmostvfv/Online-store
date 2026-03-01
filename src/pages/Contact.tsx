import { Phone, MapPin, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <main className="container py-6 max-w-3xl">
      <h1 className="text-2xl font-bold mb-6">تواصل معنا</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-card border border-border rounded-xl p-5 flex items-start gap-3">
            <Phone className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <h3 className="font-semibold text-sm">الهاتف</h3>
              <p className="text-muted-foreground text-sm" dir="ltr">01062049652</p>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-5 flex items-start gap-3">
            <MessageCircle className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <h3 className="font-semibold text-sm">واتساب</h3>
              <a href="https://wa.me/201062049652" target="_blank" rel="noopener" className="text-primary text-sm hover:underline">
                تواصل معنا مباشرة
              </a>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-5 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <h3 className="font-semibold text-sm">العنوان</h3>
              <p className="text-muted-foreground text-sm">القاهرة، مصر</p>
            </div>
          </div>
        </div>

        <form onSubmit={e => e.preventDefault()} className="bg-card border border-border rounded-xl p-5 space-y-4">
          <h2 className="font-bold mb-2">أرسل لنا رسالة</h2>
          <input
            type="text"
            placeholder="الاسم"
            className="w-full bg-muted rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30"
          />
          <input
            type="tel"
            placeholder="رقم الهاتف"
            dir="ltr"
            className="w-full bg-muted rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30"
          />
          <textarea
            placeholder="رسالتك..."
            className="w-full bg-muted rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 min-h-[100px]"
          />
          <button className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors">
            إرسال
          </button>
        </form>
      </div>
    </main>
  );
}
