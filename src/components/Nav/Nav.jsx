import { Link } from 'react-router-dom';
import { useCartContext } from '../../context/CartContext/useCartContext';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import './Nav.css';

export const Nav = () => {
    const {getTotalItems} = useCartContext();
    const [open, setOpen] = useState(false);
    
    return (
        <nav>

            <div className="logo-container">
                <img src="/images/icono.png" alt="logo" className='logo'/>
            </div>

            <button className="burger-menu" onClick={() => setOpen(!open)}>
                <FontAwesomeIcon icon={faBars} />
            </button>

            <ul className={open ? "open" : ""}> 
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/products">Products</Link>
                </li>
                <li>
                    <Link to="/">Sobre Nosotros</Link>
                </li>
                <li>
                    <Link to="/contact">Contact</Link>
                </li>
                <li>
                    <Link>Cart</Link>
                    {getTotalItems() > 0 && (
                        <span>{getTotalItems()}</span>
                    )}                   
                </li>
            </ul>
        </nav>
    );
}