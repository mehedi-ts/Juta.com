import { Children, createContext, useState } from "react";

const CartContext = createContext();
const CreateContextProvider = ({ children }) => {
  const [carts, setCarts] = useState([]);
  const [favorite, setFevorite] = useState([]);

  return (
    <CartContext.Provider value={{ carts, setCarts, favorite, setFevorite }}>
      {children}
    </CartContext.Provider>
  );
};
export { CartContext, CreateContextProvider };
