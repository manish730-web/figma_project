import { useEffect, useState, } from "react";
import "./Compare.css";
import Benefits from "./Benefits/Benefits";
import comparebg from "../../../assets/Gallery/shopbg.jpg";

function Compare({ compareItems, addToCart, removeFromCompare, addToCompare}) {

    const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState("");

  // Fetch furniture products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://dummyjson.com/products/category/furniture?limit=100"
        );

        const data = await response.json();
        setProducts(data.products || []);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);


  // Add product to comparison
 const handleAddProduct = () => {
  if (!selectedProduct) {
    alert("Please select a product!");
    return;
  }

  const product = products.find(
    (item) => item.id === Number(selectedProduct)
  );

  if (!product) return;

  addToCompare(product);
  setSelectedProduct("");
};

  const getImage = (product) =>
    product.thumbnail || product.images?.[0];

  const getValue = (product, key) => {
    if (key === "dimensions") {
      const dimensions = product.dimensions;

      if (!dimensions) return "Not available";

      return `${dimensions.width} × ${dimensions.height} × ${dimensions.depth}`;
    }

    return product[key] ?? "Not available";
  };

  const specifications = [
    { title: "General", rows: [
      ["Brand", "brand"],
      ["Category", "category"],
      ["SKU", "sku"],
      ["Availability", "availabilityStatus"],
    ]},
    { title: "Product", rows: [
      ["Price", "price"],
      ["Rating", "rating"],
      ["Weight", "weight"],
      ["Dimensions", "dimensions"],
    ]},
    { title: "Information", rows: [
      ["Warranty", "warrantyInformation"],
      ["Shipping", "shippingInformation"],
      ["Return Policy", "returnPolicy"],
    ]},
  ];

  return (
    <div className="compare-page">

      {/* Banner */}
      <section className="compare-banner">
        <img src={comparebg}
                alt="Furniro showroom"
                className="page-banner-img"
              />
               <div className="page-banner-scrim"></div>
        
        <h1>Product Comparison</h1>

        <p>
          Home <span> &gt; </span> Comparison
        </p>
      </section>

      {/* Comparison Section */}
      <section className="container compare-container">

        <div className="row mb-5">

          <div className="col-lg-4">
            <h3>Go to Product Comparison</h3>
            <p>Compare your favourite furniture products.</p>
          </div>

          <div className="col-lg-8">
            <div className="compare-products">

              {compareItems.map((product) => (
                <div className="compare-product-card" key={product.id}>

                  <button
                    className="remove-compare"
                    onClick={() => removeFromCompare(product.id)}
                  >
                    ×
                  </button>

                  <img
                    src={getImage(product)}
                    alt={product.title}
                  />

                  <h5>{product.title}</h5>

                  <h6>${product.price}</h6>

                  <p>⭐ {product.rating}</p>

                </div>
              ))}

              {/* Add Product */}
              <div className="add-compare-card">

                <h5>Add A Product</h5>

                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                >
                  <option value="">Choose a product</option>

                  {products.map((product) => (
                    <option
                      key={product.id}
                      value={product.id}
                      disabled={compareItems.some(
                        (item) => item.id === product.id
                      )}
                    >
                      {product.title}
                    </option>
                  ))}
                </select>

                <button onClick={handleAddProduct}>
                  Add Product
                </button>

              </div>

            </div>
          </div>

        </div>

        {/* Specifications */}
        {compareItems.length > 0 ? (
          <div className="comparison-table-wrapper">

            <h2>Product Comparison</h2>

            {specifications.map((group) => (
              <div className="spec-group" key={group.title}>

                <h3>{group.title}</h3>

                {group.rows.map(([label, key]) => (
                  <div className="spec-row" key={key}>

                    <div className="spec-label">
                      {label}
                    </div>

                    {compareItems.map((product) => (
                      <div className="spec-value" key={product.id}>
                        {getValue(product, key)}
                      </div>
                    ))}

                  </div>
                ))}

              </div>
            ))}

            {/* Add To Cart */}
            <div className="compare-cart-row">

              <div className="spec-label">
                Add To Cart
              </div>

              {compareItems.map((product) => (
                <div className="spec-value" key={product.id}>

                  <button
                    className="compare-cart-btn"
                    onClick={() => addToCart(product, 1)}
                  >
                    Add To Cart
                  </button>

                </div>
              ))}

            </div>

          </div>
        ) : (
          <div className="empty-compare">
            <h3>No products to compare</h3>
            <p>Add products using the Compare button on a product page.</p>
          </div>
        )}
      </section>
<Benefits/>


    </div>
  );
}

export default Compare;