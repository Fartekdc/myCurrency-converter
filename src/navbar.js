import React, { useState, useEffect } from 'react';
import './navbar.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon } from '@fortawesome/free-solid-svg-icons';

const NavBar = () => {
    const [darkMode, setDarkMode] = useState(false);
     useEffect(() => {
    document.body.classList.toggle('dark-theme', darkMode);
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);
   useEffect(() => {
    const saved = localStorage.getItem('darkMode') === 'true';
    setDarkMode(saved);
  }, []);

  const toggleDarkMode = () => setDarkMode(prev => !prev);
    
    return ( 
        <div className={darkMode ? 'container dark' : 'container light'}>
            <nav className='nav-bar'>
                <div className="nav-logo">
                    <h2>logo ipsum</h2>
                </div>
                <div className="nav-link">
                    <ul>
                        <li><a href="/">How it works</a></li>
                    </ul>
                </div>
                <div className="nav-btn">
                    <button className='btn' onClick={toggleDarkMode}>
                         <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
                    </button>
                </div>
                <div className="start-conversion">
                    <button className='btn'>Start Conversion</button>
                </div>
            </nav>
        </div>
     );
}
 
export default NavBar;