import {Link} from  'react-router-dom';
function Header() {

    return (
        <header className="header">
            <div className="text">
                <h1>Saai Praneshwara</h1>
                <h5>by WMO</h5>
            </div>
            <div className="header-icons">
            <i className="fa-solid fa-user"></i>
            <Link to="/wishlist" className="wishlist-link">
                <i className="fa-solid fa-heart"
                style={{color:'#DC9851' }}></i>
            </Link>
            </div>
        </header>
    );
}

export default Header;