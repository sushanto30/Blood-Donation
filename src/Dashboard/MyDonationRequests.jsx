import { useQuery } from '@tanstack/react-query';
import React, { useContext } from 'react';
import { AuthContext } from '../Context/AuthContex';
import useAxiosSecure from '../Hook/useAxiosSecure';
import { FaHandHoldingDroplet } from "react-icons/fa6";
import SharedTable from '../Components/SharedTable/SharedTable';
import useDeleteItem from '../Hook/useDeleteItem';
import Swal from 'sweetalert2';



const MyDonationRequests = () => {

    const { user } = useContext(AuthContext)
    const AxiosSecure = useAxiosSecure()
    

    const { data: donations, pending, refetch } = useQuery({
        queryKey: ['requestDonation', user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await AxiosSecure.get(`/myDonationRequest?email=${user?.email}`)
            return res.data
        }



    })

    const deleteItem = useDeleteItem(refetch)

    const handleDelete = (id) => {
        console.log(id)
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                deleteItem.mutate(id);
                Swal.fire({
                    title: "Deleted!",
                    text: "Your file has been deleted.",
                    icon: "success"
                });
            }

        });


    };

    const handleDoneAndCancel = async (id, action) => {
        console.log(id, action)
        const updateInfo = {
            donation_status: action
        }

        const res = await AxiosSecure.patch(`/updateRequest/${id}`, updateInfo)
        console.log(res.data)
        if (res.data.matchedCount > 0) {
            refetch()
        }
    }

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
            <SharedTable donations={donations} handleDoneAndCancel={handleDoneAndCancel} handleDelete={handleDelete}></SharedTable>
        </div>

    );
};

export default MyDonationRequests;