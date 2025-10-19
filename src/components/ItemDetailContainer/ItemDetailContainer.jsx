import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ItemDetail } from "../ItemDetail/ItemDetail";

export const ItemsDetailContainer = () => {
    const [detail, setDetail] = useState();
    const [loading, setLoading] = useState(true);
    const {id} = useParams();

    useEffect(() => {
        fetch("/data/products.json")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Problema al buscar los productos");
                }
                return response.json();
            })
            .then((data) => {
                const found = data.find((product) => product.id === parseInt(id));
                if (!found){
                    throw new Error("No hay producto con ese ID");
                }
                setDetail(found);
                setLoading(false);
            })
            .catch((error) => {console.error("Error fetching product detail:", error);});

    }, [id]);

    return (
        <>
            {loading ? (
                <p>Cargando...</p>
            ) : (
                <ItemDetail detail={detail} />
            )}
        </>
    );
};