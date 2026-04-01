import { LucideShoppingCart, Menu } from "lucide-react";
import React from "react";

const NavBar = ({ carts }) => {
  return (
    <div className="navbar bg-base-100 px-4 lg:px-8 border-b border-base-200">
      <div className="navbar-start">
        <div className="dropdown lg:hidden">
          <label tabIndex={0} className="btn btn-ghost btn-circle">
            <Menu size={22} />
          </label>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-1 p-2 shadow bg-base-100 rounded-box w-52"
          >
            <li><a>Products</a></li>
            <li><a>Features</a></li>
            <li><a>Pricing</a></li>
            <li><a>Testimonials</a></li>
            <li><a>FAQ</a></li>
          </ul>
        </div>
        <a className="text-xl lg:text-2xl font-bold text-primary ml-2">
          DigiTools
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-medium">
          <li><a>Products</a></li>
          <li><a>Features</a></li>
          <li><a>Pricing</a></li>
          <li><a>Testimonials</a></li>
          <li><a>FAQ</a></li>
        </ul>
      </div>
      <div className="navbar-end gap-1 lg:gap-3">
        <div className="relative">
          <button className="btn btn-ghost btn-circle">
            <LucideShoppingCart />
          </button>

          {carts.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
              {carts.length}
            </span>
          )}
        </div>
        <button className="btn btn-ghost hidden sm:inline-flex">
          Login
        </button>
        <button className="btn bg-linear-to-b from-[#4F39F6] to-[#9514FA] rounded-full text-white border-none px-4 lg:px-6">
          <span className="hidden sm:inline">Get Started</span>
          <span className="sm:hidden">Start</span>
        </button>
      </div>
    </div>
  );
};

export default NavBar;