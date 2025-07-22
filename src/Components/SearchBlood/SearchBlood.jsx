import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import useDistrictUpazila from '../../Hook/useDistrictUpazila';
import useAxiosSecure from '../../Hook/useAxiosSecure';
import SearchBloodGroup from './searchBloodGroup';

const SearchBlood = () => {

    const { districts, filteredUpazilas, setSelectedDistrictId } = useDistrictUpazila();
    const { register, handleSubmit, } = useForm()
    const AxiosSecure = useAxiosSecure()
    const [donations, setDonations] = useState([])

console.log(donations)

    const handleDistrictChange = (e) => {
        const selectedName = e.target.value;

        const selected = districts.find(d => d.name === selectedName);
        if (selected) {
            setSelectedDistrictId(selected.id);
        } else {
            setSelectedDistrictId(null);
        }
    };


    const OnSubmit = async (data) => {
        console.log(data)
        const encodeBlood = encodeURIComponent(data.bloodGroup)

        await AxiosSecure.get(`/findBloodDonor?bloodGroup=${encodeBlood}&district=${data.recipientDistrict}&upazila=${data.recipientUpazila}`)
            .then(res => setDonations(res.data))
            .catch(error => console.log(error))

    }




    return (
        <section>
            <div className=' '>
                <div className="bg-red-50 p-6 rounded-lg shadow-md max-w-3xl mx-auto  mt-12 mb-12 ">
                    <h2 className="text-2xl font-semibold text-red-600 mb-4">🔍 Search Blood Donor</h2>
                    <form onSubmit={handleSubmit(OnSubmit)} className="grid grid-cols-1 md:grid-cols-3 gap-4">

                        {/* Blood Group */}
                        <div>
                            <label className="label-text">Blood Group</label>
                            <select
                                {...register("bloodGroup", { required: true })}
                                className="select select-bordered w-full"
                            >
                                <option value="">Select Group</option>
                                <option>A+</option>
                                <option>A-</option>
                                <option>B+</option>
                                <option>B-</option>
                                <option>AB+</option>
                                <option>AB-</option>
                                <option>O+</option>
                                <option>O-</option>
                            </select>
                        </div>

                        {/* District */}
                        <div>
                            <label className="label-text">District</label>
                            <select
                                {...register("recipientDistrict", { required: true })}
                                onChange={handleDistrictChange}
                                className="select select-bordered w-full"
                            >
                                <option value="">Select District</option>
                                {districts.map((dist) => (
                                    <option key={dist.id} value={dist.name}>{dist.name}</option>
                                ))}
                            </select>
                        </div>

                        {/* Upazila */}
                        <div>
                            <label className="label-text">Upazila</label>
                            <select
                                {...register("recipientUpazila", { required: true })}
                                className="select select-bordered w-full"
                            >
                                <option value="">Select Upazila</option>
                                {filteredUpazilas.map((upz) => (
                                    <option key={upz.id} value={upz.name}>{upz.name}</option>
                                ))}
                            </select>
                        </div>

                        {/* Search Button */}
                        <button
                            type="submit"
                            className="col-span-1 md:col-span-3 bg-red-600 text-white py-2 rounded hover:bg-red-700 transition"
                        >
                            Search
                        </button>
                    </form>
                </div>
            </div>

            <SearchBloodGroup donations={donations} ></SearchBloodGroup>
        </section>
    );
};

export default SearchBlood;