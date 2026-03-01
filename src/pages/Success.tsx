import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Success() {
  return (
    <main className="container py-20 text-center max-w-lg">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}>
        <p className="text-7xl mb-6">✅</p>
      </motion.div>
      <h1 className="text-2xl font-bold mb-3">تم إرسال طلبك بنجاح!</h1>
      <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
        شكراً لك! تم إرسال طلبك عبر واتساب. سيتم التواصل معك خلال دقائق لتأكيد الطلب وترتيب التوصيل.
      </p>
      <div className="flex gap-3 justify-center">
        <Link to="/" className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold text-sm">
          الرئيسية
        </Link>
        <Link to="/shop" className="bg-muted text-foreground px-6 py-3 rounded-lg font-semibold text-sm">
          تابع التسوق
        </Link>
      </div>
    </main>
  );
}
