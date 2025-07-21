import Lottie from "lottie-react";

import contract from '../../../public/Online Work.json'

const ContactUs = () => {
    return (
        <section className="py-16 bg-white max-w-5xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center text-rose-600 mb-10">Contact Us</h2>

            <div className="flex flex-col md:flex-row md:space-x-12">
                {/* Contact Form */}
                <form className="flex-1 bg-rose-50 p-8 rounded-lg shadow-md" onSubmit={(e) => e.preventDefault()}>
                    <div className="mb-6">
                        <label htmlFor="name" className="block mb-2 font-semibold text-gray-700">Name</label>
                        <input
                            type="text"
                            id="name"
                            required
                            placeholder="Your Name"
                            className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-400"
                        />
                    </div>

                    <div className="mb-6">
                        <label htmlFor="email" className="block mb-2 font-semibold text-gray-700">Email</label>
                        <input
                            type="email"
                            id="email"
                            required
                            placeholder="Your Email"
                            className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-400"
                        />
                    </div>

                    <div className="mb-6">
                        <label htmlFor="message" className="block mb-2 font-semibold text-gray-700">Message</label>
                        <textarea
                            id="message"
                            rows="5"
                            required
                            placeholder="Write your message here..."
                            className="w-full px-4 py-2 rounded border border-gray-300 resize-none focus:outline-none focus:ring-2 focus:ring-rose-400"
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        className="bg-rose-600 text-white px-6 py-3 rounded hover:bg-rose-700 transition"
                    >
                        Send Message
                    </button>
                </form>

                {/* Contact Info */}
                <div className="flex-1 mt-10 md:mt-0 bg-rose-50 p-8 rounded-lg shadow-md flex flex-col justify-center">
                    <Lottie animationData={contract} loop={true}></Lottie>
                </div>
            </div>
        </section>
    );
};

export default ContactUs;
