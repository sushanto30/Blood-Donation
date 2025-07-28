import { useForm } from 'react-hook-form';
import useDistrictUpazila from '../Hook/useDistrictUpazila';
import { Link, useNavigate } from 'react-router';
import { ImageConvert } from '../utilits/ImageConvert';
import { useContext, } from 'react';
import { AuthContext } from '../Context/AuthContex';
import { updateProfile } from 'firebase/auth';
 
// import useAxiosSecure from '../Hook/useAxiosSecure';
import LogoLink from '../Components/LogoLink/LogoLink';
import Swal from 'sweetalert2';
import useAuthAxios from '../Hook/useAuthAxios';
// import { useState } from 'react';


const RegisterForm = () => {

    const { handleRegister } = useContext(AuthContext)
    // const [photo, setPhoto] = useState('')
    // const AxiosSecure = useAxiosSecure()
    const AuthAxios = useAuthAxios()

    const { register, handleSubmit, } = useForm();
    const { districts, filteredUpazilas, setSelectedDistrictId } = useDistrictUpazila();
    const navigate = useNavigate()

    const handleDistrict = (e) => {
        const dist = e.target.value;
        const matchDis = districts.find(district => district.name === dist);

        if (matchDis) {
            setSelectedDistrictId(matchDis.id);
        } else {
            setSelectedDistrictId(null);
        }

        console.log('Selected District:', matchDis);
    };


    const onSubmit = async (data) => {
        console.log(data);
        const photoURL = data?.photo[0]
        const image = await ImageConvert(photoURL)
        // setPhoto(image)

        const userInfo = {
            name: data.name,
            email: data.email,
            photoURL: image,
            bloodGroup: data.bloodGroup,
            district: data.district,
            upazila: data.upazila,
            role: 'donor',
            status: 'active',
            created_at: new Date().toISOString()
        }

        // console.log(userInfo)

         AuthAxios.post('/addUser', userInfo)
            .then(res => console.log(res))
            .catch(error => console.log(error));





        try {
            const registerUser = await handleRegister(data.email, data.password)

            const currentUser = registerUser.user

            await updateProfile(currentUser, {
                displayName: data.name,
                photoURL: image

            })
            // toast.success('user register successful')
            Swal.fire({
                title: "Drag me!",
                icon: "success",
                draggable: true
            });
            navigate('/')
            // console.log(currentUser)


        } catch {
            error => console.error("Firebase Error:", error);
        }

        // console.log(image)

    };


    return (
        <section className='container mx-auto mt-5'>
            <div className='bg-gray-100 p-5 mb-8 rounded-2xl '>
                <LogoLink></LogoLink>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="max-w-xl mx-auto bg-white shadow-md rounded-lg p-6 space-y-5">

                <h2 className="text-2xl font-semibold text-center text-[#ef4444]">Create an Account</h2>

                {/* Name */}
                <div>
                    <label className="label">
                        <span className="label-text text-[#ef4444]">Name</span>
                    </label>
                    <input
                        {...register('name')}
                        type="text"
                        placeholder="Enter your name"
                        className="input input-bordered w-full focus:border-[#ef4444] focus:ring-[#ef4444] focus:outline-none"
                    />
                </div>

                {/* Email */}
                <div>
                    <label className="label">
                        <span className="label-text text-[#ef4444]">Email</span>
                    </label>
                    <input
                        {...register('email')}
                        type="email"
                        placeholder="Enter your email"
                        className="input input-bordered w-full focus:border-[#ef4444] focus:ring-[#ef4444] focus:outline-none"
                    />
                </div>

                <div>
                    <label className="label">
                        <span className="label-text text-[#ef4444]">Upload Avatar</span>
                    </label>
                    <input
                        {...register('photo')}
                        type="file"
                        accept="image/*"
                        className="input input-bordered w-full"
                    />
                </div>

                {/* Blood Group */}
                <div>
                    <label className="label">
                        <span className="label-text text-[#ef4444]">Blood Group</span>
                    </label>
                    <select {...register('bloodGroup')} className="select select-bordered w-full focus:border-[#ef4444] focus:ring-[#ef4444] focus:outline-none">
                        <option value="">Select Blood Group</option>
                        {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(group => (
                            <option key={group} value={group}>{group}</option>
                        ))}
                    </select>
                </div>

                {/* District */}
                <div>
                    <label className="label">
                        <span className="label-text text-[#ef4444]">District</span>
                    </label>
                    <select
                        {...register('district')}
                        className="select select-bordered w-full focus:border-[#ef4444] focus:ring-[#ef4444] focus:outline-none"
                        onChange={handleDistrict}
                    >
                        <option value="">Select District</option>
                        {districts.map(dist => (
                            <option key={dist.id} value={dist.name}>{dist.name}</option>
                        ))}
                    </select>
                </div>

                {/* Upazila */}
                <div>
                    <label className="label">
                        <span className="label-text text-[#ef4444]">Upazila</span>
                    </label>
                    <select {...register('upazila')} className="select select-bordered w-full focus:border-[#ef4444] focus:ring-[#ef4444] focus:outline-none">
                        <option value="">Select Upazila</option>
                        {filteredUpazilas.map(upz => (
                            <option key={upz.id} value={upz.name}>{upz.name}</option>
                        ))}
                    </select>
                </div>

                {/* Password */}
                <div>
                    <label className="label">
                        <span className="label-text text-[#ef4444]">Password</span>
                    </label>
                    <input
                        {...register('password')}
                        type="password"
                        placeholder="Enter password"
                        className="input input-bordered w-full focus:border-[#ef4444] focus:ring-[#ef4444] focus:outline-none"
                    />
                </div>

                {/* Confirm Password */}
                <div>
                    <label className="label">
                        <span className="label-text text-[#ef4444]">Confirm Password</span>
                    </label>
                    <input
                        {...register('confirm_password')}
                        type="password"
                        placeholder="Confirm password"
                        className="input input-bordered w-full focus:border-[#ef4444] focus:ring-[#ef4444] focus:outline-none"
                    />
                </div>

                {/* Submit Button */}
                <div>
                    <button type="submit" className="btn w-full bg-[#ef4444] hover:bg-[#dc2626] text-white">
                        Register
                    </button>
                </div>

                <p className="text-sm text-center">
                    Already have an account? <Link to="/login" className="text-[#ef4444] hover:text-[#dc2626] font-semibold ml-1">Login</Link>
                </p>

            </form>
        </section>



    );
};

export default RegisterForm;
