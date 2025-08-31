import React from "react";
import './DescriptionBox.css';
const DescriptionBox = (props) => {
  const { description } = props;

  return (
    <div className="descriptionbox">
        <div className="descriptionbox-navigator">
            <div className="descriptionbox-nav-box">Description</div>
            <div className="descriptionbox-nav-box fade">Reviews(122)</div>
        </div>
        <div className="descriptionbox-description">
            <p>An e-commerce website is an online platform where buyers and sellers can interact and conduct transactions. It typically features a catalog of products or services, shopping cart functionality, and secure payment processing.E-commerce website gaining popularity due to its convenience and accessibility.</p>
        </div>
    </div>
  );
};

export default DescriptionBox;
