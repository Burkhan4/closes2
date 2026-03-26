import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import ProductService from "../service/product.service";

const HomePage = () => {
  const [page, setPage] = useState(1);
  const limit = 8;
  const navigate = useNavigate();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["home-products", page, limit],
    queryFn: () => ProductService.getProduct(page, limit),
    keepPreviousData: true,
    staleTime: 1000 * 60 * 2,
  });

  const products = data?.products ?? [];
  const count = data?.count ?? 0;
  const loading = isLoading;
  const error = isError;

  const totalPages = Math.max(1, Math.ceil(count / limit));

  const getStars = (rank = 0) => {
    const star = "★";
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rank ? "text-yellow-400" : "text-gray-300"}>
        {star}
      </span>
    ));
  };

  const cardClick = (id) => {
    navigate(`/products/${id}`);
  };

  return (
    <>
      <section className="bg-[#F2F0F1]">
        <div className="container">
          <div className="flex flex-col justify-between tablet:flex-row desktop:flex-row">
            <div className="desktop:pt-25.75 tablet:pt-18 pt-10">
              <h1 className="text-[#000000] text-[36px] font-extrabold leading-[90%] mb-8 tablet:text-[52px] desktop:text-[64px]">
                FIND CLOTHES <br />
                THAT MATCHES <br />
                YOUR STYLE
              </h1>
              <p className="max-w-89.5 desktop:max-w-136.25 w-full text-[#00000099] mb-8 tablet:max-w-95.25">
                Browse through our diverse range of meticulously crafted
                garments, designed to bring out your individuality and cater to
                your sense of style.
              </p>
              <button className="w-52.5 h-13 rounded-[62px] bg-[#000000] text-[#FFFFFF] cursor-pointer duration-200 hover:bg-[#000000d1] mb-12">
                Shop Now
              </button>
              <div className="flex">
                <div className="max-w-43.25 w-full border-r border-r-[#0000001A] mr-8">
                  <h2 className="text-[#000000] text-[40px] font-bold">200+</h2>
                  <p className="text-[#00000099]">International Brands</p>
                </div>
                <div className="max-w-47 w-full border-r border-r-[#0000001A] mr-8">
                  <h2 className="text-[#000000] text-[40px] font-bold">
                    2,000+
                  </h2>
                  <p className="text-[#00000099]">High-Quality Products</p>
                </div>
                <div className="max-w-42.75 w-full">
                  <h2 className="text-[#000000] text-[40px] font-bold">
                    30,000+
                  </h2>
                  <p className="text-[#00000099]">Happy Customers</p>
                </div>
              </div>
            </div>
            <div>
              <img src="/img/hero-img.png" alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#000000] py-10.5">
        <div className="container">
          <div className="grid desktop:grid-cols-5 tablet:grid-cols-4 grid-cols-3 gap-4">
            <img src="/svg/brand1.svg" alt="" />
            <img src="/svg/brand2.svg" alt="" />
            <img src="/svg/brand3.svg" alt="" />
            <img src="/svg/brand4.svg" alt="" />
            <img src="/svg/brand5.svg" alt="" />
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="container">
          <h2 className="text-3xl font-black text-center mb-8">NEW ARRIVALS</h2>

          {loading ? (
            <p className="text-center">Loading products...</p>
          ) : (
            <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-4 gap-6">
              {products.map((item) => {
                const originalPrice =
                  item.discount > 0
                    ? Math.round(item.price / (1 - item.discount / 100))
                    : item.price;
                return (
                  <article
                    key={item._id}
                    className="bg-white rounded-2xl shadow-lg p-4 cursor-pointer hover:shadow-xl transition-all duration-200"
                    onClick={() => cardClick(item._id)}
                  >
                    <div className="h-64 mb-3 overflow-hidden rounded-xl">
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
          )}

          <div className="flex justify-center items-center gap-2 mt-8">
            <button
              className="px-3 py-1 border rounded-md hover:bg-gray-200"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (pageNum) => (
                <button
                  key={pageNum}
                  className={`px-3 py-1 border rounded-md ${pageNum === page ? "bg-black text-white" : "hover:bg-gray-200"}`}
                  onClick={() => setPage(pageNum)}
                >
                  {pageNum}
                </button>
              ),
            )}

            <button
              className="px-3 py-1 border rounded-md hover:bg-gray-200"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
            >
              Next
            </button>
          </div>
          <div className="flex justify-center mt-10">
            <button
              className="bg-white border rounded-[62px] w-[218px] h-[52px] m-auto cursor-pointer"
              onClick={() => navigate("/all-products")}
            >
              View All
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
