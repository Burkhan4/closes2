import FaTwitter from '../assets/svg/FaTwitter.svg?react';
import FaFacebookF from '../assets/svg/FaFacebookF.svg?react';
import FaInstagram from '../assets/svg/FaInstagram.svg?react';
import FaGithub from '../assets/svg/FaGithub.svg?react';
import Messege from '../assets/svg/messege.svg?react';

const Footer = () => {
  return (
    <footer className="relative bg-[#F0F0F0] pt-[140px] pb-10 mt-20">
      <div className="container absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="bg-black rounded-[20px] py-9 px-16 flex flex-col tablet:flex-row items-center justify-between gap-8">
          <h2 className="text-white text-4xl font-bold leading-tight max-w-[550px]">
            STAY UPTO DATE ABOUT OUR LATEST OFFERS
          </h2>
          <div className="flex flex-col gap-3 w-full max-w-[350px]">
            <div className="relative bg-[#FFFFFF] rounded-[62px]">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="w-full py-3 px-12 rounded-full outline-none text-gray-600"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">
                <Messege className="w-4 h-4" />
              </span>
            </div>
            <button className="bg-white text-black font-medium py-3 px-8 rounded-full transition-colors hover:bg-gray-200">
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-5 gap-8 border-b border-black/10 pb-12">
          <div className="lg:col-span-1">
            <h1 className="text-3xl font-black mb-6">SHOP.CO</h1>
            <p className="text-gray-600 text-sm leading-6 mb-9">
              We have clothes that suits your style and which you're proud to wear. From women to men.
            </p>
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center bg-white hover:bg-black hover:text-white cursor-pointer transition-all">
                <FaTwitter className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center bg-black text-white cursor-pointer transition-all">
                <FaFacebookF className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center bg-white hover:bg-black hover:text-white cursor-pointer transition-all">
                <FaInstagram className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center bg-white hover:bg-black hover:text-white cursor-pointer transition-all">
                <FaGithub className="w-4 h-4" />
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-medium tracking-widest mb-6">COMPANY</h4>
            <ul className="flex flex-col gap-4 text-gray-600">
              <li className="hover:text-black cursor-pointer">About</li>
              <li className="hover:text-black cursor-pointer">Features</li>
              <li className="hover:text-black cursor-pointer">Works</li>
              <li className="hover:text-black cursor-pointer">Career</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium tracking-widest mb-6">HELP</h4>
            <ul className="flex flex-col gap-4 text-gray-600">
              <li className="hover:text-black cursor-pointer">Customer Support</li>
              <li className="hover:text-black cursor-pointer">Delivery Details</li>
              <li className="hover:text-black cursor-pointer">Terms & Conditions</li>
              <li className="hover:text-black cursor-pointer">Privacy Policy</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium tracking-widest mb-6">FAQ</h4>
            <ul className="flex flex-col gap-4 text-gray-600">
              <li className="hover:text-black cursor-pointer">Account</li>
              <li className="hover:text-black cursor-pointer">Manage Deliveries</li>
              <li className="hover:text-black cursor-pointer">Orders</li>
              <li className="hover:text-black cursor-pointer">Payments</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium tracking-widest mb-6">RESOURCES</h4>
            <ul className="flex flex-col gap-4 text-gray-600">
              <li className="hover:text-black cursor-pointer">Free eBooks</li>
              <li className="hover:text-black cursor-pointer">Development Tutorial</li>
              <li className="hover:text-black cursor-pointer">How to - Blog</li>
              <li className="hover:text-black cursor-pointer">Youtube Playlist</li>
            </ul>
          </div>
        </div>
        <div className="py-6 flex flex-col tablet:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            Shop.co 2000-2023. All Rights Reserved
          </p>
          <div className="flex items-center gap-3">
            <div className="bg-white border border-gray-200 px-2 py-1 rounded-md h-8 flex items-center">
              <span className="font-bold italic text-blue-800 text-xs">VISA</span>
            </div>
            <div className="bg-white border border-gray-200 px-2 py-1 rounded-md h-8 flex items-center">
              <span className="font-bold italic text-blue-500 text-xs">PayPal</span>
            </div>
            <div className="bg-white border border-gray-200 px-2 py-1 rounded-md h-8 flex items-center">
              <span className="font-bold text-black text-xs">G Pay</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;