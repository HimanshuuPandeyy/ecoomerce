import allData from "../../compnent/data"; // Adjust path if needed
import './Kids.css'
import { useCart } from "../../Cartcontext/Cartcontext";

const Kids = () => {
  const { addToCart } = useCart();
  // Filter all Kid's shoes
  const kidsShoes = allData.filter((item) => item.category === "kids");

  console.log("Filtered kids Shoes:", kidsShoes);

  return (
    <div className="women-page">
      <h2>Kid's Collection</h2>
      <div className="shoes-grid">
        {kidsShoes.map((shoe, index) => (
          <div key={index} className="shoe-card">
            <img src={shoe.image} alt={shoe.title}/>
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
              })}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Kids;