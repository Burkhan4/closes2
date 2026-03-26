import { useState } from "react";

const Navbar = () => {
  const [showBanner, setShowBanner] = useState(true);

  return (
    <section>
      {showBanner && (
        <div className="bg-[#000000] h-9.5 text-center py-2.5 flex justify-center  pr-20 gap-0 tablet:justify-center tablet:gap-40 desktop:gap-126.25 desktop:justify-end">
          <h3 className="text-[14px] text-[#FFFFFF]">
            Sign up and get 20% off to your first order.
            <a href="#" className="duration-200 hover:underline ml-1">
              Sign Up Now
            </a>
          </h3>

          <button
            className="cursor-pointer"
            onClick={() => setShowBanner(false)}
          >
            <img src="/svg/x.svg" alt="" />
          </button>
        </div>
      )}
      <nav className="container py-6">
        <div className="flex min-h-12 items-center justify-between">
          <img
            src="/svg/mob-li.svg"
            alt=""
            className="desktop:hidden tablet:hidden"
          />
          <img
            src="/svg/logo.svg"
            alt="logo"
            className="w-31.5 tablet:w-40 desktop:w-40"
          />
          <ul className="hidden gap-6 desktop:flex tablet:flex">
            <a href="#">
              <li className="cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:text-red-500">
                Shop
              </li>
            </a>
            <a href="#">
              <li className="cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:text-red-500">
                On Sale
              </li>
            </a>
            <a href="#">
              <li className="cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:text-red-500">
                New Arrivals
              </li>
            </a>
            <a href="#">
              <li className="cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:text-red-500">
                Brands
              </li>
            </a>
          </ul>
          <div className="items-center max-w-144.25 w-full hidden desktop:flex">
            <button className="w-13 h-12 pl-4 bg-[#F0F0F0] rounded-l-[62px]">
              <img src="/svg/search-btn.svg" alt="" />
            </button>

            <input
              type="text"
              className="max-w-131.25 w-full h-12 bg-[#F0F0F0] rounded-r-[62px] outline-none"
              placeholder="Search for products.."
            />
          </div>
          <div className="flex gap-3.5 items-center">
            <img
              src="/svg/search-btn.svg"
              alt=""
              className="cursor-pointer duration-200 transition-all hover:-translate-y-1 desktop:hidden"
            />
            <img
              src="/svg/korsine.svg"
              alt=""
              className="cursor-pointer duration-200 transition-all hover:-translate-y-1"
            />
            <img
              src="/svg/sing-in.svg"
              alt=""
              className="cursor-pointer duration-200 transition-all hover:-translate-y-1"
            />
          </div>
        </div>
      </nav>
    </section>
  );
};

export default Navbar;
