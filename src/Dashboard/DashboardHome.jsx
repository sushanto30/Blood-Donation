import React, { useContext } from 'react';
import { AuthContext } from '../Context/AuthContex';
import useAxiosSecure from '../Hook/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import SharedTable from '../Components/SharedTable/SharedTable';
import { useNavigate } from 'react-router';
import { FaListAlt } from 'react-icons/fa';
import WelcomeSection from '../Components/WelcomeSection/WelcomeSection';

const DashboardHome = () => {

    const { user } = useContext(AuthContext)
    const AxiosSecure = useAxiosSecure()
    const navegate = useNavigate()

    const { data: donations, pending } = useQuery({
        queryKey: ['requestDonation', user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await AxiosSecure.get(`/myDonationRequest?email=${user?.email}&limit=${3}`)
            return res.data
        }

    })

    if (pending) {
        return 'load..........'
    }
    console.log(donations)




    return (
        <div className='mt-5'>
            <WelcomeSection></WelcomeSection>


            <SharedTable donations={donations}></SharedTable>
            <button
                onClick={() => navegate('/dashboard/my-donation-requests')}
                className="flex mt-5 items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white font-semibold py-2 px-6 rounded-full shadow-md transition duration-300"
            >
                <FaListAlt /> View All Requests
            </button>
        </div>
    );
};

export default DashboardHome;