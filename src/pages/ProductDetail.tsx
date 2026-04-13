import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { Details } from '../model/product';
import {useProducts} from '../hooks/useProducts';
import Breadcrumb from '../components/Breadcrumb';

function ProductDetail() {
  const { productName } = useParams<{ productName: string }>();
  const { findByTitle, isLoading: productsLoading } = useProducts();
  const [detail, setDetail] = useState<Details | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (productsLoading) return; 

    if (!productName) {
      setDetail(null);
      return;
    }

    try {
      const found = findByTitle(productName);
      if (!found) {
        setError('Product not found');
        return;
      }
      setDetail(found);
    } catch (e) {
      setError('Failed to load product');
    }
  }, [productsLoading, productName]); // remove findByTitle from deps

  if (productsLoading) return <div>Loading product...</div>;
  if (error) return <div>{error}</div>;
  if (!detail) return <div>Product not found</div>;
  return (
    <>
    <Breadcrumb />
    <div className="card">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="bg-200 p-4">
          {detail.images && <img src={detail.images[0]} alt={detail.title}  />}
        </div>
        <div className="bg-200 p-4 ">
          <h2 className="text-2xl font-bold">{detail.title}</h2>
          <p>{detail.description}</p> 
          <p className="text-lg font-medium">${detail.price}</p></div>
      </div>   
      
    </div>
    </>
  );
}

export default ProductDetail;