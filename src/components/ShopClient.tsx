"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  CATEGORIES,
  MATERIALS,
  PRODUCTS,
  type ProductCategory,
  type ProductMaterial,
} from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { formatPrice } from "@/lib/format";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";

type SortKey = "featured" | "bestsellers" | "price-asc" | "price-desc" | "newest";

const MAX_CATALOG_PRICE = Math.max(...PRODUCTS.map((p) => p.price));

export function ShopClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCategory = (searchParams.get("category") ?? "all") as ProductCategory | "all";
  const initialSearch = searchParams.get("search") ?? "";
  const initialSort = (searchParams.get("sort") ?? "featured") as SortKey;

  const [category, setCategory] = useState<ProductCategory | "all">(
    ["all", "rings", "necklaces", "earrings", "bracelets"].includes(initialCategory)
      ? initialCategory
      : "all"
  );
  const [selectedMaterials, setSelectedMaterials] = useState<ProductMaterial[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(MAX_CATALOG_PRICE);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [sortBy, setSortBy] = useState<SortKey>(initialSort);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync when URL query params change (e.g. clicking footer or search links)
  useEffect(() => {
    const urlCat = searchParams.get("category") as ProductCategory | null;
    if (urlCat && ["rings", "necklaces", "earrings", "bracelets"].includes(urlCat)) {
      setCategory(urlCat);
    } else if (!urlCat) {
      setCategory("all");
    }
    const urlSearch = searchParams.get("search");
    if (urlSearch !== null) setSearchQuery(urlSearch);
    const urlSort = searchParams.get("sort") as SortKey | null;
    if (urlSort) setSortBy(urlSort);
  }, [searchParams]);

  const toggleMaterial = (mat: ProductMaterial) => {
    setSelectedMaterials((prev) =>
      prev.includes(mat) ? prev.filter((m) => m !== mat) : [...prev, mat]
    );
  };

  const resetFilters = () => {
    setCategory("all");
    setSelectedMaterials([]);
    setMaxPrice(MAX_CATALOG_PRICE);
    setSearchQuery("");
    setSortBy("featured");
    router.replace("/shop", { scroll: false });
  };

  const updateCategory = (next: ProductCategory | "all") => {
    setCategory(next);
    const params = new URLSearchParams(searchParams.toString());
    if (next === "all") params.delete("category");
    else params.set("category", next);
    router.replace(`/shop${params.toString() ? `?${params.toString()}` : ""}`, {
      scroll: false,
    });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (selectedMaterials.length > 0 && !selectedMaterials.includes(p.material)) {
        return false;
      }
      if (p.price > maxPrice) return false;
      if (q) {
        const haystack =
          `${p.name} ${p.category} ${p.material} ${p.shortDescription}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "bestsellers":
          return Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller));
        case "newest":
          return Number(Boolean(b.isNew)) - Number(Boolean(a.isNew));
        default:
          return 0;
      }
    });
  }, [category, selectedMaterials, maxPrice, searchQuery, sortBy]);

  const activeFilterCount =
    (category !== "all" ? 1 : 0) +
    selectedMaterials.length +
    (maxPrice < MAX_CATALOG_PRICE ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const FilterControls = () => (
    <div className="space-y-9">
      {/* Category */}
      <div>
        <h3 className="eyebrow text-[10px] text-pale-gold-dim mb-4">Category</h3>
        <div className="flex flex-col gap-1">
          {CATEGORIES.map((cat) => {
            const active = category === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => updateCategory(cat.value)}
                className={`text-left py-1.5 text-sm transition-colors flex items-center justify-between ${
                  active
                    ? "text-gold font-normal"
                    : "text-pale-gold-muted hover:text-pale-gold font-light"
                }`}
              >
                <span>{cat.label}</span>
                {active && <span className="w-1.5 h-1.5 rounded-full bg-gold" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Material */}
      <div className="pt-7 border-t border-pale-gold/14">
        <h3 className="eyebrow text-[10px] text-pale-gold-dim mb-4">Material</h3>
        <div className="space-y-2.5">
          {MATERIALS.map((mat) => {
            const checked = selectedMaterials.includes(mat);
            return (
              <label
                key={mat}
                className="flex items-center gap-3 cursor-pointer text-sm font-light text-pale-gold-muted hover:text-pale-gold transition-colors"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleMaterial(mat)}
                  className="sr-only"
                />
                <span
                  className={`w-4 h-4 border flex items-center justify-center transition-colors ${
                    checked
                      ? "bg-gold border-gold text-espresso"
                      : "border-pale-gold/35"
                  }`}
                >
                  {checked && (
                    <span className="w-1.5 h-1.5 bg-espresso block" />
                  )}
                </span>
                <span>{mat}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Ceiling */}
      <div className="pt-7 border-t border-pale-gold/14">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="eyebrow text-[10px] text-pale-gold-dim">Max Price</h3>
          <span className="text-xs text-champagne tabular-nums">
            {formatPrice(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={1200}
          max={MAX_CATALOG_PRICE}
          step={250}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price filter"
          className="w-full accent-[#FFC34D] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-pale-gold-dim mt-1.5 tabular-nums">
          <span>EGP 1,200</span>
          <span>{formatPrice(MAX_CATALOG_PRICE)}</span>
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="eyebrow text-[10px] text-gold border-b border-gold/45 pb-0.5 hover:border-gold transition-colors"
        >
          Clear all filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-brown text-pale-gold pt-[6.5rem] sm:pt-[7.5rem] pb-24">
      <div className="site-container">
        {/* Header */}
        <header className="pb-10 border-b border-pale-gold/16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-gold/90 mb-3">Complete Archive</p>
            <h1 className="font-display text-5xl sm:text-6xl font-light text-champagne leading-none">
              {category === "all"
                ? "All Pieces"
                : CATEGORIES.find((c) => c.value === category)?.label}
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64 border-b border-pale-gold/30 pb-2 focus-within:border-gold transition-colors">
              <Search className="w-4 h-4 text-pale-gold-dim stroke-[1.35] absolute left-0 top-0.5" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search collection..."
                aria-label="Search products"
                className="w-full bg-transparent pl-7 text-sm text-champagne placeholder:text-pale-gold/45 focus:outline-none"
              />
            </div>

            {/* Sort */}
            <div className="flex items-center gap-3 border-b border-pale-gold/30 pb-2">
              <label htmlFor="shop-sort" className="eyebrow text-[9.5px] text-pale-gold-dim shrink-0">
                Sort
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="bg-transparent text-sm text-champagne focus:outline-none cursor-pointer pr-2"
              >
                <option value="featured" className="bg-espresso text-pale-gold">
                  Featured
                </option>
                <option value="bestsellers" className="bg-espresso text-pale-gold">
                  Bestsellers
                </option>
                <option value="newest" className="bg-espresso text-pale-gold">
                  Newest Arrivals
                </option>
                <option value="price-asc" className="bg-espresso text-pale-gold">
                  Price: Low to High
                </option>
                <option value="price-desc" className="bg-espresso text-pale-gold">
                  Price: High to Low
                </option>
              </select>
            </div>

            {/* Mobile filter toggle */}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center justify-center gap-2 border border-pale-gold/35 px-4 py-2.5 eyebrow text-[10px] text-pale-gold hover:border-gold hover:text-gold transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}</span>
            </button>
          </div>
        </header>

        {/* Main Grid + Sidebar */}
        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28">
              <FilterControls />
            </div>
          </aside>

          {/* Results */}
          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
              <p className="text-xs text-pale-gold-muted tracking-wide">
                Showing{" "}
                <span className="text-champagne tabular-nums">
                  {filteredProducts.length}
                </span>{" "}
                {filteredProducts.length === 1 ? "piece" : "pieces"}
              </p>

              {/* Active filter chips */}
              {activeFilterCount > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {category !== "all" && (
                    <button
                      type="button"
                      onClick={() => updateCategory("all")}
                      className="inline-flex items-center gap-1.5 border border-pale-gold/25 px-2.5 py-1 text-[11px] text-pale-gold hover:border-gold transition-colors"
                    >
                      <span className="capitalize">{category}</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {selectedMaterials.map((mat) => (
                    <button
                      key={mat}
                      type="button"
                      onClick={() => toggleMaterial(mat)}
                      className="inline-flex items-center gap-1.5 border border-pale-gold/25 px-2.5 py-1 text-[11px] text-pale-gold hover:border-gold transition-colors"
                    >
                      <span>{mat}</span>
                      <X className="w-3 h-3" />
                    </button>
                  ))}
                  {maxPrice < MAX_CATALOG_PRICE && (
                    <button
                      type="button"
                      onClick={() => setMaxPrice(MAX_CATALOG_PRICE)}
                      className="inline-flex items-center gap-1.5 border border-pale-gold/25 px-2.5 py-1 text-[11px] text-pale-gold hover:border-gold transition-colors"
                    >
                      <span>Under {formatPrice(maxPrice)}</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="border border-pale-gold/16 bg-brown-dark/35 py-20 px-6 text-center">
                <p className="font-display text-3xl font-light text-champagne mb-2">
                  No pieces match your selection
                </p>
                <p className="text-sm font-light text-pale-gold-muted mb-7">
                  Try clearing one of your active filters or broadening the price range.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="eyebrow border border-pale-gold/45 px-7 py-3 text-pale-gold hover:border-gold hover:text-gold transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-7 gap-y-12">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-50 bg-espresso/75 lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
              className="fixed inset-y-0 left-0 z-50 w-[min(86vw,21rem)] bg-espresso border-r border-pale-gold/20 p-6 flex flex-col justify-between overflow-y-auto lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-5 mb-7 border-b border-pale-gold/15">
                  <span className="font-display text-2xl text-pale-gold">Filters</span>
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(false)}
                    aria-label="Close filters"
                    className="p-1.5 text-pale-gold/80 hover:text-gold"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <FilterControls />
              </div>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="mt-8 w-full py-3.5 bg-gold text-espresso eyebrow text-[10.5px] font-medium"
              >
                Show {filteredProducts.length} Pieces
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
