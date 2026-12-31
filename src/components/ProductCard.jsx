
import { useState } from 'react';
import Description from './Description.jsx';
import { addtocart } from '../cart.js';
import Popup from './Popup.jsx';

function ProductCard({ product }) {

    const [showDescription, setShowDescription] = useState(false);
    const [message, setMessage] = useState('');

    const [liked, setLiked] = useState(() => {
        const wishlist = JSON.parse(
            localStorage.getItem('wishlist')
        ) || [];

        return wishlist.some(item => item.id === product.id);
    });

    function toggleWishlist() {

        const wishlist = JSON.parse(
            localStorage.getItem('wishlist')
        ) || [];

        const existingProduct = wishlist.find(
            item => item.id === product.id
        );

        if (existingProduct) {

            const updatedWishlist = wishlist.filter(
                item => item.id !== product.id
            );

            localStorage.setItem(
                'wishlist',
                JSON.stringify(updatedWishlist)
            );

            setLiked(false);

        } else {

            wishlist.push(product);

            localStorage.setItem(
                'wishlist',
                JSON.stringify(wishlist)
            );

            setLiked(true);
        }
    }

    return (
        <div className="product-card">

            <div className="wishlist">
                <img
                    src={`/${product.image}`}
                    alt={product.title}
                    className="product-image"
                />

                <i
                    className={`fa-${liked ? 'solid' : 'regular'} fa-heart wishlist-heart`}
                    onClick={toggleWishlist}
                    style={{ color: liked ? '#DC9851' : '#1F273E' }}
                ></i>
            </div>

            <h3 className="product-title">
                {product.title}
            </h3>

            <h3 className="product-price">
                {product.price}/-
            </h3>

            <button
                className="add-to-cart"
                onClick={() => {
                    const result = addtocart(product);
                    console.log(result);
                    setMessage(result);
                }}
            >
                Add to Cart
            </button>

            <button
                className="button-description"
                onClick={() => setShowDescription(true)}
            >
                Description
            </button>

            {showDescription && (
                <Description
                    product={product}
                    close={() => setShowDescription(false)}
                />
            )}

            {message && (
                <Popup
                    message={message}
                    close={() => setMessage('')}
                />
            )}

        </div>
    );
}

export default ProductCard;
