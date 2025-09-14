import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaCartShopping } from "react-icons/fa6";
import { MdFavoriteBorder } from "react-icons/md";
import { CartContext } from "../context/CartContext";

const Nav = () => {
  const { carts, favorite } = useContext(CartContext);
  const list = (
    <>
      {" "}
      <li>
        <Link>Home</Link>
      </li>
      <li>
        <Link>Product</Link>
      </li>
      <li>
        <Link>Best deals</Link>
      </li>
      <li>
        <Link>Blog</Link>
      </li>
      <li>
        <Link>Contact Us</Link>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm sticky top-0 z-20">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {list}
          </ul>
        </div>
        <Link to={"/"}>
          {" "}
          <h2 className="text-3xl cursor-pointer font-bold font-[DM Sans]">
            JUTA.com
          </h2>
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{list}</ul>
      </div>
      <div className="navbar-end">
        <Link to={"/cart"}>
          <button className="px-3 relative py-2 border border-gray-200 text-2xl mx-1 rounded-sm hover:bg-gray-100 cursor-pointer">
            <FaCartShopping></FaCartShopping>
            <div className=" absolute top-0 text-sm text-white bg-gray-400 p-0.5 right-0 h-5 w-5 rounded-full  flex items-center justify-center ">
              {carts.length}
            </div>
          </button>
        </Link>
        <Link to={"/favorite"}>
          <button className="px-3 py-2 border relative border-gray-200 text-2xl mx-1 rounded-sm hover:bg-gray-100 cursor-pointer">
            <MdFavoriteBorder></MdFavoriteBorder>
            <div className=" absolute top-0 text-sm text-white bg-gray-400 p-0.5 right-0 h-5 w-5 rounded-full  flex items-center justify-center ">
              {favorite.length}
            </div>
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Nav;
