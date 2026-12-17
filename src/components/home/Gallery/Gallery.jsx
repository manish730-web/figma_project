import React from "react";
import "./Gallery.css";

// Import Gallery Images
import img1 from "../../../assets/Gallery/image1.png";
import img2 from "../../../assets/Gallery/image2.png";
import img3 from "../../../assets/Gallery/image3.png";
import img4 from "../../../assets/Gallery/image4.png";
import img5 from "../../../assets/Gallery/image5.png";
import img6 from "../../../assets/Gallery/image6.png";
import img7 from "../../../assets/Gallery/image7.png";
import img8 from "../../../assets/Gallery/image8.png";

function Gallery() {

  const galleryImages = [
    img1, img2, img3, img4,
    img5, img6, img7, img8
  ];

  return (
    <section className="funiro-gallery-section">

      <div className="gallery-heading text-center">
        <p>Share your setup with</p>
        <h2>#FuniroFurniture</h2>
      </div>

      <div className="funiro-gallery-grid">

        {galleryImages.map((image, index) => (
          <div className={`gallery-item gallery-item-${index + 1}`} key={index}>
            <img src={image} alt="Furniture" />
          </div>
        ))}

      </div>

    </section>
  );
}

export default Gallery;