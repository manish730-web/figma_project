import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaFilter,
  FaTh,
  FaList,
  FaShareAlt,
  FaExchangeAlt,
  FaHeart,
} from "react-icons/fa";

import "./Shop.css";
import Benefits from "./Compare/Benefits/Benefits";

const API_URL = "https://dummyjson.com/products/category/furniture?limit=100";

function Shop({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [viewMode, setViewMode] = useState("grid");
  const [showCount, setShowCount] = useState(16);
  const [sortBy, setSortBy] = useState("default");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);

  // Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Unable to fetch products");
        }

        const data = await response.json();

        setProducts(data.products || []);
      } catch (err) {
        setError("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Get Categories
  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(products.map((product) => product.category)),
    ];
  }, [products]);

  // Filter and Sort
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (categoryFilter !== "All") {
      result = result.filter(
        (product) => product.category === categoryFilter
      );
    }

    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sortBy === "name") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [products, categoryFilter, sortBy]);

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / showCount)
  );

  const safePage = Math.min(page, totalPages);

  const startIndex = (safePage - 1) * showCount;

  const visibleProducts = filteredProducts.slice(
    startIndex,
    startIndex + showCount
  );

  const startResult = filteredProducts.length ? startIndex + 1 : 0;

  const endResult = Math.min(
    startIndex + showCount,
    filteredProducts.length
  );

  // Currency
  const formatPrice = (price) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(price);

  return (
    <div className="shop-page">

      {/* SHOP BANNER */}
      <section className="shop-banner">
        <div className="shop-banner-content">
          <h1>Shop</h1>

          <div className="shop-breadcrumb">
            <Link to="/">Home</Link>
            <span> &gt; </span>
            <span>Shop</span>
          </div>
        </div>
      </section>

      {/* FILTER TOOLBAR */}
      <section className="shop-filter-bar">
        <div className="container">

          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">

            <div className="d-flex align-items-center flex-wrap gap-3">

              <button
                className="shop-filter-button"
                onClick={() => setShowFilters(!showFilters)}
              >
                <FaFilter />
                Filter
              </button>

              <button
                className={`shop-view-button ${
                  viewMode === "grid" ? "selected" : ""
                }`}
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
              >
                <FaTh />
              </button>

              <button
                className={`shop-view-button ${
                  viewMode === "list" ? "selected" : ""
                }`}
                onClick={() => setViewMode("list")}
                aria-label="List view"
              >
                <FaList />
              </button>

              <span className="shop-results">
                Showing {startResult}–{endResult} of{" "}
                {filteredProducts.length} results
              </span>

            </div>

            <div className="d-flex align-items-center flex-wrap gap-3">

              <div className="shop-select-group">
                <label htmlFor="show-count">Show</label>

                <select
                  id="show-count"
                  value={showCount}
                  onChange={(e) => {
                    setShowCount(Number(e.target.value));
                    setPage(1);
                  }}
                >
                  <option value={8}>8</option>
                  <option value={16}>16</option>
                  <option value={32}>32</option>
                </select>
              </div>

              <div className="shop-select-group">
                <label htmlFor="sort-products">Sort by</label>

                <select
                  id="sort-products"
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="default">Default</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name">Name: A–Z</option>
                </select>
              </div>

            </div>
          </div>

          {/* CATEGORY FILTER */}
          {showFilters && (
            <div className="shop-category-filter">

              <h6>Categories</h6>

              {categories.map((category) => (
                <button
                  key={category}
                  className={
                    categoryFilter === category
                      ? "category-btn active"
                      : "category-btn"
                  }
                  onClick={() => {
                    setCategoryFilter(category);
                    setPage(1);
                  }}
                >
                  {category}
                </button>
              ))}

            </div>
          )}

        </div>
      </section>

      {/* PRODUCTS */}
      <section className="shop-products-section container">

        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-warning"></div>
            <p className="mt-3">Loading products...</p>
          </div>
        )}

        {error && (
          <div className="alert alert-danger text-center">
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            <div className={`row g-4 ${
              viewMode === "list" ? "shop-list-view" : ""
            }`}>

              {visibleProducts.map((product) => {
                const discountedPrice =
                  product.price *
                  (1 - product.discountPercentage / 100);

                return (
                  <div
                    className={
                      viewMode === "grid"
                        ? "col-12 col-sm-6 col-lg-3"
                        : "col-12"
                    }
                    key={product.id}
                  >

                    <article className="shop-product-card">

                      <div className="shop-product-image">
<Link to={`/product/${product.id}`}>
                        <img
                          src={product.thumbnail}
                          alt={product.title}
                          loading="lazy"
                        />
                         </Link>

                        {product.discountPercentage > 0 && (
                          <span className="shop-product-badge badge-sale">
                            -{Math.round(product.discountPercentage)}%
                          </span>
                        )}

                        <div className="shop-product-overlay">

                          <button
                            className="shop-add-cart"
                            onClick={() => addToCart(product)}
                          >
                            Add to cart
                          </button>

                          <div className="shop-product-actions">
                            <button aria-label="Share">
                              <FaShareAlt /> Share
                            </button>

                            <Link aria-label="Compare" to="/compare"
                            >
                              <FaExchangeAlt /> Compare
                            </Link >

                            <button aria-label="Like">
                              <FaHeart /> Like
                            </button>
                          </div>

                        </div>

                      </div>

                      <div className="shop-product-info">

                        <h3>
  <Link to={`/product/${product.id}`}
    className="shop-product-title-link"
  >
    {product.title}
  </Link>
</h3>

                        <p>{product.description}</p>

                        <div className="shop-product-prices">

                          <strong>
                            {formatPrice(discountedPrice)}
                          </strong>

                          <del>
                            {formatPrice(product.price)}
                          </del>

                        </div>

                      </div>

                    </article>

                  </div>
                );
              })}

            </div>

            {filteredProducts.length === 0 && (
              <p className="text-center py-5">
                No products found.
              </p>
            )}

            {/* PAGINATION */}
            {filteredProducts.length > 0 && (
              <div className="shop-pagination">

                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1
                ).map((number) => (
                  <button
                    key={number}
                    className={
                      safePage === number
                        ? "shop-page-btn active"
                        : "shop-page-btn"
                    }
                    onClick={() => {
                      setPage(number);
                      window.scrollTo({
                        top: 0,
                        behavior: "smooth",
                      });
                    }}
                  >
                    {number}
                  </button>
                ))}

                {safePage < totalPages && (
                  <button
                    className="shop-next-btn"
                    onClick={() => setPage(safePage + 1)}
                  >
                    Next
                  </button>
                )}

              </div>
            )}

          </>
        )}

      </section>
<Benefits/>
    </div>
  );
}

export default Shop;