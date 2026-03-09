import React from "react";
import ProductCard from "./ProductCard";

const ProductList = () => {
  const products = [
    {
      id: 1,
      name: "Laptop",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
      description: "A powerful laptop suitable for coding and office work.",
    },
    {
      id: 2,
      name: "Smartphone",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
      description:
        "A modern smartphone with high performance and a great camera.",
    },
    {
      id: 3,
      name: "Headphones",
      image: "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd",
      description: "Wireless headphones with noise cancellation.",
    },
    {
      id: 4,
      name: "Smart Watch",
      image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b",
      description: "Track your health, fitness, and notifications.",
    },
    {
      id: 5,
      name: "Camera",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
      description: "Capture high quality photos and videos.",
    },
    {
      id: 6,
      name: "Gaming Mouse",
      image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7",
      description: "High precision gaming mouse for fast gameplay.",
    },
    {
      id: 7,
      name: "Keyboard",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
      description: "Mechanical keyboard with comfortable typing.",
    },
    {
      id: 8,
      name: "Tablet",
      image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0",
      description: "A lightweight tablet perfect for browsing and reading.",
    },
    {
      id: 9,
      name: "Speaker",
      image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
      description: "Portable Bluetooth speaker with deep bass.",
    },
    {
      id: 10,
      name: "Backpack",
      image: "https://images.unsplash.com/photo-1509762774605-f07235a08f1f",
      description: "Durable backpack for travel and daily use.",
    },
  ];

  return (
    <div className="ProductList">
      {products.map((product) => {
        return <ProductCard key={product.id} product={product} />;
      })}
    </div>
  );
};

export default ProductList;
