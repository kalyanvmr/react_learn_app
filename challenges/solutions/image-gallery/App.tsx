import styles from "./style.module.css";
import { useState } from "react";

import { images } from "./data.js";
function ImageGallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleClick = (image: string) => {
    setSelectedImage(image);
  };

  return (
    <div className={styles["image-gallery-container"]}>
      <p className={styles["gallery-para"]}>Click on an image!</p>
      <div className={styles["image-container"]}>
        {images.map((image, index) => (
          <div
            key={index}
            className={styles["image-wrapper"]}
            onClick={() => handleClick(image)}
          >
            <img
              src={image}
              alt={`Image ${index + 1}`}
              className={styles["gallery-image"]}
            />
          </div>
        ))}
      </div>
      {selectedImage && (
        <div className={styles["selected-image"]}>
          <h2 className={styles["selected-heading"]}>Selected Image</h2>
          <img
            src={selectedImage}
            alt="Selected"
            className={styles["selected-img"]}
          />
        </div>
      )}
    </div>
  );
}

export default ImageGallery;
