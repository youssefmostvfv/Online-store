import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-extrabold text-gradient mb-3">أناقة</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              وجهتك الأولى للتسوق الأنيق. نوفر لك أفضل المنتجات بأعلى جودة وأسعار تنافسية مع توصيل لجميع أنحاء مصر.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold mb-3">روابط سريعة</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/shop" className="hover:text-primary transition-colors">المتجر</Link></li>
              <li><Link to="/categories" className="hover:text-primary transition-colors">الأقسام</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">من نحن</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">تواصل معنا</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-bold mb-3">المساعدة</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>سياسة الشحن والتوصيل</li>
              <li>سياسة الاسترجاع</li>
              <li>الأسئلة الشائعة</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-3">تواصل معنا</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>📞 01062049652</li>
              <li>📧 info@anaqa.store</li>
              <li>📍 القاهرة، مصر</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} أناقة. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}
