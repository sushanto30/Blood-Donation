import React from 'react';
import { Link } from 'react-router';
import { motion } from "framer-motion";
import { FaHandHoldingHeart } from 'react-icons/fa';

const Banner1 = () => {
    return (
        <div className="flex flex-col-reverse md:flex-row items-center justify-between px-6 py-12 bg-red-50">


            <div className="md:w-1/2 text-center md:text-left space-y-5">
                <h1 className="text-4xl font-bold text-rose-600">
                    Become a Lifesaver
                </h1>
                <p className="text-sm text-gray-500 max-w-xl">
                    Every drop of blood can save a life. Join our donor network today and <br /> help patients in need during emergencies and surgeries.
                </p>
                <Link
                    to="/register"
                    className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-full inline-flex items-center gap-2"
                >
                    <FaHandHoldingHeart className="text-lg" />
                    Join as a Donor
                </Link>
            </div>
            <div className="md:w-1/2 mb-8 md:mb-0">
                <motion.img
                    src='/public/blood 1.jpg'
                    alt="Join as Donor"
                    className="w-full max-w-md mx-auto"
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

export default Banner1;