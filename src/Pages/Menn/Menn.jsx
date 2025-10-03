import allData from "../../compnent/data"; // Adjust path if needed
import './Menn.css'
import { useCart } from "../../Cartcontext/Cartcontext";



const Menn = () => {
  const { addToCart } = useCart();

  // Filter all men's shoes
  const menShoes = allData.filter((item) => item.category === "men");
  return (
    <div className="women-page">
      <h2>Men's Collection</h2>
      <div className="shoes-grid">
        {menShoes.map((shoe, index) => (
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
              <button className="cart-btn" onClick={() => addToCart(shoe)}
              > Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menn;