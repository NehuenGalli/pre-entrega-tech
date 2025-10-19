import './Item.css';

export const Item = ({name, price, description, imageUrl, children}) => {
    return (
        <article className="produc-item">
            <img src={imageUrl} alt={name} />
            <h2 className="produc-title">{name}</h2>
            <p className="produc-price">${price}</p>
            <p className="produc-description">{description}</p>
            {children}
        </article>
    );
};