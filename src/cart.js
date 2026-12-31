export function addtocart(product) {

    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    const existingproduct = cart.find(item => item.id === product.id);

    if (existingproduct) {
        return "Product is already in your cart!";
    }

    cart.push({
        ...product,
        quantity: 1
    });

    localStorage.setItem('cart', JSON.stringify(cart));

    return "Product added to cart!";
}