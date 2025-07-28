import React from 'react';
import { FaEdit, FaTrash, FaEye, FaCheckCircle, FaTimesCircle, } from "react-icons/fa";
import { Link } from 'react-router';


const SharedTable = ({ donations, handleDoneAndCancel ,handleDelete }) => {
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
                        donations?.length > 0 ? (
                            donations.map((req, index) => (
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
                                            req.donation_status === 'done' || req.donation_status === 'cancel' ? '' :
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

                                        {/* Edit */}
                                        <Link to={`/dashboard/editDonation/${req._id}`}>
                                            <button

                                                className="btn btn-xs bg-blue-500 hover:bg-blue-600 text-white">
                                                <FaEdit />
                                            </button>
                                        </Link>


                                        {/* Delete */}
                                        <button onClick={() => handleDelete(req._id)}  className="btn btn-xs bg-gray-600 hover:bg-gray-700 text-white" disabled={req.donation_status !== 'pending'}>
                                            <FaTrash />
                                        </button>

                                        <Link to={`/dashboard/viewDonation/${req._id}`}>
                                            <button className="btn btn-xs bg-yellow-500 hover:bg-yellow-600 text-white">
                                                <FaEye />
                                            </button>
                                        </Link>

                                        {/* View */}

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

export default SharedTable;