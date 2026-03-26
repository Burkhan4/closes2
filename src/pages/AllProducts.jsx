import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import ProductService from "../service/product.service";
import { useNavigate } from "react-router-dom";

const AllProducts = () => {
  const [page, setPage] = useState(1);
  const [appliedFilters, setAppliedFilters] = useState({
    priceFrom: "",
    priceTo: "",
    colors: "",
    type: "",
    size: "",
    "dress-style": "",
    sort: "",
  });

  const [localFilters, setLocalFilters] = useState({
    priceFrom: "",
    priceTo: "",
    colors: "",
    type: "",
    size: "",
    "dress-style": "",
    sort: "",
  });

  const LIMIT = 9;
  const navigate = useNavigate();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["all-products", page, LIMIT, appliedFilters],
    queryFn: () => ProductService.getProduct(page, LIMIT, appliedFilters),
    keepPreviousData: true,
    staleTime: 1000 * 60 * 2,
  });

  const products = data?.products ?? [];
  const count = data?.count ?? 0;

  const totalPages = Math.max(1, Math.ceil(count / LIMIT));

  const handleFilterChange = (name, value) => {
    setLocalFilters((prev) => ({ ...prev, [name]: value }));
  };

  const resetFilters = () => {
    const defaultValues = {
      priceFrom: "",
      priceTo: "",
      colors: "",
      type: "",
      size: "",
      "dress-style": "",
      sort: "",
    };

    setLocalFilters(defaultValues);
    setAppliedFilters(defaultValues);
    setPage(1);
  };

  const applyFilters = () => {
    setAppliedFilters(localFilters);
    setPage(1);
  };

  const getStars = (rank = 0) => {
    const star = "★";
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rank ? "text-yellow-400" : "text-gray-300"}>
        {star}
      </span>
    ));
  };

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-extrabold mb-6">All Products</h1>

      <div className="flex flex-col gap-4 tablet:flex-row">
        <aside className="w-full tablet:w-80 bg-white p-4 rounded-xl shadow-sm border">
          <h2 className="font-bold mb-3">Filters</h2>

          <div className="mb-3">
            <label className="block text-sm">Price from</label>
            <input
              type="number"
              value={localFilters.priceFrom}
              min="0"
              onChange={(e) => handleFilterChange("priceFrom", e.target.value)}
              className="w-full border rounded px-2 py-1"
            />
          </div>

          <div className="mb-3">
            <label className="block text-sm">Price to</label>
            <input
              type="number"
              value={localFilters.priceTo}
              min="0"
              onChange={(e) => handleFilterChange("priceTo", e.target.value)}
              className="w-full border rounded px-2 py-1"
            />
          </div>

          <div className="mb-3">
            <label className="block text-sm">Color</label>
            <input
              type="text"
              placeholder="F57906"
              value={localFilters.colors}
              onChange={(e) => handleFilterChange("colors", e.target.value)}
              className="w-full border rounded px-2 py-1"
            />
          </div>

          <div className="mb-3">
            <label className="block text-sm">Type</label>
            <select
              value={localFilters.type}
              onChange={(e) => handleFilterChange("type", e.target.value)}
              className="w-full border rounded px-2 py-1"
            >
              <option value="">All</option>
              <option value="t-shirt">t-shirt</option>
              <option value="shorts">shorts</option>
              <option value="shirts">shirts</option>
              <option value="hoodie">hoodie</option>
              <option value="jeans">jeans</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="block text-sm">Size</label>
            <select
              value={localFilters.size}
              onChange={(e) => handleFilterChange("size", e.target.value)}
              className="w-full border rounded px-2 py-1"
            >
              <option value="">All</option>
              <option value="xs">XS</option>
              <option value="s">S</option>
              <option value="m">M</option>
              <option value="l">L</option>
              <option value="xl">XL</option>
              <option value="2xl">2XL</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="block text-sm">Dress Style</label>
            <select
              value={localFilters["dress-style"]}
              onChange={(e) =>
                handleFilterChange("dress-style", e.target.value)
              }
              className="w-full border rounded px-2 py-1"
            >
              <option value="">All</option>
              <option value="casual">casual</option>
              <option value="formal">formal</option>
              <option value="party">party</option>
              <option value="gym">gym</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="block text-sm">Sort</label>
            <select
              value={localFilters.sort}
              onChange={(e) => handleFilterChange("sort", e.target.value)}
              className="w-full border rounded px-2 py-1"
            >
              <option value="">Default</option>
              <option value="price">Price asc</option>
              <option value="-price">Price desc</option>
              <option value="rank">Rank asc</option>
              <option value="-rank">Rank desc</option>
            </select>
          </div>

          <div className="flex gap-2">
            <button
              className="flex-1 bg-black text-white py-2 rounded"
              onClick={applyFilters}
            >
              Apply
            </button>
            <button
              className="flex-1 border border-gray-300 py-2 rounded"
              onClick={resetFilters}
            >
              Clear
            </button>
          </div>
        </aside>

        <main className="flex-1">
          {isLoading && <p>Loading products...</p>}
          {!isLoading && products.length === 0 && <p>No products found.</p>}

          <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-6">
            {products.map((item) => {
              const originalPrice =
                item.discount > 0
                  ? Math.round(item.price / (1 - item.discount / 100))
                  : item.price;
              return (
                <article
                  key={item._id}
                  className="bg-white rounded-2xl shadow-lg p-4 cursor-pointer hover:shadow-xl transition-all duration-200"
                  onClick={() => navigate(`/products/${item._id}`)}
                >
                  <div className="h-56 mb-3 overflow-hidden rounded-xl">
                    <img
                      src={item.pictures?.[0]}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-base font-bold leading-tight mb-1">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-2 text-sm">
                    {getStars(item.rank)}{" "}
                    <span className="text-[#777]">({item.rank || 0}.0)</span>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <p className="text-lg font-bold">${item.price}</p>
                    {item.discount > 0 && (
                      <p className="text-sm text-gray-400 line-through">
                        ${originalPrice}
                      </p>
                    )}
                    {item.discount > 0 && (
                      <span className="text-xs text-white bg-red-500 rounded-[99px] px-2 py-0.5">
                        -{item.discount}%
                      </span>
                    )}
                  </div>
                  <button className="w-full py-2 rounded-full border border-black text-black text-sm hover:bg-black hover:text-white transition">
                    View Details
                  </button>
                </article>
              );
            })}
          </div>

          <div className="flex justify-center items-center gap-2 mt-8">
            <button
              className="px-4 py-2 border rounded-md hover:bg-gray-200"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (pageNum) => (
                <button
                  key={pageNum}
                  className={`px-3 py-2 border rounded-md ${pageNum === page ? "bg-black text-white" : "hover:bg-gray-200"}`}
                  onClick={() => setPage(pageNum)}
                >
                  {pageNum}
                </button>
              ),
            )}

            <button
              className="px-4 py-2 border rounded-md hover:bg-gray-200"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
            >
              Next
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AllProducts;
