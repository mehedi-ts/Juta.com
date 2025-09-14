import React, { useState } from "react";
import products from "../data/products.json";
import Product from "./product";

const Products = () => {
  const [useCategory, setUseCategory] = useState("All");
  const category = ["All", "New", "Best Deals"];
  const filterProducts = products.filter((pro) => {
    if (useCategory === "All") return true;
    if (useCategory === "New") return pro.new === true;
    if (useCategory === "Best Deals") return pro.discount > 0;
  });

  return (
    <div>
      <div className="flex flex-col   justify-between  mt-7 md:px-24 py-4 items-center md:flex-row ">
        <h1 className=" mb-3 text-2xl md:text-4xl lg:text-6xl font-medium">
          {" "}
          Produscts
        </h1>
        <div className="p-3 md:p-4 flex border rounded-4xl">
          {category.map((p) => (
            <button
              onClick={() => setUseCategory(p)}
              className={`btn rounded-3xl border mx-2 font-bold px-4 py-2 transition duration-500
      ${
        useCategory === p
          ? "bg-black text-white border-black"
          : "bg-transparent text-black hover:bg-black hover:text-white"
      }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      <div
        id="product"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-6 px-2 place-items-center"
      >
        {filterProducts.map((d) => (
          <Product data={d}></Product>
        ))}
      </div>
    </div>
  );
};

export default Products;
