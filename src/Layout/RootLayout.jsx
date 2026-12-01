import React from 'react';
import { Outlet } from 'react-router';
import Navber from '../Pages/Shared/Navber';
import Footer from '../Pages/Shared/Footer';

const RootLayout = () => {
    return (
        <div>
            <Navber></Navber>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default RootLayout;