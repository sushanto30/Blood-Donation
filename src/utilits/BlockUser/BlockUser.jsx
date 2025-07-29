import { useQuery } from '@tanstack/react-query';
import React, { useContext } from 'react';
import useAxiosSecure from '../../Hook/useAxiosSecure';
import { AuthContext } from '../../Context/AuthContex';

const BlockUser = ({ children }) => {

    const AxiosSecure = useAxiosSecure()
    const { user } = useContext(AuthContext)

    const { data: bloodDonor = [], isLoading } = useQuery({
        queryKey: ['blood donor', user?.email],
        enabled: !!user.email,
        queryFn: async () => {
            const res = await AxiosSecure.get(`/users?email=${user?.email}`)
            return res.data
        }
    })
    if (isLoading) {
        return <span className="loading loading-spinner text-warning w-9"></span>
    }

    if (bloodDonor.status === 'blocked') {
        return (
            <div className="max-w-xl mx-auto mt-16 p-6 bg-red-50 border border-red-200 text-center rounded-lg shadow-sm">
                <div className="text-4xl text-red-500 mb-4">🚫</div>
                <h2 className="text-2xl font-bold text-red-600 mb-2">Access Restricted</h2>
                <p className="text-gray-700 mb-4">
                    Your account has been <span className="font-semibold text-red-600">temporarily blocked</span> by the administrator due to a violation of our terms or suspicious activity.
                </p>
                <p className="text-gray-600">
                    If you believe this is a mistake, please contact our support team for assistance.
                </p>
                <div className="mt-6">
                    <a
                        href="mailto:support@yourapp.com"
                        className="inline-block bg-red-600 text-white px-5 py-2 rounded hover:bg-red-700 transition"
                    >
                        Contact Support
                    </a>
                </div>
            </div>
        )
    }

    return children
};

export default BlockUser;