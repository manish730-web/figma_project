import React from "react";
import { useNavigate } from "react-router-dom";

import {
  FaShareAlt,
  FaExchangeAlt,
  FaHeart,
} from "react-icons/fa";

function ProductCard({ product, addToCart,addToCompare }) {
  const discount = Math.round(product.discountPercentage || 0);
  const navigate = useNavigate();

const handleCompare = () => {
  addToCompare(product);
  navigate("/compare");
};

  return (
    <div className="product-card">

      {/* Product Image */}
      <div className="product-image-wrapper">

        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-image"
        />

        {/* Discount Badge */}
        {discount > 0 && (
          <span className="product-badge sale-badge">
            -{discount}%
          </span>
        )}

        {/* Hover Overlay */}
        <div className="product-overlay">

          <button className="add-cart-btn" onClick={() => addToCart(product)}>
            Add to cart
          </button>

          <div className="product-actions">

            <button>
              <FaShareAlt />
              Share
            </button>

            <button onClick={handleCompare}>
              <FaExchangeAlt />
              Compare
            </button>

            <button>
              <FaHeart />
              Like
            </button>

          </div>

        </div>

      </div>

      {/* Product Information */}
      <div className="product-info">

        <h3>{product.title}</h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-price">

          <span className="current-price">
            Rp {Number(product.price).toLocaleString("id-ID")}
          </span>

          {discount > 0 && (
            <span className="old-price">
              Rp {Number(product.price / (1 - discount / 100)).toLocaleString("id-ID", {
                maximumFractionDigits: 0,
              })}
            </span>
          )}

        </div>

      </div>

    </div>
  );
}

export default ProductCard;