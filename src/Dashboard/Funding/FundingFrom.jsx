import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import React, { useContext, useState } from 'react';
import useAxiosSecure from '../../Hook/useAxiosSecure';
import { AuthContext } from '../../Context/AuthContex';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router';

const FundingFrom = ({ amount }) => {

    const stripe = useStripe()
    const element = useElements()
    const AxiosSecure = useAxiosSecure()
    const { user } = useContext(AuthContext)
    const navigate = useNavigate()

    const [messages, SetMessages] = useState()

    const handleSubmit = async (e) => {
        e.preventDefault()

        const card = element.getElement(CardElement)
        if (!card) {
            return ' no card'
        }

        const { error, paymentMethod } = await stripe.createPaymentMethod({
            type: 'card',
            card
        })

        if (error) {
            SetMessages(error.message)
        }
        else {
            SetMessages(' ')
            // console.log('pay card ', paymentMethod)
        }

        const res = await AxiosSecure.post('/create-payment-intent', { amount })

        const clientSecret = res.data.client_secret

         

        const { paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card,
                billing_details: {
                    name: user?.displayName,
                    email: user?.email
                }
            }
        })

        if (error) {
            console.log('error', error.message)
        }
        else if (paymentIntent.status === 'succeeded') {
             
            const fundData = {
                Donor_Name: user?.displayName,
                Donor_email: user?.email,
                Amount: amount,
                transactionId: paymentMethod.id,
                create_at: new Date().toISOString()
            }

            const SaveFundInfo = await AxiosSecure.post('/saveFund', fundData)

            if (SaveFundInfo.data.insertedId) {
                Swal.fire({
                    title: "Payment Successful",
                    icon: "success",
                    draggable: true
                });
                navigate('/')

            }

             
        }

    }

   
    return (
        <div>
            <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-md space-y-4 border">
                <h3 className="text-xl font-semibold text-gray-700 text-center">Enter your card details</h3>

                <div className="p-4 border rounded-md shadow-sm">
                    <CardElement
                        className=" p-0 lg:p-2"
                        options={{
                            style: {
                                base: {
                                    fontSize: '16px',
                                    color: '#32325d',
                                    '::placeholder': { color: '#aab7c4' },
                                },
                                invalid: {
                                    color: '#fa755a',
                                },
                            },
                        }}
                    />
                </div>

                <button
                    type="submit"
                    disabled={!stripe}
                    className={`w-full py-2 px-4 rounded-md text-white transition duration-200 ${!stripe ? 'bg-gray-400 cursor-not-allowed' : 'bg-rose-600 hover:bg-rose-700'
                        }`}
                >
                    Pay ${amount}
                </button>
                {messages && <p className='text-sm text-red-400'>{messages}</p>}
            </form>

        </div>
    );
};

export default FundingFrom;