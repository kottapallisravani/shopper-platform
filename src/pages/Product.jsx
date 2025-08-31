import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext.jsx";
import { useParams } from "react-router-dom";
import BreadCrumb from "../components/BreadCrums/BreadCrum";
import ProductDisplay from "../components/ProductDisplay/ProductDisplay";
import DescriptionBox from "../components/DescriptionBox/DescriptionBox.jsx";
import RelatedProducts from "../components/RelatedProducts/RelatedProducts.jsx";

const Product = () => {
  const { all_product } = useContext(ShopContext);
  const { productId } = useParams(); // ✅ lowercase "p"
  console.log("ProductId from URL:", productId);

  const product = all_product.find(
    (prod) => prod.id === parseInt(productId)
  );

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div>
      <BreadCrumb product={product} />
      <ProductDisplay product={product} />
      <DescriptionBox  />
      <RelatedProducts />
    </div>
  );
};

export default Product;
