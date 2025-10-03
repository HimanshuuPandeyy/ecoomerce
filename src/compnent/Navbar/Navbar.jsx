import Kixify from "../../assets/images/Kixify.png"
import "./Navbar.css"
import { FaShoppingCart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <div className="navbar">
            <div className="logop">
                <img src={Kixify} alt="Kixify Logo" />
            </div>
            <div className="delivery">
                <ul className="sub">
                    <li className="sub_li">
                        <Link to={"/"}>HOME</Link>
                    </li>
                    <li className="dropdown sub_li">
                        <Link>MEN</Link>
                        <ul className="dropdownmenu">
                            <li><Link to={"/men/sneakers"}>Sneakers</Link></li>
                            <li><Link to={"/men/sportsshoes"}>Sports Shoes</Link></li>
                            <li><Link to={"/men/casualshoes"}>Casual Shoes</Link></li>
                            <li><Link to={"/men/boot"}>Boots</Link></li>
                        </ul>
                    </li>
                    <li className="dropdown sub_li">
                        WOMEN
                        <ul className="dropdownmenu">
                            <li><Link to={"/women/sneakers"}>Sneakers</Link></li>
                            <li><Link to={"/women/boots"}>Boots</Link></li>
                            <li><Link to={"/women/running shoes"}>Running Shoes</Link></li>
                            <li><Link to={"/women/flats"}>Flats</Link></li>
                        </ul>
                    </li>
                    <li className="dropdown sub_li">
                        KIDS
                        <ul className="dropdownmenu ">
                            <li><Link to={"/kids/first walkers"}>First Walkers</Link></li>
                            <li><Link to={"/kids/sneakers"}>Sneakers</Link></li>
                            <li><Link to={"/kids/sandals"}>Sandals</Link></li>
                            <li><Link to={"/kids/slides"}>Slides</Link></li>
                        </ul>
                    </li>
                    <Link to={"/contact"}><li className="sub_li">CONTACT</li></Link>
                </ul>
            </div>
            <div className="icons">
                <span className="navicon"><Link to={"/cartpage"}><FaShoppingCart/></Link></span>
                <span className="navicon"><FaHeart/></span>
                <span className="navicon"><CgProfile /></span>
            </div>
        </div>
    )
}
export default Navbar;