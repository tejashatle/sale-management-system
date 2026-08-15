import React from "react";

export default function Dashboard({user}){
    return (
        <>
            <div class="container-fluid">
                <div class="row">
                <div class="col-md-3 col-lg-2 p-0 bg-dark min-vh-100">
                    <nav class="navbar navbar-dark bg-dark flex-column align-items-start p-3 position-sticky top-0">
                    
                    <a class="navbar-brand mb-4">My Brand</a>
                    
                    
                    <ul class="navbar-nav flex-column w-100">
                        <li class="nav-item">
                        <a class="nav-link active">Dashboard</a>
                        </li>
                        <li class="nav-item">
                        <a class="nav-link">Profile</a>
                        </li>
                        <li class="nav-item">
                        <a class="nav-link">Messages</a>
                        </li>
                        <li class="nav-item">
                        <a class="nav-link">Settings</a>
                        </li>
                    </ul>
                    </nav>
                </div>

                
                <div class="col-md-9 col-lg-10 p-4">
                    <h1>Main Content Area</h1>
                    <p>This area houses your main page content next to the vertical navbar.</p>
                </div>
                </div>
            </div>
        </>
    );
}