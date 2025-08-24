import React from 'react'
import './Footer.css'
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { HiOutlineMail } from "react-icons/hi";
import { BsTelephone } from "react-icons/bs";

export default function Footer() {
  return (
    <div className='mainfooterdiv'>
          <footer className="footer-container">
      {/* Top Info Section */}
      <div className="footer-top">
        <div className="info-item">
          <HiOutlineLocationMarker className="icon" />
          <div>
            <h4>Track Your Order</h4>
            <p>Click here for quick update</p>
          </div>
        </div>
        <div className="info-item">
          <HiOutlineLocationMarker className="icon" />
          <div>
            <h4>Store Locator</h4>
            <p>Click here to find your nearby store</p>
          </div>
        </div>
        <div className="info-item">
          <HiOutlineLocationMarker className="icon" />
          <div>
            <h4>SUPPORT 24/7</h4>
            <p>Contact us 24 hours a day, 7 days a week</p>
     </div>
        </div>
        <div className="info-item">
          <HiOutlineMail className="icon" />
          <div>
            <h4>Payment Methods</h4>
            <p>COD, Credit Card: Visa, Master Card</p>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="footer-section contact-us">
          <h4>Contact Us</h4>
          <p><HiOutlineLocationMarker /> 21 Km Ferozpur Road Lahore, <br /> Pakistan</p>
          <p><HiOutlineMail /> nishatonline@nishatmills.com</p>
          <p><BsTelephone /> ‪+92 42 111 647 428‬</p>
        </div>

     <div className="footer-section information">
          <h4>Information</h4>
          <p>Blogs</p>
          <p>About Us</p>
          <p>Privacy Policy</p>
          <p>Terms & Conditions</p>
        </div>

        <div className="footer-section customer-services">
          <h4>Customer Services</h4>
          <p>FAQs</p>
          <p>Order Tracking</p>
          <p>Store Locator</p>
          <p>Return & Exchange Policy</p>
        </div>

        <div className="footer-section newsletter">
          <h4>Newsletter Signup</h4>
          <p>Subscribe to our newsletter and get latest updates.</p>
          <div className="newsletter-input">
            <input type="email" placeholder="Your email address" />
            <button>Subscribe</button>
          </div>
          <div className="social-icons">
            <FaFacebookF className="social-icon" />
            <FaInstagram className="social-icon2" />
            <FaYoutube className="social-icon3" />
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>Copyright © 2025 Nishat. All rights reserved.</p>
        <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" alt="Visa" />
      </div>
    </footer>

    </div>
  )
}
