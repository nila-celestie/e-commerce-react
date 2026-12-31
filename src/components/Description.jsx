import { createPortal } from 'react-dom';
import { addtocart } from '../cart.js';
import { useState } from 'react';
import Popup from './Popup.jsx';

function Description({ product, close }) {
    const [message, setMessage] = useState('');
    return createPortal(
        <div className="description-layout">
            <div className="description-content">

                <h2>Description</h2>

                <img
                    src={`/${product.image}`}
                    alt={product.title}
                    className="desc-image"
                />

                <h3 className="desc-title">
                    {product.title}
                </h3>

                <h3 className="desc-price">
                    {product.price}/-
                </h3>

                <p className="product-description">
                    {product.description}
                </p>

                <button
                    className="desc-add-to-cart"
                    onClick={() => setMessage(addtocart(product))}
                >
                    Add to Cart
                </button>

                <i
                    className="fa-solid fa-xmark"
                    onClick={close}
                ></i>

            </div>
            {message && (
                <Popup
                    message={message}
                    close={() => setMessage('')}
                />
            )}
        </div>,
        document.body
    );
}

export default Description;