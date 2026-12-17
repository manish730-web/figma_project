import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import ProductImages from "./ProductImages";
import ProductInfo from "./ProductInfo";
import ProductTabs from "./ProductTabs";
import "./ProductDetails.css";
import RelatedProducts from "./RelatedProducts";

function ProductDetails({ addToCart,addToCompare }) {
  const { id } = useParams();
  

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();
        setProduct(data);

      } catch (error) {
        console.log(error);
        setProduct(null);

      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <h3 className="text-center py-5">Loading...</h3>;
  }

  if (!product) {
    return <h3 className="text-center py-5">Product not found</h3>;
  }

  return (
    <main className="product-details-page">

      {/* Breadcrumb */}
      <div className="product-breadcrumb">
        <span>Home</span>
        <span>/</span>
        <span>Shop</span>
        <span>/</span>
        <strong>{product.title}</strong>
      </div>

      {/* Product Section */}
      <div className="container py-5">
        <div className="row">

          <div className="col-lg-6">
            <ProductImages images={product.images} title={product.title} 
             thumbnail={product.thumbnail}/>
          </div>

          <div className="col-lg-6">
            <ProductInfo
              product={product}
              addToCart={addToCart}
              addToCompare={addToCompare}
            />
          </div>

        </div>
      </div>
            <ProductTabs product={product} />
            <RelatedProducts currentProductId={product.id}/>

    </main>
  );
}

export default ProductDetails;