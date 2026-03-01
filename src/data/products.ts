export interface Product {
  id: string;
  name: string;
  images: string[];
  price: number;
  oldPrice?: number;
  shortDescription: string;
  rating: number;
  stockStatus: "متوفر" | "نفد" | "محدود";
  category: string;
  variants?: {
    colors?: string[];
    sizes?: string[];
  };
  badge?: string;
}

export const categories = [
  { id: "clothing-men", name: "ملابس رجالي", icon: "👔" },
  { id: "clothing-women", name: "ملابس حريمي", icon: "👗" },
  { id: "electronics", name: "إلكترونيات", icon: "📱" },
  { id: "accessories", name: "إكسسوارات", icon: "⌚" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "قميص كتان كلاسيك",
    images: ["https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600"],
    price: 450,
    oldPrice: 599,
    shortDescription: "قميص كتان طبيعي بتصميم كلاسيكي أنيق مناسب لكل المناسبات",
    rating: 4.5,
    stockStatus: "متوفر",
    category: "clothing-men",
    variants: { colors: ["أبيض", "أزرق", "بيج"], sizes: ["S", "M", "L", "XL"] },
    badge: "خصم 25%",
  },
  {
    id: "2",
    name: "بنطلون جينز سليم",
    images: ["https://images.unsplash.com/photo-1542272604-787c3835535d?w=600"],
    price: 380,
    oldPrice: 500,
    shortDescription: "بنطلون جينز قطن عالي الجودة بقصة سليم عصرية",
    rating: 4.3,
    stockStatus: "متوفر",
    category: "clothing-men",
    variants: { colors: ["أزرق غامق", "أسود"], sizes: ["30", "32", "34", "36"] },
  },
  {
    id: "3",
    name: "فستان صيفي أنيق",
    images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"],
    price: 620,
    oldPrice: 850,
    shortDescription: "فستان صيفي خفيف بألوان زاهية مناسب للخروجات",
    rating: 4.8,
    stockStatus: "متوفر",
    category: "clothing-women",
    variants: { colors: ["وردي", "أزرق فاتح", "أبيض"], sizes: ["S", "M", "L"] },
    badge: "الأكثر مبيعاً",
  },
  {
    id: "4",
    name: "بلوزة شيفون فاخرة",
    images: ["https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600"],
    price: 340,
    shortDescription: "بلوزة شيفون ناعمة بتصميم عصري راقي",
    rating: 4.2,
    stockStatus: "متوفر",
    category: "clothing-women",
    variants: { colors: ["أسود", "كريمي", "بنفسجي"], sizes: ["S", "M", "L", "XL"] },
  },
  {
    id: "5",
    name: "سماعات بلوتوث لاسلكية",
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"],
    price: 750,
    oldPrice: 1200,
    shortDescription: "سماعات بلوتوث 5.0 مع عزل ضوضاء وبطارية 30 ساعة",
    rating: 4.7,
    stockStatus: "متوفر",
    category: "electronics",
    variants: { colors: ["أسود", "أبيض"] },
    badge: "عرض خاص",
  },
  {
    id: "6",
    name: "ساعة ذكية متعددة الوظائف",
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"],
    price: 1200,
    oldPrice: 1800,
    shortDescription: "ساعة ذكية مقاومة للماء مع متتبع لياقة وإشعارات ذكية",
    rating: 4.6,
    stockStatus: "محدود",
    category: "electronics",
    badge: "خصم 33%",
  },
  {
    id: "7",
    name: "حقيبة يد جلد طبيعي",
    images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600"],
    price: 890,
    oldPrice: 1100,
    shortDescription: "حقيبة يد من الجلد الطبيعي بتصميم إيطالي فاخر",
    rating: 4.9,
    stockStatus: "متوفر",
    category: "accessories",
    variants: { colors: ["بني", "أسود", "كحلي"] },
    badge: "جديد",
  },
  {
    id: "8",
    name: "نظارة شمسية بولارايزد",
    images: ["https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600"],
    price: 320,
    oldPrice: 450,
    shortDescription: "نظارة شمسية بعدسات بولارايزد حماية UV400",
    rating: 4.4,
    stockStatus: "متوفر",
    category: "accessories",
    variants: { colors: ["أسود", "ذهبي", "فضي"] },
  },
  {
    id: "9",
    name: "تيشيرت قطن بريميوم",
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"],
    price: 220,
    oldPrice: 300,
    shortDescription: "تيشيرت قطن مصري 100% بجودة عالية وملمس ناعم",
    rating: 4.1,
    stockStatus: "متوفر",
    category: "clothing-men",
    variants: { colors: ["أبيض", "أسود", "رمادي", "كحلي"], sizes: ["M", "L", "XL", "XXL"] },
  },
  {
    id: "10",
    name: "شاحن لاسلكي سريع",
    images: ["https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600"],
    price: 280,
    oldPrice: 400,
    shortDescription: "شاحن لاسلكي 15 واط شحن سريع متوافق مع جميع الأجهزة",
    rating: 4.3,
    stockStatus: "متوفر",
    category: "electronics",
  },
  {
    id: "11",
    name: "عباية كاجوال مودرن",
    images: ["https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=600"],
    price: 780,
    oldPrice: 950,
    shortDescription: "عباية بتصميم عصري كاجوال مناسبة للحياة اليومية",
    rating: 4.6,
    stockStatus: "متوفر",
    category: "clothing-women",
    variants: { colors: ["أسود", "كحلي", "زيتي"], sizes: ["M", "L", "XL"] },
  },
  {
    id: "12",
    name: "محفظة جلد رجالي",
    images: ["https://images.unsplash.com/photo-1627123424574-724758594e93?w=600"],
    price: 250,
    oldPrice: 350,
    shortDescription: "محفظة جلد طبيعي رفيعة بتصميم عملي وأنيق",
    rating: 4.5,
    stockStatus: "متوفر",
    category: "accessories",
    variants: { colors: ["بني", "أسود"] },
  },
];
