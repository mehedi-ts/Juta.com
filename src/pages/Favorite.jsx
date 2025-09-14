import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { IoMdClose } from "react-icons/io";

const Favorite = () => {
  const [clicked, setClicked] = useState(true);
  const { favorite, setFevorite } = useContext(CartContext);
  const hendelClicked = (data) => {
    setClicked(!clicked);
    setFevorite(favorite.filter((item) => item.id !== data.id));
  };
  return (
    <div className="my-3">
      <h1 className="text-2xl font-medium">
        Product you like-{favorite.length}
      </h1>
      <div>
        {favorite.map((p) => (
          <div className=" border flex items-center justify-between md:w-[50%] mx-auto my-4 px-1 py-0.5 rounded-xl">
            <div id="main" className="flex gap-6 w-[80%]">
              <div id="img" className="md:w-[24%] w-[35%]">
                <img src={p.image} alt="" />
              </div>
              <div id="content">
                <h2 className="md:text-2xl">{p.name}</h2>
                <p className="md:text-xl text-base text-gray-600">
                  {p.category}
                </p>
                <p className="md:text-xl font-medium ">$ {p.price}</p>
              </div>
            </div>
            <div
              onClick={() => hendelClicked(p)}
              id="icon "
              className="text-3xl mr-4 flex items-start justify-end  "
            >
              <IoMdClose></IoMdClose>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorite;
