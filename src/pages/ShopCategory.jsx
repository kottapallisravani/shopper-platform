import React from "react";
import './CSS/ShopCategory.css';
import { ShopContext } from "../context/ShopContext";
import dropdown_icon from '../components/assets/dropdown_icon.png';
import Item from "../components/items/item";
import all_product from "../components/assets/all_product";
const ShopCategory = (props) => {
  const { all_product } = React.useContext(ShopContext);

  const filteredProducts = all_product.filter(product => product.category === props.category);

  return (
    <div className="shop-category">
      <img  className="shopcategory-banner" src={props.banner} alt={props.category}  />

      <div className="shopcategory-indexSort">
        <p>
          <span>Showing 1-{filteredProducts.length}</span> out of {all_product.length} products
        </p>
        <div className="shopcategory-sort">
          Sort by <img src={dropdown_icon} alt="Sort by" />
        </div>
      </div>

      <div className="shopcategory-products">
        {filteredProducts.map((product, i) => (
          <Item
            key={i}
            id={product.id}
            image={product.image}
            name={product.name}
            new_price={product.new_price}
            old_price={product.old_price}
          />
        ))}
      </div>
      <div className="shopcategory-loadmore">Explore More</div>
    </div>
  );
};

export default ShopCategory;
