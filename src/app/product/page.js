'use client'
import ProductCard from "../components/ProductCard";
import { useState, useEffect } from "react";
import Error from "./error";

export async function getProducts() {
  try {
    const response = await fetch("https://dummyjson.com/products");
    const data = await response.json();
    return data.products;
  }
  catch(error){
    <Error/>
  }
}
console.log("getProducts", getProducts());

export default function ProductList() {
  const [products, setProducts] = useState([]);


  useEffect(() => {
    getProducts().then((data) => setProducts(data));
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-center font-semibold text-2xl mt-5 mb-6">Product list</h1>
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
        {products.map((product) => (

          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}






