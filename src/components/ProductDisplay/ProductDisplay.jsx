import React from "react";
import './ProductDisplay.css';
import star_icon from '../assets/star_icon.png';
import star_dull_icon from '../assets/star_dull_icon.png';
import Item from "../items/item";
import { useContext } from "react";
import { ShopContext } from "../../context/ShopContext";
const ProductDisplay = (props) => {
  const { product } = props;
  const { addToCart, removeFromCart } = useContext(ShopContext);
  return (
    <div className="productdisplay">
     <div className="productdisplay-left">
        <div className="productdisplay-img-list">
            <img src={product.image} alt={product.name} />
            <img src={product.image} alt={product.name} />
            <img src={product.image} alt={product.name} />
            <img src={product.image} alt={product.name} />

        </div>
        <div className="productdisplay-img">
            <img className="productdisplay-main-img" src={product.image} alt={product.name} />
        </div>
     </div>
     <div className="productdisplay-right">
  <h1>{product.name}</h1>
  
  {/* ✅ fixed class name */}
  <div className="productdisplay-right-star">
    <img src={star_icon} alt="" />
    <img src={star_icon} alt="" />
    <img src={star_icon} alt="" />
    <img src={star_icon} alt="" />
    <img src={star_dull_icon} alt="" />
    <p>(122)</p>
  </div>

  <div className="productdisplay-right-prices">
    <div className="productdisplay-right-price-old">{product.old_price}</div>
    <div className="productdisplay-right-price-new">{product.new_price}</div>
  </div>

  <div className="productdisplay-right-description">
    A lightweight knitted sweater with a round neck and long sleeves. Featuring a regular fit, ribbed trims and a soft touch fabric.
  </div>

  <div className="productdisplay-right-size">
    <h3>Select Size</h3> {/* ✅ changed from h1 */}
    <div className="productdisplay-right-size-options">
      <button>S</button>
      <button>M</button>
      <button>L</button>
      <button>XL</button>
      <button>XXL</button>
    </div>
  </div>

  <button onClick={() => addToCart(product.id)}>Add to Cart</button>

  <p className="productdisplay-right-category"><span>Category: </span>Women, T-shirt, Crop Top</p>
  <p className="productdisplay-right-category"><span>Tags: </span>Modern, Latest</p>
</div>

    </div>
  );
};

export default ProductDisplay;
