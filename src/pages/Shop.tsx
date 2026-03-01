import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/data/products";

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCat = searchParams.get("cat") || "";
  const search = searchParams.get("q") || "";

  const handleSearchChange = (val: string) => {
    const params = new URLSearchParams(searchParams);
    if (val) params.set("q", val);
    else params.delete("q");
    setSearchParams(params, { replace: true });
  };

  const handleCatChange = (val: string) => {
    const params = new URLSearchParams(searchParams);
    if (val) params.set("cat", val);
    else params.delete("cat");
    setSearchParams(params, { replace: true });
  };

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchCat = !selectedCat || p.category === selectedCat;
      const matchSearch = !search || p.name.includes(search) || p.shortDescription.includes(search);
      return matchCat && matchSearch;
    });
  }, [selectedCat, search]);

  return (
    <main className="container py-6">
      <h1 className="text-2xl font-bold mb-6">المتجر</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="ابحث عن منتج..."
        value={search}
        onChange={e => handleSearchChange(e.target.value)}
        className="w-full bg-muted rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/30 mb-4"
      />

      {/* Category filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
        <button
          onClick={() => handleCatChange("")}
          className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${!selectedCat ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
        >
          الكل
        </button>
        {categories.map(c => (
          <button
            key={c.id}
            onClick={() => handleCatChange(c.id)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCat === c.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
          >
            {c.icon} {c.name}
          </button>
        ))}
      </div>

      {/* Products grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <p className="text-lg">لا توجد منتجات مطابقة</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </main>
  );
}
