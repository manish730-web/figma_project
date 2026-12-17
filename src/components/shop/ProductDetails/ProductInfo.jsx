import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ProductInfo({ product, addToCart, addToCompare }) {
const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert("Product added to cart!");
  };

  return (
    <div className="product-info">

      <h2>{product.title}</h2>

      <h4 className="product-price">
        ${product.price.toFixed(2)}
      </h4>

      <div className="product-rating">
        ⭐ {product.rating}
        <span> | {product.reviews?.length || 0} Customer Reviews</span>
      </div>

      <p className="product-description">
        {product.description}
      </p>

      {/* Size */}
      <div className="product-option">
        <p>Size</p>

        {["L", "XL", "XS"].map((item) => (
          <button key={item}>
            {item}
          </button>
        ))}
      </div>

      {/* Color */}
      <div className="product-option">
        <p>Color</p>

        {["#816DFA", "#000000", "#B88E2F"].map((item) => (
          <button
            key={item}
            className="color-button"
            style={{ backgroundColor: item }}
          />
        ))}
      </div>

      {/* Quantity and Cart */}
      <div className="product-actions">

        <div className="quantity-box">

          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
          >
            -
          </button>

          <span>{quantity}</span>

          <button
            disabled={quantity >= product.stock}
            onClick={() => setQuantity(quantity + 1)}
          >
            +
          </button>

        </div>

        <button
          className="add-cart-btn"
          onClick={handleAddToCart}
        >
          Add To Cart
        </button>

        <button className="compare-btn" onClick={() => {
           if (!product) return;
          addToCompare(product);
          navigate("/compare");
        }}>
          + Compare
        </button>

      </div>

      <hr />

      {/* Product Information */}
      <div className="product-meta">

        <p>SKU : {product.sku}</p>
        <p>Category : {product.category}</p>
        <p>Brand : {product.brand || "Furniro"}</p>
        <p>Stock : {product.stock}</p>

      </div>

    </div>
  );
}

export default ProductInfo;