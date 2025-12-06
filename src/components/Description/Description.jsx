import React from "react";
import "./Description.css";

function Description({ description }) {
  return (
    <div className="container">
      <div className="desc-titles">
        <h3 className="desc-title">Product Description</h3>
        <h3 className="desc-title">Reviews (19)</h3>
      </div>
      <p className="desc-texts">
        {description ||
          `The ceramic cylinder planters come with a wooden stand to help elevate your plants off the ground.
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam fringilla augue nec est tristique auctor.
          Donec non est at libero vulputate rutrum. Morbi ornare lectus quis justo gravida semper.`}
      </p>
    </div>
  );
}

export default Description;
