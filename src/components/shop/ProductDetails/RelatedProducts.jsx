import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./RelatedProducts.css";

function RelatedProducts({ currentProductId }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://dummyjson.com/products/category/furniture?limit=100"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        const related = data.products
          .filter((item) => item.id !== Number(currentProductId))
          .slice(0, 4);

        setProducts(related);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [currentProductId]);

  if (loading) {
    return <p className="text-center py-4">Loading related products...</p>;
  }

  return (
    <section className="related-products-section">

      <h2>Related Products</h2>

      <div className="container">
        <div className="row">

          {products.map((product) => (
            <div className="col-lg-3 col-md-6 col-12 mb-4" key={product.id}>

              <div className="related-product-card">

                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                  />
                </Link>

                <div className="related-product-info">

                  <h5>
                    <Link to={`/product/${product.id}`}>
                      {product.title}
                    </Link>
                  </h5>

                  <p>{product.category}</p>

                  <h6>${product.price.toFixed(2)}</h6>

                  <Link
                    to={`/product/${product.id}`}
                    className="related-view-btn"
                  >
                    View Product
                  </Link>

                </div>

              </div>

            </div>
          ))}

        </div>
      </div>

    </section>
  );
}

export default RelatedProducts;