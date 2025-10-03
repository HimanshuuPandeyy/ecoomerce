// import './Women.css';
// import Womenpg from "../../assets/images/Womenpg.avif"
// import Hmpg from "../../assets/images/Hmpg.jpg"
// import Zarapg from "../../assets/images/Zarapg.jpg"
// import Metropg from "../../assets/images/Metropg.avif"
// import Batapg from "../../assets/images/Batapg.avif"
// import Libertypg from "../../assets/images/Libertypg.avif"
// import Mochipg from "../../assets/images/Mochipg.jpeg"
// import Clarkspg from "../../assets/images/Clarkspg.jpg"

// const products = [
//   {
//     id: 1,
//     brand: 'Catwalk',
//     subcategory: 'F',
//     price: 2499,
//     mrp: 3499,
//     image: Womenpg,
//   },
//   {
//     id: 2,
//     brand: 'H&M',
//     subcategory: 'F',
//     price: 1899,
//     mrp: 2699,
//     image:Hmpg,
//   },
//   {
//     id: 3,
//     brand: 'Zara',
//     subcategory: 'F',
//     price: 2999,
//     mrp: 4299,
//     image: Zarapg
//   },
//   {
//     id: 4,
//     brand: 'Metro',
//     subcategory: 'F',
//     price: 2099,
//     mrp: 2999,
//     image: Metropg
//   },
//   {
//     id: 5,
//     brand: 'Bata',
//     subcategory: 'F',
//     price: 1599,
//     mrp: 2299,
//     image:Batapg
//   },
//   {
//     id: 6,
//     brand: 'Liberty',
//     subcategory: 'F',
//     price: 1799,
//     mrp: 2599,
//     image:Libertypg
//   },
//   {
//     id: 7,
//     brand: 'Mochi',
//     subcategory: 'F',
//     price: 2399,
//     mrp: 3199,
//     image:Mochipg,
//   },
//   {
//     id: 8,
//     brand: 'Clarks',
//     subcategory: 'F',
//     price: 3499,
//     mrp: 4699,
//     image:Clarkspg,
//   },
// ];

// const Women = () => {
//   return (
//     <div className="women-container">
//       {products.map((product) => (
//         <div className="women-card" key={product.id}>
//           <img src={product.image} className="men-image"/>
//           <div className="product-info">
//             <h3>{product.brand}</h3>
//             <p>Subcategory: {product.subcategory}</p>
//             <p>Price: ₹{product.price}</p>
//             <p className="mrp">MRP: ₹{product.mrp}</p>
//           </div>

//         </div>
//       ))}
//     </div>
//   );
// };
// export default Women;

import React from "react";
import allData from "../../compnent/data"; // Adjust path if needed
import './Women.css'
import { useCart } from "../../Cartcontext/Cartcontext";

const Women = () => {
  const { addToCart } = useCart();
  // Filter all women's shoes
  const womenShoes = allData.filter((item) => item.category === "women");

  

  return (
    <div className="women-page">
      <h2>Women's Collection</h2>
      <div className="shoes-grid">
        {womenShoes.map((shoe, index) => (
          <div key={index} className="shoe-card">
            <img src={shoe.image} alt={shoe.title} />
            <h3>{shoe.title}</h3>
            <p>{shoe.brand}</p>
            <p>{shoe.subcategory}</p>
            <p>₹{shoe.price} <span style={{ textDecoration: "line-through", color: "gray" }}>₹{shoe.originalPrice}</span></p>
            <p>Rating: ⭐ {shoe.rating}</p>
            <p style={{ color: "green" }}>Discount: {shoe.discount}</p>
            <div className="button-row">
              <button className="buy-btn">Buy Now</button>
              <button className="cart-btn" onClick={() => addToCart({
                id : shoe.id,
                name: shoe.title,
                price: shoe.price,
                image: shoe.image,
                quantity:1
              })} >Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Women;
