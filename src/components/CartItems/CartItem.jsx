import React from "react";
import "./CartItem.css";
import remove_icon from "../assets/cart_cross_icon.png";
import { ShopContext } from "../../context/ShopContext";

const CartItem = () => {
  const { getTotalCartAmount,all_product, cartItems, removeFromCart } =
    React.useContext(ShopContext);

  return (
    <div className="cartitems">
      {/* Table Headers */}
      <div className="cartitems-format-main">
        <p>Product</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
{all_product.map(({ id, name, new_price, old_price, image }) => {
  const quantity = cartItems[id];  // Use product id here
  if (quantity > 0) {
    return (
      <div className="cartitems-format cartitems-format-main" key={id}>
        <img src={image} alt={name} className="cart-item-img" />
        <p>{name}</p>
        <p>₹{new_price}</p>
        <p className="cartitems-quantity">{quantity}</p>
        <p>₹{new_price * quantity}</p>
        <img
          src={remove_icon}
          alt="remove"
          style={{ width: "25px", height: "25px", cursor: "pointer" }}
          onClick={() => removeFromCart(id)}
        />
      </div>
    );
  }
  return null;
})}


    <div className="cartitems-down">
      <div className="cartitems-total">
        <h1>Cart Total</h1>
        <div>
          <div className="cartitems-total-item">
            <p>Subtotal</p>
            <p>{getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cartitems-total-item">
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>
       <hr />
 <div className="cartitems-total-item">
              <h3>Total</h3>
              <h3>${getTotalCartAmount()}</h3>
            </div>
        </div>
        <button>Proceed to Checkout</button>
      </div>
      <div className="cartitems-promocode">
        <p>If you have a promo code, enter it here:</p>
        <div className="cartitems-promobox">
        <input type="text" placeholder="Promo code" />
        <button>Apply</button>
        </div>
      </div>
    </div>
    </div>
  );
};

export default CartItem;
