import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';
import React from 'react';
import './navbar.css';

const Footer = () => {
    return ( 
        <footer className="footer">
            <div className="style-icons">
                <div className="icon">
                    <FaFacebookF ></FaFacebookF>
                </div>
                 <div className="icon">
                    <FaTwitter></FaTwitter>
                </div>
               <div className="icon">
                    <FaInstagram></FaInstagram>
                </div>
                 <div className="icon">
                    <FaYoutube></FaYoutube>
                </div>
               
            </div>
            <div className="logo">
                  <span>🌐 logo</span>
            </div>
            <p className='copyright'>
                © Copyright 2025 TimeTyped. Some words are meant for later.
            </p>
        </footer>
     );
}
 
export default Footer;