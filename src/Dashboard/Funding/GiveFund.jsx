import React, { useState } from 'react';
import FundingFrom from './FundingFrom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import money from '../../../public/Money Donation.json'
import Lottie from 'lottie-react';


const stripePromise = loadStripe(import.meta.env.VITE_STRIP_PK)

const GiveFund = () => {
    const [showForm, setShowForm] = useState(false);
    const [amount, setAmount] = useState('');
    return (

        <div className="min-h-screen   py-12 px-4">
            <div className="max-w-6xl mx-auto text-center mb-10">
                <h2 className="text-3xl font-bold text-rose-600 mb-2">
                    Help Us Make a Difference ❤️
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Your contribution helps us organize life-saving blood donation campaigns and support those in urgent need.
                </p>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-10">
                {/* Left side animation */}
                <div className="w-full md:w-1/2 flex justify-center">
                   <Lottie
                   animationData={money}
                   loop={true}
                   ></Lottie>
                </div>

                {/* Right side form */}
                <div className="w-full md:w-1/2 bg-white   rounded-lg p-0 lg:p-8">
                    {!showForm ? (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Enter Amount (in BDT)</label>
                            <input
                                type="number"
                                placeholder="Ex: 500"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-rose-400"
                            />
                            <button
                                className="bg-rose-600 hover:bg-rose-700 text-white w-full py-2 mt-4 rounded-md transition duration-300"
                                onClick={() => setShowForm(true)}
                                disabled={!amount}
                            >
                                Proceed to Pay ৳{amount || 0}
                            </button>
                        </div>
                    ) : (
                        <div>
                            <Elements stripe={stripePromise}>
                                <FundingFrom amount={parseFloat(amount)} />
                            </Elements>
                            <p className="text-xs text-center text-gray-400 mt-4">
                                🔒 Your card info is securely processed by Stripe. We do not store any card details.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            <p className="text-center text-sm text-rose-500 mt-10 font-semibold">
                Even a small fund can save a life. Thank you for your kindness!
            </p>
        </div>

 
    );
};

export default GiveFund;