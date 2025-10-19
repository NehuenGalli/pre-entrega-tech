import './Footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons';

export const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-info">
                <p>Panadería El Trigo Dorado</p>
                <p>Av. Panadero 123, Ciudad, País</p>
                <p>Tel: +54 123 456 789</p>
            </div>
            <div className="footer-socials">
                <a href="https://www.facebook.com"><FontAwesomeIcon icon={faFacebook} /></a>
                <a href="https://www.instagram.com/"><FontAwesomeIcon icon={faInstagram} /></a>
                <a href="https://www.twitter.com"><FontAwesomeIcon icon={faTwitter} /></a>
            </div>
            <p className="footer-copy">© 2025 Panadería El Trigo Dorado. Todos los derechos reservados.</p>
        </footer>
    );
};