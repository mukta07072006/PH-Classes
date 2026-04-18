import React from 'react';
import { Outlet } from 'react-router';
import NavBar from "./components/NavBar.jsx"

const RootLayout = () => {
    return (
        <div>
            <NavBar/>
            <Outlet/>
            <h2>Footer</h2>
        
        </div>
    );
};

export default RootLayout;