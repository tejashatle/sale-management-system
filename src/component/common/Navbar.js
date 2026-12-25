import React from "react";
import { NavLink } from "react-router-dom";

const menuItems = [
    { label: "Dashboard", to: "/dashboard", icon: "dashboard" },
    { label: "Orders", to: "/orders", icon: "orders" },
    { label: "Sells", to: "/sells", icon: "sells" },
    { label: "Stock", to: "/stock", icon: "stock" },
];

function MenuIcon({ name }) {
    const iconPaths = {
        dashboard: <><rect x="3" y="3" width="8" height="8" /><rect x="13" y="3" width="8" height="8" /><rect x="3" y="13" width="8" height="8" /><rect x="13" y="13" width="8" height="8" /></>,
        orders: <><path d="M8 5h11v16H5V5h2" /><path d="M8 3h8v4H8zM9 12h6M9 16h6" /></>,
        sells: <><path d="M3 9h18l-2 11H5L3 9Z" /><path d="M7 9a5 5 0 0 1 10 0M8 13h8" /></>,
        stock: <><path d="m3 7 9-4 9 4v10l-9 4-9-4V7Z" /><path d="m3 7 9 4 9-4M12 11v10M7.5 5l9 4" /></>,
        logout: <><path d="M10 17l5-5-5-5M15 12H3" /><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" /></>,
    };

    return (
        <svg
            className="sidebar-icon"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
        >
            {iconPaths[name]}
        </svg>
    );
}

export default function NavBar({ user, collapsed, onToggle, onLogout }) {
    const displayName = user?.fullName || user?.userName || user?.username || "User";
    const email = user?.email;
    const userInitial = displayName.trim().charAt(0).toUpperCase() || "U";

    return (
        <nav className="sidebar-nav" aria-label="Main navigation">
            <div className="sidebar-header">
                <div className="sidebar-brand-wrap">
                    <span className="sidebar-brand-mark" aria-hidden="true">S</span>
                    <span className="sidebar-brand">Sales Management</span>
                </div>
                <button
                    type="button"
                    className="sidebar-toggle"
                    aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    aria-expanded={!collapsed}
                    onClick={onToggle}
                >
                    <span className="sidebar-toggle-icon" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                    </span>
                </button>
            </div>
            <div className="sidebar-section">
                <ul className="sidebar-menu">
                    {menuItems.map(({ label, to, icon }) => (
                        <li key={to}>
                            <NavLink
                                to={to}
                                aria-label={label}
                                title={label}
                                className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
                            >
                                <MenuIcon name={icon} />
                                <span className="sidebar-label">{label}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="sidebar-user" title={email ? `${displayName} · ${email}` : displayName}>
                <span className="sidebar-user-avatar" aria-hidden="true">{userInitial}</span>
                <span className="sidebar-user-info">
                    <span className="sidebar-user-name">{displayName}</span>
                    {email && <span className="sidebar-user-email">{email}</span>}
                </span>
            </div>
            <div className="sidebar-logout">
                <button
                    type="button"
                    className="sidebar-link"
                    aria-label="Logout"
                    title="Logout"
                    onClick={onLogout}
                >
                    <MenuIcon name="logout" />
                    <span className="sidebar-label">Logout</span>
                </button>
            </div>
        </nav>
    );
}