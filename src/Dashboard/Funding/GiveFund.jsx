import React, { useState } from 'react';
import FundingFrom from './FundingFrom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
// import money from '../../../public/Money Donation.json'
import Lottie from 'lottie-react';


const stripePromise = loadStripe(import.meta.env.VITE_STRIP_PK)

const GiveFund = () => {
    const [showForm, setShowForm] = useState(false);
    const [amount, setAmount] = useState('');
    return (

 
        <div className="p-4">
            {!showForm && (
                <div>
                    <input
                        type="number"
                        placeholder="Enter amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="border p-2"
                    />
                    <button className="btn ml-2"
                     onClick={() => setShowForm(true)}
                      disabled={!amount}>
                        Proceed to Pay
                    </button>
                </div>
             )}

           <Elements stripe={stripePromise}>
             {showForm && <FundingFrom amount={parseFloat(amount)}></FundingFrom>}
           </Elements>
        </div>
    );
};

export default GiveFund;