import { Link, useLocation } from 'react-router';
import { FaHome, FaSearch, FaBlog, FaHandHoldingHeart, FaSignInAlt, FaSignOutAlt, FaTachometerAlt } from 'react-icons/fa';
import { ToastContainer } from 'react-toastify';
import { useContext, } from 'react';
import { AuthContext } from '../../Context/AuthContex';
import LogoLink from '../LogoLink/LogoLink';

const Navbar = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const { user, handleLogout } = useContext(AuthContext)

    // console.log(user)

    

    return (
        <div className="navbar bg-white shadow-md px-4 py-2">
            <ToastContainer />
            {/* Logo */}
            <div className="dropdown dropdown-right lg:hidden">
                <label tabIndex={0} className="btn btn-ghost">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-5" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round"
                            strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </label>
                <ul tabIndex={0} className="menu dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                    {/* Mobile nav items */}
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/search">Search</Link></li>
                    <li><Link to="/blogs">Blogs</Link></li>
                    <li><Link to="/donate">Donate</Link></li>
                </ul>
            </div>
            <div className="navbar-start">
                <LogoLink></LogoLink>
            </div>

            {/* Desktop Menu */}
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-3">
                    <li>
                        <Link
                            to="/"
                            className={isActive("/") ? "text-rose-500 font-semibold" : "text-gray-700"}
                        >
                            <FaHome className="mr-1" /> Home
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/search"
                            className={isActive("/search") ? "text-rose-500 font-semibold" : "text-gray-700"}
                        >
                            <FaSearch className="mr-1" /> Search
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/publishedBlog"
                            className={isActive("/publishedBlog") ? "text-rose-500 font-semibold" : "text-gray-700"}
                        >
                            <FaBlog className="mr-1" /> Blogs
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/donate"
                            className={isActive("/donate") ? "text-rose-500 font-semibold" : "text-gray-700"}
                        >
                            <FaHandHoldingHeart className="mr-1" /> Donate
                        </Link>
                    </li>


                </ul>
            </div>

            {/* Mobile Dropdown */}
            <div className="navbar-end ">


                {
                    user?.email ? (
                        <div className="dropdown dropdown-end">
                            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                                <div className="w-10 rounded-full ring ring-rose-500 ring-offset-base-100 ring-offset-2">
                                    <img src={user?.photoURL || 'https://i.ibb.co/1mY3F6R/avatar.png'} alt="user" />
                                </div>
                            </div>
                            <ul
                                tabIndex={0}
                                className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-white rounded-box w-40 border"
                            >
                                <li>
                                    <button onClick={handleLogout} className="text-rose-500 hover:text-rose-600 flex items-center">
                                        <FaSignOutAlt className="mr-2" /> Logout
                                    </button>

                                </li>
                                <li>
                                    <Link
                                        to="/dashboard"
                                    // className={isActive("/dashboard") ? "text-rose-500 font-semibold" : "text-gray-700"}
                                    >
                                        <FaTachometerAlt className="mr-1" /> Dashboard
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    ) : (
                        <Link to="/login" className="btn btn-sm bg-rose-500 text-white hover:bg-rose-600">
                            <FaSignInAlt className="mr-1" /> Login
                        </Link>

                    )
                }

            </div>
        </div>
    );
};

export default Navbar;
