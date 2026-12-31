import { useState } from 'react';

function Cart() {

    const [cart, setCart] = useState(() =>
        JSON.parse(localStorage.getItem('cart')) || []
    );

    function updateCart(updatedCart) {
        setCart(updatedCart);

        localStorage.setItem(
            'cart',
            JSON.stringify(updatedCart)
        );
    }
   
    function removeProduct(id) {
        const updatedCart = cart.filter(
            product => product.id !== id
        );

        updateCart(updatedCart);
    }

    function changeQuantity(id, amount) {
        const updatedCart = cart.map(product =>
            product.id === id
                ? {
                    ...product,
                    quantity: Math.max(1, product.quantity + amount)
                }
                : product
        );

        updateCart(updatedCart);
    }

    const total = cart.reduce((sum, product) => {
        return sum +
            Number(product.price.replaceAll(',', '')) *
            product.quantity;
    }, 0);

    return (
        <>
            <div className="cart-items">

                {cart.length === 0 && (
                    <h2>Your cart is empty!</h2>
                )}
                {cart.map(product => (
                    <div
                        className="add-to-cart-card"
                        key={product.id}
                    >
                        <div className="cartitems">
                        <img
                            src={`/${product.image}`}
                            alt={product.title}
                            className = "cart-image"
                        />

                        <div className="cart-details">
                            <h3 className="cart-title">{product.title}</h3>
                            <h3 className="cart-price">{product.price}/-</h3>
                        </div>

                        <div className="class-quantity">

                            <button className = "cart-subtract"
                                onClick={() =>
                                    changeQuantity(product.id, -1)
                                }
                            >
                                -
                            </button>

                            <span className="cart-quantity">{product.quantity}</span>

                            <button className='cart-add'
                                onClick={() =>
                                    changeQuantity(product.id, 1)
                                }
                            >
                                +
                            </button>

                        </div>

                        <button
                            className="remove-from-cart"
                            onClick={() =>
                                removeProduct(product.id)
                            }
                        >
                            Remove
                        </button>
                        </div>
                    
                    </div>
                    
                ))}
            </div>

            <div className="cart-bar">
                <h2 className="total-price-text">
                    Total Price: {total.toLocaleString('en-IN')}/-
                </h2>
                <button className="buy-now">
                    Buy Now
                </button>
            </div>
        </>
    );
}

export default Cart;