import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext/CartContext";
import Gul from "../../assets/Gul.svg";
import Facebook from "../../assets/Facebook.svg";
import Twitter from "../../assets/Twitter.svg";
import Linkedin from "../../assets/Linkedin.svg";
import Massage from "../../assets/Message.png";
import "./SinglePlant.css";

const SinglePlant = ({ plant }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [rating, setRating] = useState(0);
  const [selectedSize, setSelectedSize] = useState("S");
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    const item = {
      id: plant._id,
      name: plant.name,
      price: plant.price,
      size: selectedSize,
      quantity,
      image: plant.image?.[0] || Gul,
    };
    addToCart(item);
    navigate("/cart");
  };

  const handleRatingClick = (index) => setRating(index + 1);
  const handleSizeClick = (size) => setSelectedSize(size);
  const handleQuantityChange = (type) => {
    if (type === "decrease" && quantity > 1) setQuantity(quantity - 1);
    else if (type === "increase") setQuantity(quantity + 1);
  };

  return (
    <div className="container">
      <div className="single-plant-inner">
        <div className="image-gallery">
          <div className="main-image">
            <img src={plant.image?.[0] || Gul} alt={plant.name} />
          </div>
          <div className="thumbnails">
            {(plant.images || [plant.image?.[0] || Gul]).map((img, idx) => (
              <div className="thumbnails">
                <img key={idx} src={img} className="thumbnail" alt={`Thumbnail ${idx}`} />
                <img key={idx} src={img} className="thumbnail" alt={`Thumbnail ${idx}`} />
                <img key={idx} src={img} className="thumbnail" alt={`Thumbnail ${idx}`} />
                <img key={idx} src={img} className="thumbnail" alt={`Thumbnail ${idx}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="plant-details">
          <h1 className="plant-details-title">{plant.name}</h1>
          <div className="lo">
            <p className="plant-details-price">${plant.price.toFixed(2)}</p>
            <div className="star-rating">
              {[...Array(5)].map((_, idx) => (
                <span
                  key={idx}
                  className={idx < rating ? "star filled" : "star"}
                  onClick={() => handleRatingClick(idx)}
                >
                  ★
                </span>
              ))}
              <span className="review-count">{plant.reviewsCount || 0} Customer Review</span>
            </div>
          </div>

          <strong className="desc-title">Short Description:</strong>
          <p className="description">{plant.shortDescription || "Tavsif mavjud emas"}</p>

          <h1 className="desc-title">Size:</h1>
          <div className="size-selector">
            {["S", "M", "L", "XL"].map((size) => (
              <button
                key={size}
                className={`size-button ${selectedSize === size ? "active" : ""}`}
                onClick={() => handleSizeClick(size)}
              >
                {size}
              </button>
            ))}
          </div>

          <div className="actions">
            <div className="quantity-selector">
              <button className="quantity-button" onClick={() => handleQuantityChange("decrease")}>
                -
              </button>
              <span>{quantity}</span>
              <button className="quantity-button" onClick={() => handleQuantityChange("increase")}>
                +
              </button>
            </div>
            <button className="buy-now">BUY NOW</button>
            <button className="add-to-cart" onClick={handleAddToCart}>
              ADD TO CART
            </button>
            <button className="add-to-cart">♡</button>
          </div>

          <div className="additional-info">
            <p className="info-text">SKU: {plant.sku || "N/A"}</p>
            <p className="info-text">Categories: {plant.categories?.join(", ") || "N/A"}</p>
            <p className="info-text">Tags: {plant.tags?.join(", ") || "N/A"}</p>
            <div className="social-share">
              <span className="social-title">Share this product:</span>
              <img src={Facebook} className="social-icon" alt="Facebook" />
              <img src={Twitter} className="social-icon" alt="Twitter" />
              <img src={Linkedin} className="social-icon" alt="LinkedIn" />
              <img src={Massage} className="social-icon" alt="Message" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SinglePlant;
