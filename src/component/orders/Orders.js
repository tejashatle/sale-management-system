import React from "react";
import AppLayout from "../common/AppLayout";

export default function Orders({user, dispatch, sidebarCollapsed, onToggleSidebar}){
    return (
        <AppLayout
            user={user}
            dispatch={dispatch}
            sidebarCollapsed={sidebarCollapsed}
            onToggleSidebar={onToggleSidebar}
        >
            <h1>Main Orders Area</h1>
            <p>This area houses your main page content next to the vertical navbar.</p>
        </AppLayout>
    );
}