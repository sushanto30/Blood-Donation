import { useForm } from "react-hook-form";
import { useContext } from "react";
import { AuthContext } from "../Context/AuthContex";
import useDistrictUpazila from "../Hook/useDistrictUpazila";
import useAxiosSecure from "../Hook/useAxiosSecure";
import Swal from "sweetalert2";
import { toast } from "react-toastify";


const CreateDonationRequest = () => {
    const { user } = useContext(AuthContext);
    const { districts, filteredUpazilas, setSelectedDistrictId } = useDistrictUpazila();
    const { register, handleSubmit, reset } = useForm();

    const AxiosSecure = useAxiosSecure()
    // const [selectedDistrict, setSelectedDistrict] = useState("");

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
        const donationInfo = {
            ...data,
            donation_status: 'pending',
            post_created_at: new Date().toISOString()
        }

        await AxiosSecure.post('/createDonationRequests', donationInfo)
            .then(res => {
                const result = res.data
                if (result.insertedId) {
                    Swal.fire('Success', 'Donation request created!', 'success');
                    reset();
                }
            })
            .catch(error =>  toast.error(error))


        // post to server
    };

    return (
        <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md mt-6">
            <h2 className="text-2xl font-bold text-rose-500 mb-4">Create Donation Request</h2>

            <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div>
                    <label className="label-text">Requester Name</label>
                    <input
                        {...register("requesterName")}
                        defaultValue={user?.displayName || ""}
                        readOnly
                        className="input input-bordered w-full bg-gray-100"
                    />
                </div>

                <div>
                    <label className="label-text">Requester Email</label>
                    <input
                        {...register("requesterEmail")}
                        defaultValue={user?.email || ""}
                        readOnly
                        className="input input-bordered w-full bg-gray-100"
                    />
                </div>

                {/* Recipient Info */}
                <div>
                    <label className="label-text">Recipient Name</label>
                    <input
                        {...register("recipientName", { required: true })}
                        placeholder="Enter recipient name"
                        className="input input-bordered w-full"
                    />
                </div>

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

                <div>
                    <label className="label-text">Hospital Name</label>
                    <input
                        {...register("hospitalName", { required: true })}
                        placeholder="e.g. Dhaka Medical College Hospital"
                        className="input input-bordered w-full"
                    />
                </div>

                <div>
                    <label className="label-text">Full Address Line</label>
                    <input
                        {...register("fullAddress", { required: true })}
                        placeholder="e.g. Zahir Raihan Rd, Dhaka"
                        className="input input-bordered w-full"
                    />
                </div>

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

                <div>
                    <label className="label-text">Donation Date</label>
                    <input
                        {...register("donationDate", { required: true })}
                        type="date"
                        className="input input-bordered w-full"
                    />
                </div>

                <div>
                    <label className="label-text">Donation Time</label>
                    <input
                        {...register("donationTime", { required: true })}
                        type="time"
                        className="input input-bordered w-full"
                    />
                </div>

                {/* Message Field - full width */}
                <div className="md:col-span-2">
                    <label className="label-text">Request Message</label>
                    <textarea
                        {...register("requestMessage", { required: true })}
                        rows="4"
                        placeholder="Why do you need the blood? Please explain in detail."
                        className="textarea textarea-bordered w-full"
                    ></textarea>
                </div>

                {/* Submit */}
                <div className="md:col-span-2 text-center">
                    <button type="submit" className="btn bg-rose-500 text-white hover:bg-rose-600">
                        Submit Request
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateDonationRequest;
