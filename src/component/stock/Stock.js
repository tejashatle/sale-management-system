import React from "react";
import AppLayout from "../common/AppLayout";

export default function Stock({user, dispatch, sidebarCollapsed, onToggleSidebar}){
    return (
        <AppLayout
            dispatch={dispatch}
            sidebarCollapsed={sidebarCollapsed}
            onToggleSidebar={onToggleSidebar}
        >
            <h1>Main Stock Area</h1>
            <p>This area houses your main page content next to the vertical navbar.</p>
        </AppLayout>
    );
}