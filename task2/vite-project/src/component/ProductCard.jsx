import React from "react";

const ProductCard = ({ product }) => {
  let { image, name, description } = product;
  console.log(product);

  return (
    <div>
      <div className="card">
        <img className="image" src={image} alt="product image" />
        <h2>{name}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default ProductCard;
