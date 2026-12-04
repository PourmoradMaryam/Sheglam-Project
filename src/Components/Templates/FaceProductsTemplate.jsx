import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Header from "../Header";
import ProductCard from "../Modules/ProductCard";

const categories = [
  "All Products",
  "Blush",
  "Primer",
  "Highlighter",
  "Contour",
];

const FaceCategory = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Products");

  const [minPrice, setMinPrice] = useState("1");
  const [maxPrice, setMaxPrice] = useState("11");

  const {
    data: products,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["faceProducts"],
    queryFn: async () => {
      const response = await fetch("http://localhost:3001/products");

      if (!response.ok) {
        throw new Error("Failed to fetch products.");
      }

      return response.json();
    },
  });

  const faceProducts = (products ?? []).filter(
    (product) => product.category?.trim().toLowerCase() === "face makeup",
  );

  const filteredProducts = faceProducts.filter((product) => {
    const matchesCategory =
      selectedCategory === "All Products" ||
      product.subcategory?.trim().toLowerCase() ===
        selectedCategory.toLowerCase();

    const price = Number(String(product.price ?? "").replace(/[^0-9.]/g, ""));

    const matchesMinPrice =
      minPrice === "" || (Number.isFinite(price) && price >= Number(minPrice));

    const matchesMaxPrice =
      maxPrice === "" || (Number.isFinite(price) && price <= Number(maxPrice));

    return matchesCategory && matchesMinPrice && matchesMaxPrice;
  });

  const clearPriceFilter = () => {
    setMinPrice("1");
    setMaxPrice("11");
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <Header isCategory={true} />

      <main className="mx-auto max-w-[1600px] px-5 pb-16 pt-28 sm:px-8 lg:px-12">
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight">Face Makeup</h1>

          <p className="mt-3 text-sm text-gray-500">
            Discover your face makeup essentials.
          </p>
        </div>

        <div className="flex items-start gap-8 lg:gap-16">
          <aside className="hidden w-48 shrink-0 md:block lg:w-56">
            <h2 className="mb-6 border-b border-gray-200 pb-4 text-lg font-semibold">
              Categories
            </h2>
            <ul className="space-y-5">
              {categories.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`text-sm transition-all duration-200 ${
                      selectedCategory === category
                        ? "font-bold underline underline-offset-4"
                        : "text-gray-600 hover:font-semibold hover:text-black"
                    }`}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-10 border-t border-gray-200 pt-6">
              <h2 className="mb-5 text-lg font-semibold">Price ($)</h2>

              <div className="flex items-center gap-2">
                <div className="min-w-0 flex-1">
                  <label
                    htmlFor="minPrice"
                    className="mb-2 block text-xs text-gray-500"
                  >
                    Min
                  </label>

                  <input
                    id="minPrice"
                    type="number"
                    min="1"
                    max="11"
                    step="0.5"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-full rounded border border-gray-300 px-2 py-2 text-sm outline-none focus:border-black"
                  />
                </div>

                <span className="mt-6 text-gray-400">–</span>

                <div className="min-w-0 flex-1">
                  <label
                    htmlFor="maxPrice"
                    className="mb-2 block text-xs text-gray-500"
                  >
                    Max
                  </label>

                  <input
                    id="maxPrice"
                    type="number"
                    min="1"
                    max="11"
                    step="0.5"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-full rounded border border-gray-300 px-2 py-2 text-sm outline-none focus:border-black"
                  />
                </div>
              </div>
            </div>
          </aside>

          <section className="min-w-0 flex-1">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-4">
              <p className="text-sm text-gray-500">
                {filteredProducts.length} products
              </p>

              <div className="flex flex-wrap items-center gap-3 md:hidden">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="max-w-40 border-0 bg-white text-sm outline-none"
                  aria-label="Filter by category"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  min="1"
                  max="11"
                  step="0.5"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  aria-label="Minimum price"
                  className="w-20 rounded border border-gray-300 px-2 py-2 text-sm"
                />

                <input
                  type="number"
                  min="1"
                  max="11"
                  step="0.5"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  aria-label="Maximum price"
                  className="w-20 rounded border border-gray-300 px-2 py-2 text-sm"
                />
              </div>
            </div>

            {isLoading && (
              <p className="py-10 text-center text-gray-500">
                Loading products...
              </p>
            )}

            {isError && (
              <p className="py-10 text-red-500">Error: {error.message}</p>
            )}

            {!isLoading && !isError && filteredProducts.length === 0 && (
              <p className="py-10 text-center text-gray-500">
                No products found in this price range.
              </p>
            )}

            {!isLoading && !isError && filteredProducts.length > 0 && (
              <div className="grid grid-cols-2 items-start gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default FaceCategory;
