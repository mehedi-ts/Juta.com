import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Product = ({ data }) => {
  const { description, id, image, name } = data;
  return (
    <div className="card bg-base-100 md:w-96 shadow-sm">
      <Link to={`/products/${id}`}>
        <figure className="w-[100%]">
          <img className="w-[100%] h-[288px]" src={image} alt="Shoes" />
        </figure>
      </Link>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p>
          {description}
          {"  "}
          <Link to={`/products/${id}`}>
            {" "}
            <span className="text-red-400 hover:underline cursor-pointer">
              Detaais
            </span>
          </Link>
        </p>
        <div className="card-actions justify-end">
          <button className="btn btn-primary">Add To Cart</button>
        </div>
      </div>
    </div>
  );
};

export default Product;
