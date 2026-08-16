import React from "react";
import NavBar from "../common/Navbar";

export default function Dashboard({user}){
    return (
        <>
            <div class="container-fluid">
                <div class="row">
                    <div class="col-md-3 col-lg-2 p-0 bg-dark min-vh-100">
                        <NavBar></NavBar>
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