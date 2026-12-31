import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header.jsx';
import Search from './components/Search.jsx';
import Navbar from './components/Navbar.jsx';
import Advertisement from './components/Advertisement.jsx';
import Products from './components/Products.jsx';
import Cart from './components/Cart.jsx';
import Wishlist from './components/Wishlist.jsx';

function App() {
    return (
        <BrowserRouter>

            <Header />
            <Search />
            <Navbar />

            <Routes>

                <Route path="/" element={
                    <>
                        <Advertisement />
                        <Products />
                    </>
                } />

                <Route path="/products" element={<Products />} />

                <Route path="/cart" element={<Cart />} />

                <Route path="/wishlist" element={<Wishlist />} />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
