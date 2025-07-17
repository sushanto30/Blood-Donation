import React from 'react';
import Navbar from '../Components/Navbar/Navbar';
import { Outlet } from 'react-router';

const RootLayout = () => {
    return (
        <div className="container mx-auto">
      <Navbar></Navbar>
      <Outlet></Outlet>


    </div>
    );
};

export default RootLayout;