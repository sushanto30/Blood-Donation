import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { AuthContext } from '../Context/AuthContex';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import LogoLink from '../Components/LogoLink/LogoLink';

const Login = () => {
  const navigate = useNavigate()

  const { handleLogin } = useContext(AuthContext)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);

    handleLogin(data.email, data.password)
      .then(() => {

        toast.success('user  Login successful')
        navigate('/')
      })
      .catch(error => console.log(error))

    // এখানে API call বা Firebase login function দিতে পারো
  };

  return (
    <section className='container mx-auto mt-5'>

      <div className='bg-gray-100 p-5 mb-8 rounded-2xl '>
        <LogoLink></LogoLink>
      </div>

      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6 space-y-4">
          <h2 className="text-2xl font-bold text-center text-rose-600">Login to Your Account</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            {/* Email */}
            <div>
              <label className="label"><span className="label-text">Email</span></label>
              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /\S+@\S+\.\S+/,
                    message: "Invalid email address"
                  }
                })}
                className="input input-bordered w-full"
              />
              {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="label"><span className="label-text">Password</span></label>
              <input
                type="password"
                {...register("password", {
                  required: "Password is required"
                })}
                className="input input-bordered w-full"
              />
              {errors.password && <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>}
            </div>

            {/* Submit Button */}
            <button type="submit" className="btn bg-rose-500 text-white w-full hover:bg-rose-600">
              Login
            </button>
          </form>

          <p className="text-sm text-center">
            Don’t have an account? <a href="/register" className="text-rose-500 font-semibold">Register</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Login;
