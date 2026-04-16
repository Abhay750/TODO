import { Bell, Menu } from "lucide-react";
import React from "react";

const Navbar = ({ setOpen }) => {
  return (
    <div className="w-full h-16 flex items-center justify-between px-4 md:px-8 
      bg-black/30 backdrop-blur-lg border-b border-white/20 sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <button 
          className="md:hidden text-white"
          onClick={() => setOpen(prev => !prev)}
        >
          <Menu size={22} />
        </button>

        <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-[#510074] to-[#C567F4] bg-clip-text text-transparent cursor-pointer">
          TODO
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <Bell className="text-white cursor-pointer hover:scale-110 transition" />

        <button className="hidden sm:block bg-gradient-to-r from-[#510074] to-[#C567F4] 
          text-white font-semibold py-2 px-4 rounded-full hover:opacity-80 transition">
          Login
        </button>
      </div>
    </div>
  );
};

export default Navbar;