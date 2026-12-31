import { useState } from 'react';
import Description from './Description.jsx';
import { addtocart } from '../cart.js';
import Popup from './Popup.jsx';

function Wishlist() {

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [message, setMessage] = useState('');

    const [wishlist, setWishlist] = useState(() =>
        JSON.parse(localStorage.getItem('wishlist')) || []
    );

    function removeFromWishlist(id) {

        const updatedWishlist = wishlist.filter(
            product => product.id !== id
        );

        setWishlist(updatedWishlist);

        localStorage.setItem(
            'wishlist',
            JSON.stringify(updatedWishlist)
        );
    }

    return (
        <>
            {wishlist.length === 0 && (
                <h2>Your wishlist is empty!</h2>
            )}
            <div className="wishlist-page">
            {wishlist.map(product => (
                <div className="product-card" key={product.id}>

                    <div className="wishlist">
                        <img
                            src={`/${product.image}`}
                            alt={product.title}
                            className="product-image"
                        />

                        <i
                            className="fa-solid fa-heart wishlist-heart"
                            onClick={() => removeFromWishlist(product.id)}
                            style={{ color: '#DC9851' }}
                        ></i>
                    </div>

                    <h3 className="product-title">
                        {product.title}
                    </h3>

                    <h3 className="product-price">
                        {product.price}/-
                    </h3>
                    <div className="wishlist-buttons">
                    <button
                        className="add-to-cart"
                        onClick={() => {
                            const result = addtocart(product);
                            setMessage(result);
                        }}
                    >
                        Add to Cart
                    </button>

                    <button
                        className="button-description"
                        onClick={() => setSelectedProduct(product)}
                    >
                        Description
                    </button>
                    </div>
                </div>
            ))}

            {selectedProduct && (
                <Description
                    product={selectedProduct}
                    close={() => setSelectedProduct(null)}
                />
            )}

            {message && (
                <Popup
                    message={message}
                    close={() => setMessage('')}
                />
            )}
            </div>
        </>
    );
}

export default Wishlist;