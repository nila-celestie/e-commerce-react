export function addtowishlist(product){
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const existingproduct = wishlist.fing(item => item.id==product.id);
    if(existingproduct){
        return;
    }
    wishlist.push(product);
    localStorage.setItem('wishlist',JSON.stringify(wishlist));
    return;
}