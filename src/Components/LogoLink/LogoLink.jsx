import React from 'react';
import { Link } from 'react-router';

const LogoLink = () => {
    return (
        <div>
            <Link to="/" className="text-2xl font-extrabold text-rose-600">
                BloodCare
            </Link>
        </div>
    );
};

export default LogoLink;