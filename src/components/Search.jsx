import { useState } from 'react';
import Description from './Description.jsx';

import {
    electronicproduct,
    clothproduct,
    stationaryproduct,
    Accesoryproduct
} from '../products.js';

function Search() {

    const [search, setSearch] = useState('');
    const [selectedProduct, setSelectedProduct] = useState(null);

    const allproducts = [
        ...electronicproduct,
        ...clothproduct,
        ...stationaryproduct,
        ...Accesoryproduct
    ];

    const targetproduct = search.toLowerCase().trim();

    const filteredproducts = allproducts.filter(
        product => product.title.toLowerCase().includes(targetproduct)
    );

    function searchproduct() {

        if (targetproduct === '') return;

        const found = filteredproducts[0];

        if (found) {
            setSelectedProduct(found);
        } else {
            alert('Product not found!');
        }
    }

    return (
        <div className="search">

            <i className="fa-solid fa-search"></i>

            <input
                type="text"
                placeholder="Search for products"
                className="search-input"
                value={search}
                onChange={e => setSearch(e.target.value)}
                onKeyDown={e => {
                    if (e.key === 'Enter') {
                        searchproduct();
                    }
                }}
            />

            {targetproduct !== '' && (
                <div className="search-results">

                    {filteredproducts.map(product => (
                        <div
                            className="search-result"
                            key={product.id}
                            onClick={() => setSelectedProduct(product)}
                        >
                            {product.title}
                        </div>
                    ))}

                </div>
            )}

            {selectedProduct && (
                <Description
                    product={selectedProduct}
                    close={() => setSelectedProduct(null)}
                />
            )}

        </div>
    );
}

export default Search;