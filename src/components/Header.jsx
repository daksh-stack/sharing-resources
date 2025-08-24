import React from 'react';
import { HiHeart, HiMail, HiUser } from 'react-icons/hi';

const Header = () => {
  return (
    <header className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto animate-slide-in-top">
      <div className="flex items-center space-x-2 animate-fade-in-left">
        <img 
          alt="StyleSeek logo icon, black triangle with circle inside" 
          className="w-6 h-6 animate-float" 
          height="24" 
          src="https://storage.googleapis.com/a1aa/image/1d711b83-7d8e-40dd-81ca-57b71f6cfc62.jpg" 
          width="24"
        />
        <span className="font-extrabold text-sm select-none">
          StyleSeek
        </span>
      </div>
      
      <nav className="hidden sm:flex space-x-8 text-sm font-normal text-[#1a1a1a] animate-fade-in-up animation-delay-200">
        <a className="hover:underline transition-all duration-300 hover:text-[#b28f7f] hover:scale-105 transform" href="#">Women</a>
        <a className="hover:underline transition-all duration-300 hover:text-[#b28f7f] hover:scale-105 transform" href="#">Men</a>
        <a className="hover:underline transition-all duration-300 hover:text-[#b28f7f] hover:scale-105 transform" href="#">Kids</a>
        <a className="hover:underline transition-all duration-300 hover:text-[#b28f7f] hover:scale-105 transform" href="#">Accessories</a>
        <a className="hover:underline transition-all duration-300 hover:text-[#b28f7f] hover:scale-105 transform" href="#">Sale</a>
      </nav>
      
      <div className="flex items-center space-x-4 animate-fade-in-right animation-delay-400">
        <button 
          aria-label="Wishlist" 
          className="w-9 h-9 rounded border border-[#d1d1d1] flex items-center justify-center text-[#1a1a1a] hover:bg-[#f0f0f0] hover:border-[#b28f7f] hover:scale-110 transition-all duration-300 hover:shadow-md"
        >
          <HiHeart className="text-base hover:text-[#b28f7f] transition-colors duration-300" />
        </button>
        <button 
          aria-label="Cart" 
          className="w-9 h-9 rounded border border-[#d1d1d1] flex items-center justify-center text-[#1a1a1a] hover:bg-[#f0f0f0] hover:border-[#b28f7f] hover:scale-110 transition-all duration-300 hover:shadow-md"
        >
          <HiMail className="text-base hover:text-[#b28f7f] transition-colors duration-300" />
        </button>
        <button 
          aria-label="User profile" 
          className="w-9 h-9 rounded-full overflow-hidden border border-[#d1d1d1] hover:border-[#b28f7f] hover:scale-110 transition-all duration-300 hover:shadow-md"
        >
          <img 
            alt="User profile avatar of a woman with long brown hair and red top" 
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" 
            height="36" 
            src="https://storage.googleapis.com/a1aa/image/b020c514-bf40-4ce2-d074-ebb094b9337a.jpg" 
            width="36"
          />
        </button>
      </div>
    </header>
  );
};

export default Header;
