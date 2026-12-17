import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import "./Products.css";

function Products({addToCart,addToCompare}) {
  const [products, setProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(8);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Furniture Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://dummyjson.com/products/category/furniture"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        setProducts(data.products || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Show More Products
  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 8);
  };

  return (
    <section className="products-section">
      <div className="container">

        {/* Section Heading */}
        <div className="products-heading text-center">
          <h2>Our Products</h2>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-warning" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading products...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="alert alert-danger text-center">
            {error}
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && (
          <>
            <div className="row g-4">

              {products.slice(0, visibleCount).map((product) => (
                <div
                  className="col-xl-3 col-lg-4 col-md-6 col-sm-6"
                  key={product.id}
                >
                  <ProductCard product={product} addToCart={addToCart} addToCompare={addToCompare}/>
                </div>
              ))}

            </div>

            {/* Show More Button */}
            <div className="products-show-more text-center">
              {visibleCount < products.length && (
                <button
                  className="show-more-btn"
                  onClick={handleShowMore}
                >
                  Show More
                </button>
              )}
            </div>

            {products.length === 0 && (
              <p className="text-center">No products found.</p>
            )}
          </>
        )}

      </div>
    </section>
  );
}

export default Products;