import { NavLink } from 'react-router-dom';

function Navbar() {
    return (
        <div className="options">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/cart">Cart</NavLink>
            <NavLink to="/aboutus">About Us</NavLink>
        </div>
    );
}

export default Navbar;