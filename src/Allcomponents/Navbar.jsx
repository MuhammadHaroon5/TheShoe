import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [showNav, setShowNav] = useState(false);
  return (
    <div className="fixed z-[999] top-0 w-full flex items-center justify-between h-[5rem] bg-gradient-to-r from-green-600 via-blue-600 to-pink-400">
      <a
        href="/"
        className="ml-1 text-2xl font-thin sm:text-3xl md:text-4xl md:mr-10"
      >
        SHO<span className="font-bold text-blue-600 underline">E</span>
      </a>
      <div
        className={`${showNav ? "translate-y-14 md:translate-y-0" : "-translate-y-[100vw] md:translate-y-0"} ps-2 justify-start bg-gradient-to-r from-green-600 via-blue-600 to-pink-400 md:bg-none w-full duration-200 transition-transform absolute md:relative md:flex-row top-0 flex flex-col md:space-x-3 lg:space-x-8`}
      >
        <a
          href="#Home"
          className="mt-1 tracking-wider duration-200 border-b-2 border-white/20 hover:font-bold hover:bg-slate-500/30 md:hover:bg-transparent md:border-transparent md:text-lg lg:text-xl xl:text-2xl md:hover:underline"
          onClick={(e) => {
            setShowNav(false);
          }}
        >
          Home
        </a>
        <a
          href="#Shopping"
          className="mt-1 tracking-wider duration-200 border-b-2 border-white/20 hover:font-bold hover:bg-slate-500/30 md:hover:bg-transparent md:border-transparent md:text-lg lg:text-xl xl:text-2xl md:hover:underline"
          onClick={(e) => {
            setShowNav(false);
          }}
        >
          Shopping
        </a>
        <a
          href="#Reviews"
          className="mt-1 tracking-wider duration-200 border-b-2 border-white/20 hover:font-bold hover:bg-slate-500/30 md:hover:bg-transparent md:border-transparent md:text-lg lg:text-xl xl:text-2xl md:hover:underline"
          onClick={(e) => {
            setShowNav(false);
          }}
        >
          Reviews
        </a>
        <a
          href="#Services"
          className="mt-1 tracking-wider duration-200 border-b-2 border-white/20 hover:font-bold hover:bg-slate-500/30 md:hover:bg-transparent md:border-transparent md:text-lg lg:text-xl xl:text-2xl md:hover:underline"
          onClick={(e) => {
            setShowNav(false);
          }}
        >
          Services
        </a>
        <a
          href="#Help"
          className="mt-1 tracking-wider duration-200 border-b-2 border-white/20 hover:font-bold hover:bg-slate-500/30 md:hover:bg-transparent md:border-transparent md:text-lg lg:text-xl xl:text-2xl md:hover:underline"
          onClick={(e) => {
            setShowNav(false);
          }}
        >
          Help
        </a>
      </div>
      <div className="flex items-end justify-end px-3 space-x-2">
      <Link
        to="/Cart"
        className="p-1 m-1 rounded cursor-pointer"
      >
        <img className="w-6 md:w-8 lg:w-10" src="./icons/carticon.png" alt="Cart" />
      </Link>
      <div
        onClick={() => setShowNav((prev) => !prev)}
        className="h-8 p-1 m-1 border rounded cursor-pointer md:hidden border-white/10 hover:border-white bg-slate-600/30"
      >
        <div className="w-5 h-1 bg-black rounded"></div>
        <div className="w-5 h-1 mt-1 bg-black rounded"></div>
        <div className="w-5 h-1 mt-1 bg-black rounded"></div>
      </div>
    </div>
    </div>
  );
};

export default Navbar;
