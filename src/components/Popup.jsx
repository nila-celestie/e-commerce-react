import { useEffect } from 'react';
import { createPortal } from 'react-dom';

function Popup({ message, close }) {

    useEffect(() => {
        const timer = setTimeout(close, 2000);

        return () => clearTimeout(timer);
    }, [close]); 

    return createPortal(
        <div className="pop-up-cart">
            <h2 className="popupmesgcart">
                {message}
            </h2>
        </div>,
        document.body
    );
}

export default Popup;