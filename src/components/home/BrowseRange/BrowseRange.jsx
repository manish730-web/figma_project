import React from "react";
import "./BrowseRange.css";
import diningImg from "../../../assets/image/dining.png";
import livingImg from "../../../assets/image/living.png";
import bedroomImg from "../../../assets/image/bedroom.png";
const categories = [
  {
    id: 1,
    title: "Dining",
    image: diningImg,
  },
  {
    id: 2,
    title: "Living",
    image: livingImg,
  },
  {
    id: 3,
    title: "Bedroom",
    image: bedroomImg,
  },
];

function BrowseRange() {
  return (
    <section className="browse-range-section">

      <div className="container">

        {/* Section Heading */}
        <div className="browse-heading text-center">
          <h2>Browse The Range</h2>
          <p>
            Discover furniture that perfectly matches your lifestyle.
          </p>
        </div>

        {/* Category Cards */}
        <div className="row browse-category-row">

          {categories.map((category) => (
            <div
              className="col-lg-4 col-md-4 col-sm-12"
              key={category.id}
            >
              <div className="browse-category-card">

                <div className="browse-category-image">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="img-fluid"
                  />
                </div>

                <h3>{category.title}</h3>

              </div>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default BrowseRange;