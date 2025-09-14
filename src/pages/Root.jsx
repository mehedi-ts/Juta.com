import React from "react";
import Nav from "../component/Nav";
import { Outlet } from "react-router-dom";
import Footer from "../component/Footer";

const Root = () => {
  return (
    <div className="mx-1">
      <Nav></Nav>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default Root;
