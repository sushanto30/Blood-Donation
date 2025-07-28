import React, { useContext } from 'react';
import { AuthContext } from '../../Context/AuthContex';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return <div className="flex justify-center items-center py-20">
      <div className="w-30 h-30 border-4 border-dashed rounded-full animate-spin border-rose-500"></div>
    </div>
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default PrivateRoute;
