import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { useParams } from 'react-router';
import useAxiosSecure from '../../Hook/useAxiosSecure';

const ViewDonation = () => {
    const { id } = useParams()

    // console.log(id)
    const AxiosSecure = useAxiosSecure()

    const { data: RequestDonation=[],isLoading } = useQuery({
        queryKey: ["View" ,id],
        enabled: !!id,
        queryFn: async () => {
            const res = await AxiosSecure.get(`/donation-req/${id}`)
            
            return res.data
        }
    })

    // console.log(RequestDonation)

    const {
        requesterName,
        requesterEmail,
        recipientName,
        recipientDistrict,
        recipientUpazila,
        hospitalName,
        fullAddress,
        bloodGroup,
        donationDate,
        donationTime,
        requestMessage,
        donation_status,
        post_created_at,
    } = RequestDonation;

    if (isLoading || !RequestDonation) {
        return <p className="text-center mt-10 text-gray-500">Loading donation details...</p>;
    }

    return (
        <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8 mt-10">
            <h2 className="text-3xl font-semibold text-rose-600 mb-6 text-center">
                Donation Request Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h4 className="text-lg font-semibold text-gray-700">Requester Info</h4>
                    <p><span className="font-medium">Name:</span> {requesterName}</p>
                    <p><span className="font-medium">Email:</span> {requesterEmail}</p>
                </div>

                <div>
                    <h4 className="text-lg font-semibold text-gray-700">Recipient Info</h4>
                    <p><span className="font-medium">Name:</span> {recipientName}</p>
                    <p><span className="font-medium">District:</span> {recipientDistrict}</p>
                    <p><span className="font-medium">Upazila:</span> {recipientUpazila}</p>
                </div>

                <div>
                    <h4 className="text-lg font-semibold text-gray-700">Donation Info</h4>
                    <p><span className="font-medium">Blood Group:</span> {bloodGroup}</p>
                    <p><span className="font-medium">Date:</span> {donationDate}</p>
                    <p><span className="font-medium">Time:</span> {donationTime}</p>
                    <p><span className="font-medium">Status:</span>
                        <span className={`ml-2 px-2 py-1 rounded-full text-white text-sm ${donation_status === 'pending' ? 'bg-yellow-500' : 'bg-green-500'
                            }`}>
                            {donation_status}
                        </span>
                    </p>
                </div>

                <div>
                    <h4 className="text-lg font-semibold text-gray-700">Hospital & Address</h4>
                    <p><span className="font-medium">Hospital:</span> {hospitalName}</p>
                    <p><span className="font-medium">Address:</span> {fullAddress}</p>
                </div>

                <div className="md:col-span-2">
                    <h4 className="text-lg font-semibold text-gray-700">Request Message</h4>
                    <p className="text-gray-600">{requestMessage}</p>
                </div>
            </div>

            <p className="text-right text-sm text-gray-500 mt-8">
                Posted on: {new Date(post_created_at).toLocaleString()}
            </p>
        </div>
    );
};

export default ViewDonation;