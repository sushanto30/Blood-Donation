import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAxiosSecure from '../../Hook/useAxiosSecure';


const PublishedBlog = () => {
    const AxiosSecure = useAxiosSecure()

    const { data: blogs = [] } = useQuery({
        queryKey: ['perBlog'],
        queryFn: async () => {
            const res = await AxiosSecure.get('/publishedBlogs')
            return res.data
        }
    })

    // console.log(blogs)

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-10 mb-10 gap-4 lg:p-4 p-2'>
            {
                blogs.map((blog , ind) => <div key={ind} className="overflow-hidden transition-shadow duration-300 bg-white rounded shadow-sm">
                    <img
                        src={blog.image}
                        className="object-cover w-full h-64"
                        alt=""
                    />
                    <div className="p-5 border border-t-0">
                        <p className="mb-3 text-xs font-semibold tracking-wide uppercase">
                            <a
                                href="/"
                                className="transition-colors duration-200 text-blue-gray-900 hover:text-deep-purple-accent-700"
                                aria-label="Category"
                                title="traveling"
                            >
                                publishing
                            </a>
                            <span className="text-gray-600">— {new Date(blog.blog_create).toLocaleDateString()}</span>
                        </p>
                        <a
                            href="/"
                            aria-label="Category"
                            title="Visit the East"
                            className="inline-block mb-3 text-2xl font-bold leading-5 transition-colors duration-200 hover:text-deep-purple-accent-700"
                        >
                             {blog.title}
                        </a>
                        
                        <br />
                        <a
                            href="/"
                            aria-label=""
                            className="inline-flex items-center font-semibold transition-colors duration-200 text-deep-purple-accent-400 hover:text-deep-purple-800"
                        >
                            Learn more
                        </a>
                    </div>
                </div>)
            }
        </div>
    );
};

export default PublishedBlog;