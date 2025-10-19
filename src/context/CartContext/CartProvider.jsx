import { useState } from "react"
import { CartContext } from "./CartContext"

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([])

    const exists = (id) => {
        const exist = cart.some(prod => prod.id === id) 
        return exist
    }
        
    const addItem = (item) => {
        if(!exists(item.id)) {
            setCart([...cart, item])
        } else {
            alert("El producto ya existe en el carrito")
        }
    }

    const clearCart = () => {
        setCart ([])
    }

    const deleteItem = (id) => {
        const newCart = cart.filter(prod => prod.id !== id)
        setCart(newCart)
    }

    const getTotalItems = () => {
        if(cart.length) {
            return cart.length
        }
    }

    return (
        <CartContext.Provider value={{cart, addItem, clearCart, deleteItem, getTotalItems}}>
            {children}
        </CartContext.Provider>
    )
}