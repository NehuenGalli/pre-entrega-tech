import './Contact.css';

export const Contact = () => {
    return (
        <section className="contact">
            <h2>Contacto</h2>
            <form className="contact-form">
                <input type="text" placeholder="Nombre" required />
                <input type="email" placeholder="Email" required />
                <textarea placeholder="Mensaje" rows="5" required></textarea>
                <button type="submit">Enviar</button>
            </form>
        </section>
    );
};