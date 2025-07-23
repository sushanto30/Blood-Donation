import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAxiosSecure from '../../Hook/useAxiosSecure';
import SharedTable from '../SharedTable/SharedTable';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { Link } from 'react-router';

const DonationRequests = () => {

    const AxiosSecure = useAxiosSecure()

    const { data: AllRequest = [], } = useQuery({
        queryKey: ['blood-request'],
        queryFn: async () => {
            const res = await AxiosSecure.get('/pendingRequest')
            return res.data
        }
    })

    console.log(AllRequest)




    return (

        <div className="overflow-x-auto mt-10 max-w-7xl mx-auto mb-16">
            <table className="table w-full text-sm border border-gray-200 shadow-sm">
                <thead>
                    <tr className="bg-gray-100 text-gray-700">
                        <th>#</th>
                        <th>Recipient Name</th>
                        <th>Location</th>
                        <th>Donation Date</th>
                        <th>Time</th>
                        <th>Blood Group</th>
                        {/* <th>Status</th> */}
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

                                        {/* {req.donation_status === 'inprogress' && (
                                                    <>
                                                        <button className="btn btn-xs bg-green-500 hover:bg-green-600 text-white">
                                                            <FaCheckCircle />
                                                        </button>
                                                        <button className="btn btn-xs bg-red-500 hover:bg-red-600 text-white">
                                                            <FaTimesCircle />
                                                        </button>
                                                    </>
                                                )} */}

                                        <Link to={`/donate/${req._id}`}>
                                            {
                                                req.donation_status === 'pending' && <button className="btn btn-xs bg-blue-500 hover:bg-blue-600 text-white">
                                                    Donate
                                                </button>
                                            }
                                        </Link>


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

export default DonationRequests;