import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./style.css";
import { ListOfProducts } from "./ListOfProducts";
import { DetailOfProduct } from "./ListOfProducts/DetailOfProduct";
import { CreateProduct } from "./CreateProduct";

const Products: React.FC = () => {
  return (
    <>
      <div className="product">
        <Routes>
          <Route index element={<ListOfProducts />} />
          <Route path=":id" element={<DetailOfProduct />} />
          <Route path="new" element={<CreateProduct />} />
        </Routes>
      </div>
    </>
  );
};

export default Products;
