import React from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "./Navbar";

export default function AppLayout({ user, dispatch, sidebarCollapsed, onToggleSidebar, children }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch({ type: "LOGOUT" });
        navigate("/login", { replace: true });
    };

    return (
        <div className="app-shell">
            <aside className={`app-sidebar${sidebarCollapsed ? " app-sidebar--collapsed" : ""}`}>
                <NavBar
                    user={user}
                    collapsed={sidebarCollapsed}
                    onToggle={onToggleSidebar}
                    onLogout={handleLogout}
                />
            </aside>
            <main className="app-content">
                {children}
            </main>
        </div>
    );
}
