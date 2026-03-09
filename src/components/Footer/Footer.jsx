import React from 'react'
import './Footer.css'
import { Send, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'
import qr from '../../assets/qr.webp'
import googlePlay from '../../assets/googlePlay.webp'
import appStore from '../../assets/appStore.webp'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-box">
        <h3>Exclusive</h3>
        <p>Subscribe</p>
        <span>Get 10% off your first order</span>
      <div className="input-group">
        <input type="email" placeholder="Enter your email" />
        <Send size={18} />
      </div>
      </div>

      <div className="footer-box">
        <h3>Support</h3>
        <p>111 Bijoy sarani, Dhaka, <br /> DH 1515, Bangladesh.</p>
        <p>exclusive@gmail.com</p>
        <p>+88015-88888-9999</p>
      </div>

      <div className="footer-box">
        <h3>Account</h3>
        <a href="#">My Account</a>
        <a href="#">Login / Register</a>
        <a href="#">Cart</a>
        <a href="#">Wishlist</a>
        <a href="#">Shop</a>
      </div>

      <div className="footer-box">
        <h3>Quick Link</h3>
        <a href="#">Privacy Policy</a>
        <a href="#">Terms Of Use</a>
        <a href="#">FAQ</a>
        <a href="#">Contact</a>
      </div>

      <div className="footer-box">
        <h3>Download App</h3>
        <span className="save-text">Save $3 with App New User Only</span>
        <div className="apps">
           <div className="qr"><img src={qr} alt="Get in on Google Play" /></div> 
           <div className="stores">
             <img src={googlePlay} alt="Google Play" /> <br />
             <img src={appStore} alt="App Store" />
           </div>
        </div>
        <div className="socials">
          <Facebook  strokeWidth={1.5} /> <Twitter  strokeWidth={1.5} /> <Instagram  strokeWidth={1.5} /> <Linkedin  strokeWidth={1.5} />
        </div>
      </div>
    </footer>
  )
}

export default Footer