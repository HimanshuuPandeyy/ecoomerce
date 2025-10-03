import './CategoryPage.css';
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import allData from "../../compnent/data";
import { useCart } from '../../Cartcontext/Cartcontext';

const CategoryPage = () => {
  const { addToCart } = useCart();
  const { gender, type } = useParams();
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    if (gender && type) {
      const updatedData = allData.filter(
        (item) =>
          item.category.toLowerCase() === gender.toLowerCase() &&
          item.subcategory.toLowerCase() === type.toLowerCase()
      );
      setFilteredData(updatedData);
    }
  }, [gender, type]);

  if (!gender || !type) {
    return <h2>Invalid URL Parameters</h2>;
  }

  return (
    <div className="category-page-container">
      {filteredData.map((item, index) => (
        <div className="category-page-card" key={item.title + index}>
          <img src={item.image} alt={item.title} />
          <h3>{item.title}</h3>
          <p>{item.brand}</p>
          <p className="price-line">
            <span className="actual-price">₹{item.price}</span>
            <span className="original-price">₹{item.originalPrice}</span>
            <span className="discount">( {item.discount} OFF )</span>
          </p>
          <p>⭐ {item.rating}</p>
          <div className="button-row">
            <button className="buy-btn">Buy Now</button>
            <button className="cart-btn" onClick={() => addToCart(item)}
              >Add to Cart</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategoryPage;