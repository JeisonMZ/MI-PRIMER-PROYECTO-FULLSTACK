import React from "react";
import "./Navbar.css";

const Navbar = () => {
    return (
        <nav className="navbar">
        <div className="navbar-logo">
            milogo
        </div>

        <ul className="navbar-links">
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#servidor">Servidor</a></li>
            <li><a href="#portafolio">Portafolio</a></li>
            <li><a href="#contacto">Contacto</a></li>
            <li>
                <a href="#login" className="login-btn">
                    login 
                </a>
            </li>
        </ul>
     </nav>
    );
};

export default Navbar;
