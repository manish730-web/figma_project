import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import "./Inspirations.css";
import room1 from "../../../assets/image/room1.png";
import room2 from "../../../assets/image/room2.png";
import room3 from "../../../assets/image/room3.png";

// Replace these image paths with your actual room images
const inspirationData = [
  {
    id: 1,
    number: "01",
    category: "Bed Room",
    title: "Inner Peace",
    image: room1,
  },
  {
    id: 2,
    number: "02",
    category: "Living Room",
    title: "Modern Comfort",
    image: room2,
  },
  {
    id: 3,
    number: "03",
    category: "Dining Room",
    title: "Elegant Dining",
    image: room3,
  },
];

function Inspirations() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % inspirationData.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + inspirationData.length) % inspirationData.length
    );
  };

  const activeRoom = inspirationData[activeIndex];

  return (
    <section className="inspiration-section">
      <div className="container-fluid inspiration-container">
        <div className="row align-items-center">

          {/* Left Content */}
          <div className="col-lg-4 col-md-12">
            <div className="inspiration-content">

              <h2>
                50+ Beautiful Rooms
                <br />
                Inspiration
              </h2>

              <p>
                Our designer already made a lot of beautiful
                prototype of rooms that inspire you.
              </p>

              <Link to="/shop" className="inspiration-btn">
                Explore More
              </Link>

            </div>
          </div>

          {/* Right Carousel */}
          <div className="col-lg-8 col-md-12">
            <div className="inspiration-gallery">

              {/* Active Image */}
              <div className="inspiration-main-card">

                <img
                  src={activeRoom.image}
                  alt={activeRoom.title}
                />

                <div className="inspiration-room-info">
                  <span>{activeRoom.number}</span>
                  <span className="room-divider"></span>
                  <span>{activeRoom.category}</span>

                  <h3>{activeRoom.title}</h3>

                  <Link to="/shop" className="room-arrow">
                    <FaArrowRight />
                  </Link>
                </div>

              </div>

              {/* Next Preview Image */}
              <div className="inspiration-preview-card">
                <img
                  src={
                    inspirationData[
                      (activeIndex + 1) % inspirationData.length
                    ].image
                  }
                  alt="Next room inspiration"
                />
              </div>

              {/* Navigation Buttons */}
              <div className="inspiration-controls">

                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous room"
                >
                  <FaChevronLeft />
                </button>

                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next room"
                >
                  <FaChevronRight />
                </button>

              </div>

              {/* Indicators */}
              <div className="inspiration-indicators">
                {inspirationData.map((room, index) => (
                  <button
                    key={room.id}
                    type="button"
                    className={activeIndex === index ? "active" : ""}
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show room ${index + 1}`}
                  />
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Inspirations;