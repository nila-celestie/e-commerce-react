import ProductCard from './ProductCard.jsx';

import {
    electronicproduct,
    clothproduct,
    stationaryproduct,
    Accesoryproduct
} from '../products.js';

function Products() {
    return (
        <>
            <h2>Electronics</h2>
            <div className="electronics">
                {electronicproduct.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>

            <h2>Clothes</h2>
            <div className="clothes">
                {clothproduct.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>

            <h2>Stationery</h2>
            <div className="stationeries">
                {stationaryproduct.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>

            <h2>Accessories</h2>
            <div className="accessories">
                {Accesoryproduct.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>
        </>
    );
}

export default Products;