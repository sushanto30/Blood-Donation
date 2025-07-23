import { useMutation, useQuery } from '@tanstack/react-query';
import React, { useContext, } from 'react';
import { useNavigate, useParams } from 'react-router';
import useAxiosSecure from '../../Hook/useAxiosSecure';
import { AuthContext } from '../../Context/AuthContex';
import { FaHeartPulse } from 'react-icons/fa6';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

const DonationRequestsDetails = () => {

    const AxiosSecure = useAxiosSecure()
    const { user } = useContext(AuthContext)
    const navigate = useNavigate()
    // const [showModal, setShowModal] = useState(false);

    const { id } = useParams()
    console.log(id)

    const { data: views = [], refetch } = useQuery({
        queryKey: ['viewDetails'],
        queryFn: async () => {
            const res = await AxiosSecure.get(`/viewDetails/${id}`)
            return res.data
        }
    })

    // console.log(views)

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
                Swal.fire({
                    position: "top-center",
                    icon: "success",
                    title: "Your work has been saved",
                    showConfirmButton: false,
                    timer: 1500
                });
                // if (onSuccess) onSuccess();
                refetch()
                navigate('/donate')
            } else {
                toast.error("No update performed.");
            }
        },

        onError: (err) => {
            console.error(err);
            toast.error("Failed to update donation status.");
        },
    });

    const {
        bloodGroup,
        donationDate,
        donationTime,
        donation_status,
        fullAddress,
        hospitalName,
        recipientDistrict,
        recipientName,
        recipientUpazila,
        requestMessage,
        requesterEmail,
        requesterName,
        post_created_at,
        _id,
    } = views;





    return (
        <div className="max-w-5xl mx-auto px-6 py-12">
            {/* Header */}
            <div className="flex items-center gap-4 mb-10">
                <FaHeartPulse size={36} className="text-rose-600" />
                <div>
                    <h2 className="text-3xl font-bold text-rose-600">Donation Request Details</h2>
                    <p className="text-gray-600">Help save a life — your kindness matters.</p>
                </div>
            </div>

            {/* Main Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <p><span className="font-semibold text-gray-700">Requester:</span> {requesterName}</p>
                        <p><span className="font-semibold text-gray-700">Email:</span> {requesterEmail}</p>
                        <p><span className="font-semibold text-gray-700">Recipient:</span> {recipientName}</p>
                        <p><span className="font-semibold text-gray-700">District:</span> {recipientDistrict}</p>
                        <p><span className="font-semibold text-gray-700">Upazila:</span> {recipientUpazila}</p>
                        <p><span className="font-semibold text-gray-700">Hospital:</span> {hospitalName}</p>
                    </div>

                    <div className="space-y-2">
                        <p><span className="font-semibold text-gray-700">Blood Group:</span> <span className="text-xl font-bold text-red-600">{bloodGroup}</span></p>
                        <p><span className="font-semibold text-gray-700">Date:</span> {donationDate}</p>
                        <p><span className="font-semibold text-gray-700">Time:</span> {donationTime}</p>
                        <p><span className="font-semibold text-gray-700">Status:</span> <span className={`inline-block ml-2 px-3 py-1 rounded-full text-sm 
              ${donation_status === 'pending' && 'bg-yellow-100 text-yellow-700'}
              ${donation_status === 'inprogress' && 'bg-blue-100 text-blue-700'}
              ${donation_status === 'done' && 'bg-green-100 text-green-700'}
              ${donation_status === 'canceled' && 'bg-gray-200 text-gray-700'}
            `}>
                            {donation_status}
                        </span></p>
                        <p><span className="font-semibold text-gray-700">Requested At:</span> {new Date(post_created_at).toLocaleString()}</p>
                        <p><span className="font-semibold text-gray-700">Address:</span> {fullAddress}</p>
                    </div>
                </div>

                <div className="mt-6">
                    <h4 className="font-semibold text-gray-700 mb-1">Request Message:</h4>
                    <p className="text-gray-800 italic border-l-4 pl-4 border-rose-400">{requestMessage}</p>
                </div>

                {/* Donate CTA */}
                <div className="mt-8 text-center">
                    <button className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-3 text-lg font-medium rounded-lg shadow transition" onClick={() => document.getElementById('my_modal_5').showModal()}> Donate Now</button>
                </div>
            </div>

            {/* Modal */}

            <dialog id="my_modal_5" className="modal modal-bottom sm:modal-middle">
                <div className="fixed inset-0   flex justify-center items-center z-50">
                    <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-lg">
                        <h3 className="text-xl font-bold text-center text-rose-600 mb-4">Confirm Donation</h3>
                        <div className="space-y-3 text-gray-700">
                            <p><strong>Donor Name:</strong> {user?.displayName}</p>
                            <p><strong>Donor Email:</strong> {user?.email}</p>
                        </div>
                        <div className="flex justify-end gap-4 mt-6">

                            <form method="dialog">

                                <button className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300">Cancel</button>
                            </form>

                            <button
                                onClick={() => mutation.mutate(_id)}
                                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                            >
                                Confirm Donation
                            </button>
                        </div>
                    </div>
                </div>
            </dialog>


        </div>
    );
};

export default DonationRequestsDetails;