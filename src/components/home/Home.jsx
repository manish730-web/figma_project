import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import BrowseRange from "./BrowseRange/BrowseRange";
import Products from "./Products/Products";
import Inspirations from "./Inspirations/Inspirations";
import Gallery from "./Gallery/Gallery";

function Home({addToCart,addToCompare}) {
  return (
    <main className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row justify-content-end align-items-center">

            <div className="col-lg-6 col-md-">
              <div className="hero-content">

                <span className="hero-subtitle">
                  New Arrival
                </span>

                <h1>
                  Discover Our <br />
                  New Collection
                </h1>

                <p>
                  Discover beautiful furniture designed to bring
                  comfort, elegance and style to your home.
                </p>

                <Link to="/shop" className="hero-button">
                  BUY NOW
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
       <BrowseRange/>
       <Products addToCart={addToCart} addToCompare={addToCompare}/>
       <Inspirations/>
       <Gallery/>

    </main>
  );
}

export default Home;