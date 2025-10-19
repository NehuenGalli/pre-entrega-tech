import { useState, useEffect } from 'react';
import { ItemList } from '../ItemList/ItemList';
import './ItemListContainer.css';

export const ItemListContainer = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("/data/products.json")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Problema al buscar los productos");
                }
                return response.json();
            }) 
            .then((data) => {
                setProducts(data)
            })
            .catch(error => console.error("Error fetching products:", error));
    }, []);

    return (
        <section className="itemlist-container">
            <h1 className="itemlist-title">Nuestros Productos</h1>
            <div className="grid-container">
                <ItemList products={products}/>
            </div>
        </section>
    );
}