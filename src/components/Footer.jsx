import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3 className="footer-title">Alliance Informatique</h3>
                        <p>Formation professionnelle et compétences numériques d'excellence en Haïti.</p>
                    </div>
                    <div className="footer-section">
                        <h4 className="footer-subtitle">Contact</h4>
                        <p>Port-au-Prince, Delmas, Pétion-Ville, Cap-Haïtien</p>
                        <p>info@alliance-informatique.ht</p>
                    </div>
                    <div className="footer-section">
                        <h4 className="footer-subtitle">Suivez-nous</h4>
                        <div className="social-links">
                            {/* Social placeholders */}
                            <span>Facebook</span>
                            <span>WhatsApp</span>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Alliance Informatique. Tous droits réservés.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
