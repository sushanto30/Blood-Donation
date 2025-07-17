import React from 'react';
import { Outlet } from 'react-router';
import { ToastContainer } from 'react-toastify';

const AuthLayout = () => {
    return (
        <div>
            <ToastContainer></ToastContainer>
            <Outlet></Outlet>
        </div>
    );
};

export default AuthLayout;