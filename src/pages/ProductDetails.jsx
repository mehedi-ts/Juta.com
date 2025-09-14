import React, { useContext, useState } from "react";
import products from "../data/products.json";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import Product from "./../component/product";
import { FaRegHeart, FaHeart } from "react-icons/fa";

const ProductDetails = () => {
  const [count, setCount] = useState(1);
  const { carts, setCarts, favorite, setFevorite } = useContext(CartContext);
  const [favClicked, setFavClicked] = useState(false);
  const addFevorite = (data) => {
    setFavClicked(!favClicked);
    const exist = favorite.find((item) => item.id === data.id);
    if (exist) {
      const upfavorite = favorite.filter((item) => item.id !== data.id);
      setFevorite(upfavorite);
    } else {
      setFevorite([...favorite, { ...data }]);
    }
  };
  console.log(favorite);
  const addBtnDetails = (data) => {
    const exist = carts.find((item) => item.id === data.id);
    if (exist) {
      const upcart = carts.map((item) =>
        item.id === data.id ? { ...item, cnt: item.cnt + count } : item
      );
      setCarts(upcart);
    } else {
      setCarts([...carts, { ...data, cnt: count }]);
    }
  };

  const btnPlus = () => setCount(count + 1);
  const btnMinus = () => {
    if (count > 1) setCount(count - 1);
  };

  const { productId } = useParams();
  const product = products.find((p) => p.id.toString() === productId);

  const { description, image, name, price } = product;

  return (
    <>
      <div className="flex flex-col md:flex-row mt-2">
        <div id="img">
          <img className="md:max-w-3xl " src={image} alt="" />
        </div>

        <div className="ml-2 md:ml-12 mt-3" id="details">
          <div className="border-b-2 py-5 border-gray-200" id="de1">
            <h1 className="text-3xl font-bold mb-2">{name}</h1>
            <p className="mt-5">{description}</p>
            <h2 className="text-2xl font-medium mt-4 mb-2">
              {price} <span>$</span>
            </h2>
          </div>

          <div className="flex py-5 border-b-2 border-gray-200" id="de2">
            <div className="mr-12">
              <p className="text-xl">Size</p>
              <div className="flex flex-wrap">
                {product.size.map((s, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 mx-0.5 px-3 py-2 btn"
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xl">Color</p>
              <div className="flex">
                {product.color.map((c, index) => (
                  <div
                    key={index}
                    className="border-3 btn border-gray-200 mx-0.5 w-9 h-9 rounded-full"
                    style={{ backgroundColor: c.toLowerCase() }}
                  ></div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center my-5" id="de3">
            <div className="flex items-center mr-4" id="counter">
              <div
                onClick={btnPlus}
                className="btn flex items-center justify-center text-xl w-10 h-8 border rounded-sm bg-gray-100 cursor-pointer"
              >
                +
              </div>
              <div className="text-xl w-12 h-10 flex justify-center items-center font-medium rounded-sm mx-2 bg-gray-200">
                {count}
              </div>
              <div
                onClick={btnMinus}
                className="btn flex justify-center items-center text-xl w-10 h-8 border rounded-sm bg-gray-100 cursor-pointer"
              >
                -
              </div>
            </div>

            <div className="ml-10">
              <button
                onClick={() => addBtnDetails(product)}
                className="btn w-22 bg-black text-white hover:bg-gray-700"
              >
                Add
              </button>
            </div>
          </div>
          <div
            onClick={() => addFevorite(product)}
            id="love"
            className="w-10 my-1.5 shadow-sm h-10 flex justify-center items-center rounded-full border-2 border-gray-300 hover:bg-gray-300 duration-200"
          >
            {favClicked ? <FaHeart></FaHeart> : <FaRegHeart></FaRegHeart>}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
