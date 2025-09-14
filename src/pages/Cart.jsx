import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { IoCloseOutline } from "react-icons/io5";
import { TbMeat } from "react-icons/tb";
import { AiFillQuestionCircle } from "react-icons/ai";
import { FaRegHeart } from "react-icons/fa";
import { RiDeleteBin6Fill } from "react-icons/ri";

const Cart = () => {
  const { carts, setCarts } = useContext(CartContext);

  const handleRemove = (p) => {
    setCarts(carts.filter((item) => p.id !== item.id));
  };
  const handleAdd = (p) => {
    setCarts(
      carts.map((item) =>
        item.id === p.id && item.cnt < 10
          ? { ...item, cnt: item.cnt + 1 }
          : item
      )
    );
  };
  const handleMinus = (p) => {
    setCarts(
      carts.map((item) =>
        item.id === p.id && item.cnt > 1 ? { ...item, cnt: item.cnt - 1 } : item
      )
    );
  };
  const SummaryTotalPrice = carts.reduce(
    (total, item) => total + item.price * item.cnt,
    0
  );
  console.log(SummaryTotalPrice);
  return (
    <div>
      <div
        id="main"
        className=" md:w-10/12  md:mx-auto md:flex md:px-3 md:py-2 mt-4"
      >
        <div id="CartProductDisplay" className=" md:w-[70%] md:mr-5 md:px-5">
          <h1 className="  text-2xl  md:text-4xl font-medium mb-3.5">
            Cart items - {carts.length}
          </h1>
          {carts.map((p) => (
            <div id="cart" className=" border-b-2 border-gray-300 md:py-7 py-4">
              <div id="productD" className="flex items-start">
                <div id="productD-img" className=" w-[70%] md:w-[36%] mr-5">
                  <img src={p.image} alt="" />
                </div>
                <div
                  id="productD-content"
                  className=" w-full flex justify-between flex-col-reverse"
                >
                  <div id="content" className="md-w[60%]  ">
                    <h2 className="md:text-3xl text-xl text-black font-medium">
                      {p.name}
                    </h2>
                    <div
                      id="category"
                      className=" md:text-xl text-base text-gray-600 font-normal"
                    >
                      {p.category}
                    </div>
                    <div
                      id="description"
                      className=" md:text-sm text-[10px] text-gray-600 font-normal"
                    >
                      {p.description}
                    </div>
                  </div>
                  <div id="Price" className=" md:py-2 md:px-3">
                    <span className="text-xl font-medium">
                      $ {p.price * p.cnt}
                    </span>
                  </div>
                </div>
              </div>
              <div id="productBtn" className="md:mt-5 mt-3 flex gap-4">
                <div
                  id="counter"
                  className="flex w-28 h-10 rounded-3xl border-2 shadow-sm border-gray-300 justify-between items-center"
                >
                  <div
                    onClick={
                      p.cnt === 1 ? () => handleRemove(p) : () => handleMinus(p)
                    }
                    id="minus"
                    className=" hover:bg-gray-300 duration-200 text-xl flex justify-center items-center w-10 h-10 rounded-full"
                  >
                    <p className={`${p.cnt === 1 ? "hidden" : " "}`}>-</p>
                    <div className={`${p.cnt === 1 ? " " : "hidden"}`}>
                      <RiDeleteBin6Fill />
                    </div>
                  </div>
                  <div id="count" className="font-medium">
                    {p.cnt}
                  </div>
                  <div
                    onClick={() => handleAdd(p)}
                    id="plus"
                    className="hover:bg-gray-300 text-xl duration-200 flex justify-center items-center w-10 h-10 rounded-full"
                  >
                    +
                  </div>
                </div>
                <div
                  id="love"
                  className="w-10 shadow-sm h-10 flex justify-center items-center rounded-full border-2 border-gray-300 hover:bg-gray-300 duration-200"
                >
                  <FaRegHeart></FaRegHeart>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div
          id="Summery"
          className="  md:w-[30%] px-1 md:px-4 mt-2 md:mt-0 h-fit rounded-sm"
        >
          <div className="border-b-2 border-gray-200">
            <h2 className=" text-2xl  md:text-4xl font-medium mb-3.5">
              Summery
            </h2>
            <div
              id="subTotal"
              className="flex items-center justify-between text-xl text-gray-600 my-4"
            >
              <div className="flex items-center ">
                <p>Subtotal</p>
                <AiFillQuestionCircle></AiFillQuestionCircle>
              </div>
              <div> $ {SummaryTotalPrice}</div>
            </div>
            <div
              id="shiping"
              className="flex items-center justify-between text-xl text-gray-600 my-3"
            >
              <div>
                <p>Estimated Shipping & Handling</p>
              </div>
              <div>
                <p>Free</p>
              </div>
            </div>
            <div
              id="tax"
              className="flex items-center justify-between text-xl text-gray-600 my-3"
            >
              <div className="flex items-center">
                <p>Estimated Tax </p>
                <AiFillQuestionCircle />
              </div>
              <div>
                <p>{"_"}</p>
              </div>
            </div>
          </div>
          <div
            id="total"
            className="flex items-center justify-between text-xl text-gray-600 my-3"
          >
            <div>
              <p>Total</p>
            </div>
            <div>
              <p>$ {SummaryTotalPrice}</p>
            </div>
          </div>

          <button
            id="Chackout"
            className="w-full bg-black text-white rounded-2xl btn my-3 font-normal text-xl hover:bg-gray-800 duration-200"
          >
            Chackout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
