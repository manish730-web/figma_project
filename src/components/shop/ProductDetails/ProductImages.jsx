import { useState, useEffect } from "react";

function ProductImages({ images, title, thumbnail }) {

  const [selectedImage, setSelectedImage] = useState("");

  const productImages = images?.length
    ? images
    : thumbnail
      ? [thumbnail]
      : [];

  useEffect(() => {
    setSelectedImage(productImages[0] || "");
  }, [images, thumbnail]);

  return (
    <div className="product-gallery">

      {/* Main Image */}
      <div className="main-product-image">

        {selectedImage ? (
          <img src={selectedImage} alt={title} />
        ) : (
          <p>No image available</p>
        )}

      </div>

      {/* Thumbnail Images */}
      <div className="thumbnail-images">

        {productImages.map((image, index) => (

          <img
            key={index}
            src={image}
            alt={`${title} ${index + 1}`}
            onClick={() => setSelectedImage(image)}
            className={selectedImage === image ? "active" : ""}
          />

        ))}

      </div>

    </div>
  );
}

export default ProductImages;