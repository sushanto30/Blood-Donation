import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { useParams } from 'react-router';
import useAxiosSecure from '../../Hook/useAxiosSecure';

const BlogDetails = () => {


    const { id } = useParams()
    const AxiosSecure = useAxiosSecure()

    console.log(id)
    const { data: Blogs } = useQuery({
        queryKey: ['oneBlog'],
        queryFn: async () => {
            const res = await AxiosSecure.get(`/blog/${id}`)
            return res.data
        }
    })

    console.log(Blogs)

    return (
        <div className="max-w-4xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">{Blogs?.title}</h1>

            <div className="flex items-center text-sm text-gray-500 mb-6">
                <img src='/user profile.avif' className="w-8 h-8 rounded-full mr-2" alt="author" />
                <span className="mr-2">By Sushanto pal</span>
                <span className="mr-2">| {new Date(Blogs?.blog_create).toLocaleDateString()}</span>
                <span className="mr-2">| 👁️ 10</span>
                {/* <span>| 💬 {comments.length}</span> */}
            </div>

            <p className="text-gray-700 mb-6">{Blogs?.description}</p>
            <img src={Blogs?.image} alt="Blog" className="rounded-lg mb-6" />

            <div className="text-gray-700 leading-relaxed space-y-4">
                {Blogs?.content.split('\n').map((para, idx) => (
                    <p key={idx}>{para}</p>
                ))}
            </div>

            <hr className="my-10" />

            <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4">4 Comments</h3>
                {/* {comments.map((c, i) => ( */}
                    <div className="mb-6">
                        <div className="flex items-center mb-2">
                            <img src='/public/user profile.avif' className="w-10 h-10 rounded-full mr-3" alt="user" />
                            <div>
                                <p className="font-medium"> supallod pal </p>
                                <p className="text-sm text-gray-500">{new Date().toLocaleString()}</p>
                            </div>
                        </div>
                        <p className="text-gray-700 ml-14"> This article really made me think differently about customer reviews. Very insightful!</p>
                        <button className="text-blue-500 text-sm ml-14 mt-1">Reply</button>
                    </div>
                    <div className="mb-6">
                        <div className="flex items-center mb-2">
                            <img src='/public/user profile.avif' className="w-10 h-10 rounded-full mr-3" alt="user" />
                            <div>
                                <p className="font-medium"> Naimur Rahman </p>
                                <p className="text-sm text-gray-500">{new Date().toLocaleString()}</p>
                            </div>
                        </div>
                        <p className="text-gray-700 ml-14"> Great write-up. It’d be great to see some examples of checkout pages done right.</p>
                        <button className="text-blue-500 text-sm ml-14 mt-1">Reply</button>
                    </div>
                    <div className="mb-6">
                        <div className="flex items-center mb-2">
                            <img src='/public/user profile.avif' className="w-10 h-10 rounded-full mr-3" alt="user" />
                            <div>
                                <p className="font-medium"> Zecika Farnades </p>
                                <p className="text-sm text-gray-500">{new Date().toLocaleString()}</p>
                            </div>
                        </div>
                        <p className="text-gray-700 ml-14"> This article really made me think differently about customer reviews. Very insightful!</p>
                        <button className="text-blue-500 text-sm ml-14 mt-1">Reply</button>
                    </div>
                {/* ))} */}
            </div>

            <div>
                <h3 className="text-xl font-semibold mb-4">Leave a comment</h3>
                <form className="space-y-4">
                    <div className="flex gap-4">
                        <input
                            type="text"
                            placeholder="Your Name *"
                            className="w-full p-2 border rounded"
                            required
                        />
                        <input
                            type="email"
                            placeholder="Your Email *"
                            className="w-full p-2 border rounded"
                            required
                        />
                    </div>
                    <textarea
                        rows="4"
                        placeholder="Your Comment *"
                        className="w-full p-2 border rounded"
                        required
                    ></textarea>
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
                    >
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
};

export default BlogDetails;