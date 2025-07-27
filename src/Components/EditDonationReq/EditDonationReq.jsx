import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { useNavigate, useParams } from 'react-router';
import useAxiosSecure from '../../Hook/useAxiosSecure';
import { useForm } from 'react-hook-form';
import useDistrictUpazila from '../../Hook/useDistrictUpazila';
import Swal from 'sweetalert2';

const EditDonationReq = () => {
    const AxiosSecure = useAxiosSecure()
    const { register, handleSubmit, reset } = useForm();
    const { districts, filteredUpazilas, setSelectedDistrictId } = useDistrictUpazila();
    const navigate = useNavigate()

    const { id } = useParams()
    console.log(id)

    const { data: RequestDonation, } = useQuery({
        queryKey: ["donation"],
        enabled: !!id,
        queryFn: async () => {
            const res = await AxiosSecure.get(`/donation-req/${id}`)
            reset(res.data)
            return res.data
        }
    })
    console.log(RequestDonation)

    const handleDistrictChange = (e) => {
        const selectedName = e.target.value;

        const selected = districts.find(d => d.name === selectedName);
        if (selected) {
            setSelectedDistrictId(selected.id);
        } else {
            setSelectedDistrictId(null);
        }
    };

    const onSubmit = async (data) => {
        console.log(data);
        const updateInfo = {
            ...data
        }

        const res = await AxiosSecure.patch(`/updateRequest/${RequestDonation._id}`, updateInfo)
        console.log(res.data)

        if (res.data.matchedCount > 0) {
            Swal.fire({
                title: "Drag me!",
                icon: "success",
                draggable: true
            });
            // refetch()
            navigate('/dashboard/my-donation-requests')


        }





        // post to server
    };


    return (
        <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md mt-6">
            <h2 className="text-2xl font-bold text-rose-500 mb-4">Edit Donation Request</h2>

            <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div>
                    <label className="label-text">Requester Name</label>
                    <input
                        {...register("requesterName")}

                        readOnly
                        className="input input-bordered w-full bg-gray-100"
                    />
                </div>

                <div>
                    <label className="label-text">Requester Email</label>
                    <input
                        {...register("requesterEmail")}

                        readOnly
                        className="input input-bordered w-full bg-gray-100"
                    />
                </div>

                {/* Recipient Info */}
                <div>
                    <label className="label-text">Recipient Name</label>
                    <input
                        {...register("recipientName")}
                        placeholder="Enter recipient name"
                        className="input input-bordered w-full"
                    />
                </div>

                <div>
                    <label className="label-text">District</label>
                    <select
                        {...register("recipientDistrict")}
                        onChange={handleDistrictChange}
                        className="select select-bordered w-full"
                    >
                        <option value="">Select District</option>
                        {districts.map((dist) => (
                            <option key={dist.id} value={dist.name}>{dist.name}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="label-text">Upazila</label>
                    <select
                        {...register("recipientUpazila")}
                        className="select select-bordered w-full"
                    >
                        <option value="">Select Upazila</option>
                        {filteredUpazilas.map((upz) => (
                            <option key={upz.id} value={upz.name}>{upz.name}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="label-text">Hospital Name</label>
                    <input
                        {...register("hospitalName" )}
                        placeholder="e.g. Dhaka Medical College Hospital"
                        className="input input-bordered w-full"
                    />
                </div>

                <div>
                    <label className="label-text">Full Address Line</label>
                    <input
                        {...register("fullAddress" )}
                        placeholder="e.g. Zahir Raihan Rd, Dhaka"
                        className="input input-bordered w-full"
                    />
                </div>

                <div>
                    <label className="label-text">Blood Group</label>
                    <select
                        {...register("bloodGroup" )}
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

                <div>
                    <label className="label-text">Donation Date</label>
                    <input
                        {...register("donationDate" )}
                        type="date"
                        className="input input-bordered w-full"
                    />
                </div>

                <div>
                    <label className="label-text">Donation Time</label>
                    <input
                        {...register("donationTime" )}
                        type="time"
                        className="input input-bordered w-full"
                    />
                </div>

                {/* Message Field - full width */}
                <div className="md:col-span-2">
                    <label className="label-text">Request Message</label>
                    <textarea
                        {...register("requestMessage" )}
                        rows="4"
                        placeholder="Why do you need the blood? Please explain in detail."
                        className="textarea textarea-bordered w-full"
                    ></textarea>
                </div>

                {/* Submit */}
                <div className="md:col-span-2 text-center">
                    <button type="submit" className="btn bg-rose-500 text-white hover:bg-rose-600">
                        Update Request
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditDonationReq;