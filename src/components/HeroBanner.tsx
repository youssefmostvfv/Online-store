import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroBanner from "@/assets/hero-banner.jpg";

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden rounded-2xl mx-4 md:mx-0 mt-4">
      <div className="relative h-[60vh] md:h-[70vh] min-h-[400px]">
        <img src={heroBanner} alt="تسوق بأناقة" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
        <div className="relative h-full flex flex-col justify-end p-6 md:p-12 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full mb-4">
              🔥 عروض حصرية
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-primary-foreground mb-3 leading-tight">
              تسوّق بأناقة واستمتع بأفضل العروض
            </h1>
            <p className="text-primary-foreground/80 text-sm md:text-base mb-6 max-w-lg">
              اكتشف تشكيلة واسعة من المنتجات المميزة بأسعار تنافسية مع توصيل سريع لباب بيتك
            </p>
            <div className="flex gap-3">
              <Link
                to="/shop"
                className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors"
              >
                تصفح المتجر
              </Link>
              <Link
                to="/categories"
                className="bg-primary-foreground/20 backdrop-blur text-primary-foreground px-6 py-3 rounded-lg font-semibold text-sm hover:bg-primary-foreground/30 transition-colors border border-primary-foreground/30"
              >
                الأقسام
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
