import React from 'react';
import LogoLink from '../Components/LogoLink/LogoLink';
import { Link, Outlet, useLocation } from 'react-router';
import { FaHandHoldingHeart, FaHistory, FaHome, FaPlusCircle, FaTint, FaUser, FaUsers, FaUserShield } from 'react-icons/fa';
import useUserRole from '../Components/UserRole/useUserRole';

const DashboardLayout = () => {

    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const { role, isRoleLoading } = useUserRole()

    // console.log(role)



    return (
        <section className='container mx-auto'>
            <div className="drawer lg:drawer-open">
                <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

                <div className="drawer-content flex flex-col">

                    {/* Navbar */}
                    <div className="  bg-base-300 w-full">
                        <div className="flex flex-row justify-center items-center lg:hidden">
                            <label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    className="inline-block h-6 w-6 stroke-current"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    ></path>
                                </svg>
                            </label>
                            <div className="mx-2 flex-1 px-2"> Dashboard</div>
                        </div>

                    </div>
                    <Outlet></Outlet>
                </div>

                <div className="drawer-side">
                     
                    <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay">
                     
                    </label>
                    <ul className="menu bg-base-200 text-base-content min-h-full w-80 p-4">
                        {/* Sidebar content here */}
                        <div className='mb-2'>
                            <LogoLink></LogoLink>
                        </div>
                        <li>
                            <Link
                                to="/dashboard"
                                className={isActive("/dashboard") ? "text-rose-500 font-semibold" : "text-gray-700"}
                            >
                                <FaUser className="mr-1" /> My Profile
                            </Link>
                        </li>

                        {
                            !isRoleLoading && role === 'donor' && <>
                                <li>
                                    <Link
                                        to="/dashboard/home"
                                        className={isActive("/dashboard/home") ? "text-rose-500 font-semibold flex items-center" : "text-gray-700 flex items-center"}
                                    >
                                        <FaHome className="mr-1" /> Dashboard Home
                                    </Link>
                                </li>



                                <li>
                                    <Link
                                        to="/dashboard/my-donation-requests"
                                        className={isActive("/dashboard/my-donation-requests") ? "text-rose-500 font-semibold" : "text-gray-700"}
                                    >
                                        <FaTint className="mr-1" /> My Donation Requests
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/dashboard/create-donation-request"
                                        className={isActive("/dashboard/create-donation-request") ? "text-rose-500 font-semibold" : "text-gray-700"}
                                    >
                                        <FaPlusCircle className="mr-1" /> Create Donation Request
                                    </Link>
                                </li>



                            </>
                        }

                        {
                            !isRoleLoading && (role === 'admin' || role === 'volunteer') && <>

                                <li>
                                    <Link
                                        to="/dashboard/admin-home"
                                        className={
                                            isActive("/dashboard/admin-home")
                                                ? "text-rose-500 font-semibold flex items-center"
                                                : "text-gray-700 flex items-center"
                                        }
                                    >
                                        <FaHome className="mr-1" /> Admin Home
                                    </Link>
                                </li>

                                <li>
                                    <Link
                                        to="/dashboard/all-donation-requests"
                                        className={isActive("/dashboard/all-donation-requests") ? "text-rose-500 font-semibold flex items-center" : "text-gray-700 flex items-center"}
                                    >
                                        <FaTint className="mr-1" /> All Donation Requests
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/dashboard/all-blogs"
                                        className={
                                            isActive("/dashboard/all-blogs")
                                                ? "text-rose-500 font-semibold flex items-center"
                                                : "text-gray-700 flex items-center"
                                        }
                                    >
                                        <FaTint className="mr-1" /> All Blogs
                                    </Link>
                                </li>

                            </>
                        }

                        {
                            !isRoleLoading && role === 'admin' && <>

                                <li>
                                    <Link
                                        to="/dashboard/make-admin"
                                        className={isActive("/dashboard/make-admin") ? "text-rose-500 font-semibold flex items-center" : "text-gray-700 flex items-center"}
                                    >
                                        <FaUserShield className="mr-1" /> Make Admin
                                    </Link>
                                </li>

                                <li>
                                    <Link
                                        to="/dashboard/all-users"
                                        className={isActive("/dashboard/all-users") ? "text-rose-500 font-semibold flex items-center" : "text-gray-700 flex items-center"}
                                    >
                                        <FaUsers className="mr-1" /> All Users
                                    </Link>
                                </li>

                                <li>
                                    <Link
                                        to="/dashboard/add-Blog"
                                        className={
                                            isActive("/dashboard/add-Blog")
                                                ? "text-rose-500 font-semibold flex items-center"
                                                : "text-gray-700 flex items-center"
                                        }
                                    >
                                        <FaTint className="mr-1" /> Add Blog
                                    </Link>
                                </li>



                                <li>
                                    <Link
                                        to="/dashboard/funding-history"
                                        className={
                                            isActive("/dashboard/funding-history")
                                                ? "text-rose-500 font-semibold flex items-center"
                                                : "text-gray-700 flex items-center"
                                        }
                                    >
                                        <FaHistory className="mr-1" /> Funding History
                                    </Link>
                                </li>
                            </>
                        }



                        <li>
                            <Link
                                to="/dashboard/give-fund"
                                className={
                                    isActive("/dashboard/give-fund")
                                        ? "text-rose-500 font-semibold flex items-center"
                                        : "text-gray-700 flex items-center"
                                }
                            >
                                <FaHandHoldingHeart className="mr-1" /> Give Fund
                            </Link>
                        </li>


                    </ul>
                </div>
            </div>
        </section>
    );
};

export default DashboardLayout;