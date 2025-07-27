// /dashboard/profile
import { useContext,   useState } from 'react';
// import { AuthContext } from '../../Context/AuthContex';
// import useAxiosSecure from '../../Hook/useAxiosSecure';
import { useForm } from 'react-hook-form';
// import { ImageConvert } from '../../utilits/ImageConvert';
import { toast } from 'react-toastify';
import { AuthContext } from '../Context/AuthContex';
import useAxiosSecure from '../Hook/useAxiosSecure';
import { ImageConvert } from '../utilits/ImageConvert';
import useDistrictUpazila from '../Hook/useDistrictUpazila';
import Swal from 'sweetalert2';
import { updateProfile } from 'firebase/auth';
import { useQuery } from '@tanstack/react-query';

// import {   useQuery } from '@tanstack/react-query';

const UserProfile = () => {
  const { user } = useContext(AuthContext);
  const AxiosSecure = useAxiosSecure();
  const { register, handleSubmit, reset } = useForm();
  const [editable, setEditable] = useState(false);
  // const [userData, setUserData] = useState(null);
  const { districts, filteredUpazilas, setSelectedDistrictId } = useDistrictUpazila();


  const { data: userData ,refetch } = useQuery({
    queryKey: ['userProfile', user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await AxiosSecure.get(`/users?email=${user.email}`);
      reset(res.data); // প্রিফিল form
      return res.data;
    }
  });

  // useEffect(() => {
  //   if (user?.email) {
  //     AxiosSecure.get(`/users?email=${user.email}`).then((res) => {
  //       setUserData(res.data);
  //       reset(res.data); // prefill form with user data
  //     });
  //   }
  // }, [user, AxiosSecure, reset]);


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

    console.log(data)
    let photoURL = data.photoURL;

    if (typeof data.photoURL === 'object') {
      const image = await ImageConvert(data.photoURL[0]);
      photoURL = image;
    }

    const updatedInfo = {
      name: data.name,
      photoURL,
      district: data.district,
      upazila: data.upazila,
      bloodGroup: data.bloodGroup,
    };

    try {
      await AxiosSecure.patch(`/users/${userData._id}`, updatedInfo);

      await updateProfile(user, {
        displayName: data.name,
        photoURL: photoURL

      })
      Swal.fire({
        title: "Profile updated successfully",
        icon: "success",
        draggable: true
      });
      console.log(user)
      setEditable(false);
      refetch()

    } catch (error) {
      toast.error(`Failed to update profile: ${error.response?.data?.message || error.message}`);
    }
  };

  if (!userData) return <div className="text-center py-10">Loading...</div>;

  return (
    <div className="  lg:w-2xl lg:mx-auto bg-white shadow-md p-6 rounded-lg mt-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-rose-600">My Profile</h2>
        <button
          onClick={() => setEditable(!editable)}
          className="px-4 py-1 bg-rose-500 text-white rounded hover:bg-rose-600"
        >
          {editable ? 'Cancel' : 'Edit'}
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-gray-700">Full Name</label>
          <input
            {...register('name')}
            disabled={!editable}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="block text-gray-700">Email (Not Editable)</label>
          <input
            value={user.email}
            disabled
            className="input input-bordered w-full bg-gray-100"
          />
        </div>

        <div>
          <label className="block text-gray-700">Avatar</label>
          {editable ? (
            <input
              type="file"
              accept="image/*"
              {...register('photoURL')}
              className="file-input file-input-bordered w-full"
            />
          ) : (
            <img
              src={userData.photoURL}
              alt="avatar"
              className="w-20 h-20 rounded-full object-cover"
            />
          )}
        </div>

        <div>
          <label className="label-text">District</label>
          <select
            {...register("district")}
            disabled={!editable}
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
            {...register("upazila")}
            disabled={!editable}
            className="select select-bordered w-full"
          >
            <option value="">Select Upazila</option>
            {filteredUpazilas.map((upz) => (
              <option key={upz.id} value={upz.name}>{upz.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700">Blood Group</label>
          <select
            {...register('bloodGroup')}
            disabled={!editable}
            className="select select-bordered w-full"
          >
            <option value="">Select</option>
            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(group => (
              <option key={group} value={group}>{group}</option>
            ))}
          </select>
        </div>

        {editable && (
          <button type="submit" className="btn bg-rose-500 text-white hover:bg-rose-600 w-full">
            Save Changes
          </button>
        )}
      </form>
    </div>
  );
};

export default UserProfile;
