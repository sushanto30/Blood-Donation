import React from 'react';
import useAxiosSecure from '../../Hook/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';

const FundingHistory = () => {

const AxiosSecure = useAxiosSecure()

const {data :  AllFunding = [] ,isLoading}=useQuery({
    queryKey:['funding'],
    queryFn:async()=>{
        const res = await AxiosSecure.get('/allFundingData')
        return res.data
    }
})

 if(isLoading){
    return <span className="loading loading-spinner text-neutral"></span>
 }


    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">All Fundings</h2>
            <table className="table-auto border w-full">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border px-4 py-2">Name</th>
                        <th className="border px-4 py-2">Email</th>
                        <th className="border px-4 py-2">Amount ($)</th>
                        <th className="border px-4 py-2">Date</th>
                    </tr>
                </thead>
                <tbody>
                    { AllFunding.map((f, i) => (
                        <tr key={i}>
                            <td className="border px-4 py-2">{f.Donor_Name}</td>
                            <td className="border px-4 py-2">{f.Donor_email}</td>
                            <td className="border px-4 py-2">${f.Amount}.00</td>
                            <td className="border px-4 py-2">{new Date(f.create_at).toLocaleString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
};

export default FundingHistory;