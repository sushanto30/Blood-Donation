  
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../Hook/useAxiosSecure';
import { useContext } from 'react';
import { AuthContext } from '../../Context/AuthContex';

const useUserRole = () => {
    const { user, loading } = useContext(AuthContext);
    const axiosSecure = useAxiosSecure();

    const { data: roleData = {}, isPending, refetch } = useQuery({
        queryKey: ['userRole', user?.email],
        enabled: !loading && !!user?.email,  
        queryFn: async () => {
            const res = await axiosSecure.get(`/userRole?email=${user.email}`);
            return res.data; 
        },
    });

    return {
        role: roleData?.role,
        isRoleLoading: isPending,
        refetchRole: refetch,
    };
};

export default useUserRole;
