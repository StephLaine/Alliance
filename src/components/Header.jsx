import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="header">
            <div className="container header-container">
                <Link to="/" className="logo">
                    {/* Logo Placeholder - In real use, replace with <img src="/logo.png" /> */}
                    <span className="logo-text">Alliance <span className="logo-highlight">Informatique</span></span>
                </Link>

                {/* Desktop Nav */}
                <nav className="desktop-nav">
                    <Link to="/" className="nav-link">Accueil</Link>
                    <Link to="/about" className="nav-link">À propos</Link>
                    <Link to="/formations" className="nav-link">Formations</Link>
                    <Link to="/contact" className="nav-link">Contact</Link>
                    <Link to="/contact" className="btn btn-sm">S'inscrire</Link>
                </nav>

                {/* Mobile Menu Toggle */}
                <button className="mobile-toggle" onClick={toggleMenu}>
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

                {/* Mobile Nav */}
                <div className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
                    <Link to="/" className="mobile-nav-link" onClick={toggleMenu}>Accueil</Link>
                    <Link to="/about" className="mobile-nav-link" onClick={toggleMenu}>À propos</Link>
                    <Link to="/formations" className="mobile-nav-link" onClick={toggleMenu}>Formations</Link>
                    <Link to="/contact" className="mobile-nav-link" onClick={toggleMenu}>Contact</Link>
                    <Link to="/contact" className="btn mobile-btn" onClick={toggleMenu}>S'inscrire</Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
