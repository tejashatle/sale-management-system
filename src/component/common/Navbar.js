import React from "react";
import { NavLink } from "react-router-dom";

export default function NavBar(){
    return (
        <div >
            <nav className="navbar navbar-dark bg-dark flex-column align-items-start p-3 position-sticky top-0">
                <a className="navbar-brand mb-4">Sales Management</a>
                <ul className="navbar-nav flex-column w-100">
                    <li className="nav-item">
                        <NavLink
                            to="/dashboard"
                            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                        >
                            Dashboard
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink
                            to="/orders"
                            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                        >
                            Orders
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink
                            to="/sells"
                            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                        >
                            Sells
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink
                            to="/stock"
                            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                        >
                            Stock
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </div>
    );
}