import { useMutation, useQuery } from '@tanstack/react-query';
import React, { useEffect, useState } from 'react';
import useAxiosSecure from '../../Hook/useAxiosSecure';
import Swal from 'sweetalert2';

const AllBlogs = () => {

    const AxiosSecure = useAxiosSecure()
    const [filter, setFilter] = useState("all");
    const [blogs, setBlogs] = useState([])

    const { data: AllBlogs = [], refetch } = useQuery({
        queryKey: ['blog'],
        queryFn: async () => {
            const res = await AxiosSecure.get('/all-blogs')
            return res.data
        }

    })

    useEffect(() => {
        if (filter === 'all') {
            setBlogs(AllBlogs);
        } else {
            const filtered = AllBlogs.filter(blog => blog.blog_status === filter);
            setBlogs(filtered);
        }
    }, [AllBlogs, filter]);



    const publishMutation = useMutation({
        mutationFn: async ({ id, action }) => {

            console.log(id)
            console.log(action)

            const res = await AxiosSecure.put(`/publish-blog/${id}`, { action }); // ✅ API: PUT /publish-blog/:id
            return res.data;
        },
        onSuccess: () => {
            Swal.fire({
                title: "Blog published successfully!",
                icon: "success",
                draggable: true
            });
            refetch();
        },
        onError: () => {
            Swal.fire({
                icon: "error",
                title: "Failed to publish the blog!",

            });
        },
    });

    const handlePublish = (id, action) => {

        publishMutation.mutate({ id, action });
    };


    const handleChange = (e) => {
        const item = e.target.value
        setFilter(item);



    };

    const handleDelete = async (id) => {

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then(async (result) => {
            if (result.isConfirmed) {

                const res = await AxiosSecure.delete(`/blog-delete/${id}`)

                console.log(res)
                if (res.data.deletedCount > 0) {
                    Swal.fire({
                        title: "Deleted!",
                        text: "Your file has been deleted.",
                        icon: "success"
                    });
                     refetch()
                }



            }
        });


       

    }


    if (!blogs) {
        return 'load..........'
    }



    return (
        <section className='mt-10'>

            <div className="flex justify-end mb-4">
                <label className="mr-2 font-medium text-gray-600">Filter by:</label>
                <select
                    value={filter}
                    onChange={handleChange}
                    className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500"
                >
                    <option value="all">All</option>
                    <option value="draft">Draft</option>
                    <option value="publish">Published</option>
                </select>
            </div>

            <div className="p-4">
                <h2 className="text-2xl font-semibold mb-6">All Blogs</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white border border-gray-300">
                        <thead>
                            <tr className="bg-gray-100 text-left">
                                <th className="py-2 px-4 border-b">#</th>
                                <th className="py-2 px-4 border-b">Title</th>
                                <th className="py-2 px-4 border-b">Status</th>
                                <th className="py-2 px-4 border-b">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {blogs.map((blog, index) => (
                                <tr key={blog._id} className="border-t">
                                    <td className="py-2 px-4">{index + 1}</td>
                                    <td className="py-2 px-4">{blog.title}</td>
                                    <td className="py-2 px-4">
                                        <span
                                            className={`px-2 py-1 rounded text-white text-sm ${blog.blog_status === "draft"
                                                ? "bg-yellow-500"
                                                : "bg-green-600"
                                                }`}
                                        >
                                            {blog.blog_status}
                                        </span>
                                    </td>
                                    <td className="py-2 px-4">
                                        {blog.blog_status === "draft" ? (
                                            <button
                                                onClick={() => handlePublish(blog._id, 'publish')}
                                                className="px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                                            >
                                                Publish
                                            </button>
                                        ) : (
                                            <button
                                                onClick={() => handlePublish(blog._id, 'draft')}
                                                className="px-4 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                                            >
                                                Unpublished
                                            </button>
                                        )}

                                        <button
                                            onClick={() => handleDelete(blog._id)}
                                            className="ml-3 px-4 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 transition duration-200 shadow-sm">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

        </section>
    );
};

export default AllBlogs;