import { useState } from "react";
import "./ProductTabs.css";

function ProductTabs({ product }) {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <section className="product-tabs-section">

      {/* Tab Navigation */}
      <div className="product-tabs">

        <button
          className={activeTab === "description" ? "active" : ""}
          onClick={() => setActiveTab("description")}
        >
          Description
        </button>

        <button
          className={activeTab === "information" ? "active" : ""}
          onClick={() => setActiveTab("information")}
        >
          Additional Information
        </button>

        <button
          className={activeTab === "reviews" ? "active" : ""}
          onClick={() => setActiveTab("reviews")}
        >
          Reviews ({product.reviews?.length || 0})
        </button>

      </div>

      {/* Tab Content */}
      <div className="product-tab-content">

        {activeTab === "description" && (
          <div>
            <h4>Description</h4>
            <p>{product.description}</p>
          </div>
        )}

        {activeTab === "information" && (
          <div>
            <h4>Additional Information</h4>

            <p>Brand: {product.brand || "Furniro"}</p>
            <p>Category: {product.category}</p>
            <p>SKU: {product.sku}</p>
            <p>Weight: {product.weight} kg</p>
            <p>Stock: {product.stock}</p>
          </div>
        )}

        {activeTab === "reviews" && (
          <div>
            <h4>Customer Reviews</h4>

            {product.reviews?.length > 0 ? (
              product.reviews.map((review, index) => (
                <div className="customer-review" key={index}>
                  <strong>{review.reviewerName}</strong>
                  <p>⭐ {review.rating}/5</p>
                  <p>{review.comment}</p>
                </div>
              ))
            ) : (
              <p>No reviews available for this product.</p>
            )}

          </div>
        )}

      </div>

    </section>
  );
}

export default ProductTabs;