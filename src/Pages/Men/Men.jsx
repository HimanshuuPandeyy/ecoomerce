// import "./Men.css"
// import { useParams } from "react-router-dom"
// import allData from "../../compnent/data"

// const Men = () => {
//   const {category} = useParams()

//   const filterdata = allData.filter((cat) => cat.category.toLowerCase() === category.toLowerCase())
//    console.log("data",filterdata)

//   return (
//     <div className="men-container">
//       {filterdata.map((product) => (
//         <div className="men-card" key={product.id}>
//           <img src={product.image} alt={product.brand} className="men-image" />
//           <div className="product-info">
//             <h3>{product.brand}</h3>
//             <p>Subcategory: {product.subcategory}</p>
//             <p>Price: ₹{product.price}</p>
//             <p className="mrp">MRP: ₹{product.mrp}</p>
//           </div>
//           <div className="button-row">
//             <button className="buy-btn">Buy Now</button>
//             <button className="cart-btn">Add to Cart</button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };
// export default Men;
