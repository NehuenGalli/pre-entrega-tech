import { useCartContext } from "../../context/CartContext/useCartContext";
import { Item } from "../Item/Item";
import './ItemDetail.css';

export const ItemDetail = ({ detail }) => {
    const {addItem} = useCartContext();

    const handleAddCart = () => {
        addItem(detail)
    }
    
    return (
        <div className="itemdetail-container">
            <Item {...detail}> 
                <button className="addcart-btn" onClick={handleAddCart}>
                    Agregar al carrito
                </button>
            </Item>
        </div>
    );
}; 