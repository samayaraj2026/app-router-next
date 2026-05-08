'use client'
import React, { useEffect, useState, use } from 'react'; 
import BackButton from '@/app/components/Button';
import { getProducts } from '../page';

export default function ProductPage({ params }) {

  const { id } = use(params); 
  
  const [products, setProducts] = useState([]);
  console.log("products", products);
  

  const product = products.find((item) => item.id === Number(id));

  useEffect(() => {
    getProducts().then((data) => setProducts(data));
  }, []);

  return (
    <>
      <BackButton />
      <div className="flex justify-center">
        <div className="flex border-2 rounded-xl px-5 py-5 shadow-lg">

          <img src={product?.thumbnail} width={200} alt={product?.brand} />
          <div className="w-[500px]">
            <h1><strong>Product detail:</strong></h1>
            <h2><strong>Product ID : </strong>{id}</h2>
            <p><strong>Name:</strong> {product?.title}</p>
            <p><strong>Price: </strong>{product?.price}</p>
            <p><strong>Description:</strong> {product?.description}</p>
          </div>
        </div>
      </div>
    </>
  );
}
