import React from "react";

export const Header = () => {
  return (
    <div className="header">
      <h1>Product Catalog</h1>
      <nav className="nav">
        <ul>
          {" "}
          <li>
            <a href="">Home</a>
          </li>
          <li>
            <a href="">About</a>
          </li>
          <li>
            <a href="">Contact</a>
          </li>
        </ul>
      </nav>
    </div>
  );
};
