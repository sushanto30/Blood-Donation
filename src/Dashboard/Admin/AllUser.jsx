import { useQuery } from '@tanstack/react-query';
import React, { useContext } from 'react';
import useAxiosSecure from '../../Hook/useAxiosSecure';
import { FaBan, FaUnlock, FaUserShield, FaUserTie } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { AuthContext } from '../../Context/AuthContex';

const AllUser = () => {
    const AxiosSecure = useAxiosSecure()
    const {user}= useContext(AuthContext)

    const { data: ApiUsers = [], refetch ,isLoading } = useQuery({
        queryKey: ['users' , user?.email],
        enabled: !! user?.email,
        queryFn: async () => {
            const res = await AxiosSecure.get(`/allUser?email=${user?.email}`)
            return res.data
        }
    })

    const updateUser = async (userId, actionType) => {
        console.log(userId , actionType)
        try {
            const res = await AxiosSecure.patch('/update-role-status', {
                userId,
                action: actionType,
            });
            toast.success(res.data.message);
            refetch();
        } catch (err) {
            toast.error('Action failed' ,err);
        }
    };


if(isLoading){
    return 'load............'
}

    return (
        <div className="overflow-x-auto mt-6">
            <table className="table table-zebra w-full">
                <thead className="bg-rose-100 text-rose-600">
                    <tr>
                        <th>#</th>
                        <th>Avatar</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th className="text-center">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {ApiUsers.map((user, index) => (
                        <tr key={user._id}>
                            <td>{index + 1}</td>
                            <td>
                                <img
                                    src={user.photoURL || '/default-avatar.png'}
                                    alt="avatar"
                                    className="w-10 h-10 rounded-full"
                                />
                            </td>
                            <td>{user.name || 'No Name'}</td>
                            <td>{user.email}</td>
                            <td className="capitalize">{user.role}</td>
                            <td className="capitalize">{user.status}</td>
                            <td className="space-x-1 text-center space-y-1.5">
                                {user.status === 'active' ? (
                                    <button
                                        onClick={() => updateUser(user._id , 'block')}
                                        className="btn btn-sm btn-warning"
                                    >
                                        <FaBan /> Block
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => updateUser(user._id , 'unblock')}
                                        className="btn btn-sm btn-success"
                                    >
                                        <FaUnlock /> Unblock
                                    </button>
                                )}

                                {user.role !== 'volunteer' && user.role !== 'admin' && (
                                    <button
                                        onClick={() => updateUser(user._id , 'make-volunteer')}
                                        className="btn btn-sm btn-info"
                                    >
                                        <FaUserTie /> Volunteer
                                    </button>
                                )}

                                {user.role !== 'admin' && (
                                    <button
                                        onClick={() => updateUser(user._id , 'make-admin')}
                                        className="btn btn-sm  bg-rose-200 "
                                    >
                                        <FaUserShield /> Admin
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AllUser;