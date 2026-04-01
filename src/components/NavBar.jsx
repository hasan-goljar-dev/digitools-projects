import { LucideShoppingCart } from 'lucide-react';
import React from 'react';

const NavBar = ({carts}) => {
    return (
      <div className="navbar bg-base-100 px-8 border-b border-base-200">
      <div className="navbar-start">
        <a className="text-2xl font-bold text-primary">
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
      <div className="navbar-end gap-3">

        <button  className="btn btn-ghost btn-circle">
          <LucideShoppingCart></LucideShoppingCart>
{carts.length > 0 && (
  <div className="bg-red-500 text-white rounded-full px-2 text-sm absolute top-2 right-57">
    {carts.length}
  </div>
)}
        </button>
        <button className="btn btn-ghost">
          Login
      
        </button>
        <button className="btn bg-linear-to-b from-[#4F39F6] to-[#9514FA] rounded-full text-white border-none">
          Get Started
        </button>

      </div>
    </div>
    );
};

export default NavBar;