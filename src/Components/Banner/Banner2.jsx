import React from 'react';
import { Link } from 'react-router';
import { motion } from "framer-motion";
import { FaSearch } from 'react-icons/fa';

const Banner2 = () => {
    return (
        <div className="flex flex-col-reverse md:flex-row items-center justify-between px-6 py-12 bg-red-50">


            <div className="md:w-1/2 text-center md:text-left space-y-5">
                <h1 className="text-4xl font-bold text-rose-600">
                    Need Blood Urgently?
                </h1>
                <p className="text-sm text-gray-500 max-w-xl">
                    Looking for a blood donor nearby? Our platform helps you connect with verified donors in your area quickly and safely during medical emergencies and critical situations.
                </p>
                <Link
                    to="/search"
                    className="border border-rose-500 text-rose-500 hover:bg-rose-500 hover:text-white px-6 py-3 rounded-full inline-flex items-center gap-2"
                >
                    <FaSearch className="text-lg" />
                    Search Donors
                </Link>
            </div>
            <div className="md:w-1/2 mb-8 md:mb-0">
                <motion.img
                    src='/public/blood2.jpg'
                    alt="Join as Donor"
                    className="w-[374px] max-w-md mx-auto  "
                    initial={{ x: 100 }}
                    animate={{ x: [0, 50, -50, 0] }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

            </div>
        </div>
    );
};

export default Banner2;