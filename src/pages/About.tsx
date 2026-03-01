export default function About() {
  return (
    <main className="container py-6 max-w-3xl">
      <h1 className="text-2xl font-bold mb-6">من نحن</h1>
      <div className="bg-card border border-border rounded-xl p-6 md:p-8 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-primary mb-3">متجر أناقة</h2>
          <p className="text-muted-foreground leading-relaxed text-sm">
            أناقة هو وجهتك الأولى للتسوق الأنيق في مصر. نقدم لك تشكيلة متنوعة من المنتجات عالية الجودة تشمل الملابس الرجالية والحريمي والإلكترونيات والإكسسوارات بأسعار تنافسية.
          </p>
        </div>
        <div>
          <h3 className="font-bold mb-2">رؤيتنا</h3>
          <p className="text-muted-foreground text-sm">أن نكون الخيار الأول للتسوق الذكي والأنيق لكل أسرة مصرية.</p>
        </div>
        <div>
          <h3 className="font-bold mb-2">لماذا تختار أناقة؟</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>✓ منتجات أصلية بجودة عالية</li>
            <li>✓ أسعار تنافسية وعروض مستمرة</li>
            <li>✓ توصيل سريع لجميع أنحاء مصر</li>
            <li>✓ طلب سهل عبر واتساب</li>
            <li>✓ سياسة استبدال واسترجاع مرنة</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
