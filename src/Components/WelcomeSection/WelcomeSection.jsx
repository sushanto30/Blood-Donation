import { useContext } from "react";
// import { AuthContext } from "../../providers/AuthProvider";
import { FaHandHoldingHeart } from "react-icons/fa";
import {motion}  from "framer-motion";
import { AuthContext } from "../../Context/AuthContex";

const WelcomeSection = ({ role }) => {
    const { user } = useContext(AuthContext);

    return (
        <div className="text-center py-8 px-4 bg-gradient-to-r from-rose-100 to-rose-200 rounded-2xl shadow-lg   mx-auto">
            <div className="md:text-2xl lg:text-4xl text-rose-600 mb-4 flex justify-center items-center gap-3 font-bold">
                <FaHandHoldingHeart className="text-rose-500" />
                Welcome,{" "}
                <motion.span
                    initial={{ scale: 1 }}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                    className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 bg-clip-text text-transparent"
                >
                    {user?.displayName || "User"}
                </motion.span>
                !
            </div>

            <p className="text-gray-700 text-lg max-w-xl mx-auto">
                You're logged in as <span className="font-semibold text-rose-500">{role || "User"}</span>.
                We appreciate your presence. Whether you're here to donate, receive, manage, or help — you're a vital part of our mission to save lives!
            </p>
        </div>
    );
};

export default WelcomeSection;
