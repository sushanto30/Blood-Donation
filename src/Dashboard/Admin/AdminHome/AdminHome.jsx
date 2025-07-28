import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAxiosSecure from '../../../Hook/useAxiosSecure';
import { FaUsers, FaDonate, FaClock, FaCheckCircle, FaTimesCircle, FaSpinner, FaHandsHelping } from 'react-icons/fa';
import WelcomeSection from '../../../Components/WelcomeSection/WelcomeSection';
import useUserRole from '../../../Components/UserRole/useUserRole';


const AdminHome = () => {
    const AxiosSecure = useAxiosSecure()
    const {role} = useUserRole()

    const { data: totalCounts = [] } = useQuery({
        queryKey: ["counts"],
        queryFn: async () => {
            const res = await AxiosSecure.get('/countsAll')
            return res.data
        }
    })

    // console.log(totalCounts)
    const { totalUser, totalFunds, totalRequest, totalVolunteer, totalDone, totalCancel, totalInprogress } = totalCounts

    const stats = [
        { title: "Total Users", count: totalUser, icon: <FaUsers size={30} className="text-rose-500 mx-auto mb-2" /> },
        { title: "Total Donations", count: totalFunds, icon: <FaDonate size={30} className="text-green-500 mx-auto mb-2" /> },
        { title: "Pending Requests", count: totalRequest, icon: <FaClock size={30} className="text-yellow-500 mx-auto mb-2" /> },
        { title: "Done Requests", count: totalDone, icon: <FaCheckCircle size={30} className="text-blue-500 mx-auto mb-2" /> },
        { title: "Cancelled Requests", count: totalCancel, icon: <FaTimesCircle size={30} className="text-red-500 mx-auto mb-2" /> },
        { title: "Inprogress Requests", count: totalInprogress, icon: <FaSpinner size={30} className="text-purple-500 mx-auto mb-2 animate-spin" /> },
        { title: "Volunteers", count: totalVolunteer, icon: <FaHandsHelping size={30} className="text-indigo-500 mx-auto mb-2" /> },
    ];

    return (
        
        <div className='p-6'>
             <WelcomeSection role={role} ></WelcomeSection>
            <div className="text-center mb-10 mt-7">
                <h1 className="text-3xl md:text-4xl font-bold text-rose-600">Dashboard Overview</h1>
                <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
                    Here you can monitor the current status of users, donations, requests, and volunteers.
                </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
                {stats.map(({ title, count, icon }, idx) => (
                    <div
                        key={idx}
                        className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                    >
                        {icon}
                        <h2 className="text-lg font-semibold text-gray-700 mb-1">{title}</h2>
                        <p className="text-3xl font-bold text-rose-500">{count}</p>
                    </div>
                ))}
            </div>
        </div>

    );
};

export default AdminHome;