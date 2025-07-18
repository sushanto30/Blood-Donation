import { useQuery } from '@tanstack/react-query';
import React, { useContext } from 'react';
import { AuthContext } from '../Context/AuthContex';
import useAxiosSecure from '../Hook/useAxiosSecure';
import { FaHandHoldingDroplet } from "react-icons/fa6";
import SharedTable from '../Components/SharedTable/SharedTable';



const MyDonationRequests = () => {

    const { user } = useContext(AuthContext)
    const AxiosSecure = useAxiosSecure()

    const { data: donations, pending } = useQuery({
        queryKey: ['requestDonation', user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await AxiosSecure.get(`/myDonationRequest?email=${user?.email}`)
            return res.data
        }

    })

    if (pending) {
        return 'load..........'
    }
    console.log(donations)





    return (
        <div className="px-4 sm:px-6 lg:px-8 py-10">
            {/* Section Header */}
            <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-rose-100 to-pink-50 rounded-2xl p-8 shadow-md">
                <div className="flex justify-center mb-4">
                    <FaHandHoldingDroplet className="text-rose-500 text-5xl animate-pulse" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                    My Donation Requests
                </h1>
                <p className="text-gray-600 text-sm md:text-base">
                    Track, edit, or cancel your blood donation requests and stay updated with their status.
                </p>
            </div>

            {/* Table */}
           <SharedTable donations={donations}></SharedTable>
        </div>

    );
};

export default MyDonationRequests;