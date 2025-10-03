import './Contact.css'
import { FaQuestionCircle } from "react-icons/fa";
import { MdLocalShipping } from "react-icons/md";
import { TbTruckReturn } from "react-icons/tb";
import { IoBag } from "react-icons/io5";
import { IoCall } from "react-icons/io5";
import { FaLocationDot } from "react-icons/fa6";
import { FiPhoneCall } from "react-icons/fi";
import { IoIosMailUnread } from "react-icons/io";
import { FaInstagramSquare } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";

const Contact = () => {
    return (
        <div className="Contactpage">
            <div className="Contacthelp">
            </div>
            <div className="Contactcontainer">
                <div className="contact-wrapper">
                    <h1>Have a question we didn't answer?</h1>
                    <p className="subtitle">Don't be shy, ask the Kixify Team!</p>
                    <hr className="divider" />
                    <p className="timing">Monday - Sunday: 7:00am - 5:00pm (IST)</p>
                </div>
            </div>
            <div className="top-contact-boxes">
                <div className="contact-box">
                    <div className="icon-circle"><MdLocalShipping /></div>
                    <h3>Shipping</h3>
                    <p>Track your order and check delivery status.</p>
                </div>
                <div className="contact-box">
                    <div className="icon-circle"><TbTruckReturn /></div>
                    <h3>Returns</h3>
                    <p>Start a return or learn more about our policy.</p>
                </div>
                <div className="contact-box">
                    <div className="icon-circle"><IoBag /></div>
                    <h3>Orders</h3>
                    <p>Check your past purchases or order updates.</p>
                </div>
                <div className="contact-box">
                    <div className="icon-circle"><IoCall /></div>
                    <h3>Help</h3>
                    <p>Need help? We're here to assist you anytime.</p>
                </div>
            </div>
            <div className="Contact-card">
                <div className="Contact-info">
                    <h2>Contact Us</h2>
                    <p><FaLocationDot /> 45, North Avenue, Delhi</p>
                    <p><FiPhoneCall /> 9999956243</p>
                    <p><IoIosMailUnread /> info@example.com</p>
                    <div className="social-icons">
                        <span><FaInstagramSquare /></span> <span><FaSquareXTwitter /></span> <span><FaFacebookSquare /></span>
                    </div>                  
                </div>
                <div className="contact-form">
                    <h2>Get in Touch</h2>
                    <input type="text" placeholder='Your Name' />
                    <input type='email' placeholder='Your Email' />
                    <textarea placeholder='Your Message'></textarea>
                    <button>Submit</button>
                </div>
            </div>
            <div className="faq-section">
                <h2 className="faq-heading">Frequently Asked Questions</h2>
                <p className="faq-subheading">Still have questions? These might help.</p>
                <div className="faq-row">
                    <div className="faq-item">
                        <h4>How can I track my order?</h4>
                        <p>You’ll receive a tracking number once your order is shipped.</p>
                    </div>
                    <div className="faq-item">
                        <h4>What is your return policy?</h4>
                        <p>Returns accepted within 7 days for unused items in original packaging.</p>
                    </div>
                    <div className="faq-item">
                        <h4>Can I exchange my size?</h4>
                        <p>Yes, size exchange is allowed within 7 days of delivery.</p>
                    </div>
                    <div className="faq-item">
                        <h4>Do you ship outside India?</h4>
                        <p>Currently we only ship within India.</p>
                    </div>
                    <div className="faq-item">
                        <h4>Are your shoes waterproof?</h4>
                        <p>Only selected models are waterproof. Check the product details before purchase.</p>
                    </div>
                    <div className="faq-item">
                        <h4>How long does delivery take?</h4>
                        <p>Standard delivery takes 3-5 business days. Express options are available.</p>
                    </div>
                    <div className="faq-item">
                        <h4>Do you offer discounts?</h4>
                        <p>Yes, we offer seasonal discounts. Subscribe to our newsletter for updates.</p>
                    </div>
                    <div className="faq-item">
                        <h4>How can I cancel my order?</h4>
                        <p>You can cancel within 12 hours of ordering from your account or by contacting support.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Contact;