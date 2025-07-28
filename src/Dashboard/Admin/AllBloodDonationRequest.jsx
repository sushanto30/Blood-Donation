import { useMutation, useQuery } from '@tanstack/react-query';
import React, { useContext } from 'react';
import useAxiosSecure from '../../Hook/useAxiosSecure';
import { FaCheckCircle, FaEdit, FaEye, FaTimesCircle, FaTrash } from 'react-icons/fa';
// import PendingFun from '../../Components/PendingFun';
import { AuthContext } from '../../Context/AuthContex';
import { toast } from 'react-toastify';
import useDeleteItem from '../../Hook/useDeleteItem';
import useUserRole from '../../Components/UserRole/useUserRole';
import Swal from 'sweetalert2';

const AllBloodDonationRequest = () => {

    const AxiosSecure = useAxiosSecure()
    const { user } = useContext(AuthContext);
    const { role, isRoleLoading } = useUserRole()

    console.log(role)


    const { data: AllRequest = [], refetch } = useQuery({
        queryKey: ['All-blood-request'],
        queryFn: async () => {
            const res = await AxiosSecure.get('/myDonationRequest')
            return res.data
        }
    })

    console.log(AllRequest)

    const deleteItem = useDeleteItem(refetch)



    const mutation = useMutation({
        mutationFn: async (requestId) => {
            if (!user || !requestId) throw new Error("Missing user or ID");

            const res = await AxiosSecure.patch(`/donation-requests/${requestId}`, {
                donorName: user.displayName,
                donorEmail: user.email,
                donation_status: "inprogress",
            });

            return res.data;
        },

        onSuccess: (data) => {
            if (data.modifiedCount > 0) {
                toast.success("Donation confirmed successfully.");
                // if (onSuccess) onSuccess();
                refetch()
            } else {
                toast.error("No update performed.");
            }
        },

        onError: (err) => {
            console.error(err);
            toast.error("Failed to update donation status.");
        },
    });



    const handleDelete = (id) => {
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




    return (
        <div className="overflow-x-auto mt-10 max-w-7xl mx-auto">
            <table className="table w-full text-sm border border-gray-200 shadow-sm">
                <thead>
                    <tr className="bg-gray-100 text-gray-700">
                        <th>#</th>
                        <th>Recipient Name</th>
                        <th>Location</th>
                        <th>Donation Date</th>
                        <th>Time</th>
                        <th>Blood Group</th>
                        <th>Status</th>
                        <th>Donor Info</th>
                        <th className="text-center">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        AllRequest?.length > 0 ? (
                            AllRequest.map((req, index) => (
                                <tr key={req._id} className="hover:bg-rose-50 transition">
                                    <td>{index + 1}</td>
                                    <td>{req.recipientName}</td>
                                    <td>{req.recipientDistrict}, {req.recipientUpazila}</td>
                                    <td>{req.donationDate}</td>
                                    <td>{req.donationTime}</td>
                                    <td className="font-semibold">{req.bloodGroup}</td>
                                    <td className="capitalize text-sm">{req.donation_status}</td>
                                    <td>
                                        {
                                            req.donation_status === "inprogress" && req.donorName ?
                                                <div>
                                                    <p className="font-medium">{req.donorName}</p>
                                                    <p className="text-xs text-gray-500">{req.donorEmail}</p>
                                                </div>
                                                : <span className="text-gray-400 text-sm">N/A</span>
                                        }
                                    </td>
                                    <td className="space-x-1 flex items-center justify-center">
                                        {/* Done & Cancel buttons */}
                                        {req.donation_status === 'inprogress' && (
                                            <>
                                                <button onClick={() => handleDoneAndCancel(req._id, 'done')} className="btn btn-xs bg-green-500 hover:bg-green-600 text-white">
                                                    <FaCheckCircle />
                                                </button>
                                                <button onClick={() => handleDoneAndCancel(req._id, 'cancel')} className="btn btn-xs bg-red-500 hover:bg-red-600 text-white">
                                                    <FaTimesCircle />
                                                </button>
                                            </>
                                        )}

                                        {
                                            !isRoleLoading && role === 'volunteer' ? '' : <>
                                                {/* Edit */}
                                                {/* <button className="btn btn-xs bg-blue-500 hover:bg-blue-600 text-white">
                                                    <FaEdit />
                                                </button> */}

                                                {/* Delete */}
                                                <button
                                                    onClick={() => handleDelete(req._id)}
                                                    className="btn btn-xs bg-gray-600 hover:bg-gray-700 text-white">
                                                    <FaTrash />
                                                </button>

                                                {/* View */}
                                                {/* <button className="btn btn-xs bg-yellow-500 hover:bg-yellow-600 text-white">
                                                    <FaEye />
                                                </button> */}
                                            </>
                                        }
                                        {req.donation_status === 'pending' && (
                                            <button
                                                onClick={() => mutation.mutate(req._id)}
                                                className='btn btn-xs bg-yellow-500 hover:bg-yellow-600 text-white'>
                                                pending
                                            </button>
                                        )}

                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="9" className="text-center py-10 text-gray-500">
                                    No donation requests found.
                                </td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    );
};

export default AllBloodDonationRequest;