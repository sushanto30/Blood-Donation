import { useMutation, useQuery } from '@tanstack/react-query';
import React, { useState, useMemo, useContext } from 'react';
import useAxiosSecure from '../../Hook/useAxiosSecure';
import Swal from 'sweetalert2';
import useUserRole from '../../Components/UserRole/useUserRole';
// import { FaDeleteLeft } from 'react-icons/fa6';
import { FaTrash } from 'react-icons/fa';
import { AuthContext } from '../../Context/AuthContex';

const AllBlogs = () => {

    const AxiosSecure = useAxiosSecure();
    const [filter, setFilter] = useState("all");
    const { role, isRoleLoading } = useUserRole()
    // console.log(role)
    const {user}=useContext(AuthContext)

    const { data: AllBlogs = [], isLoading, refetch } = useQuery({
        queryKey: ['blog' , user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await AxiosSecure.get(`/all-blogs?email=${user?.email}`);
            return res.data;
        }
    });


    const filteredBlogs = useMemo(() => {
        if (filter === 'all') {
            return AllBlogs;
        } else {
            return AllBlogs.filter(blog => blog.blog_status === filter);
        }
    }, [AllBlogs, filter]);

    const publishMutation = useMutation({
        mutationFn: async ({ id, action }) => {
            const res = await AxiosSecure.put(`/publish-blog/${id}`, { action });
            return res.data;
        },
        onSuccess: () => {
            Swal.fire({
                title: "Blog status updated!",
                icon: "success",
            });
            refetch();
        },
        onError: () => {
            Swal.fire({
                icon: "error",
                title: "Failed to update blog status!",
            });
        },
    });

    const handlePublish = (id, action) => {
        publishMutation.mutate({ id, action });
    };

    const handleDelete = async (id) => {
        const confirm = await Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete it!",
        });

        if (confirm.isConfirmed) {
            const res = await AxiosSecure.delete(`/blog-delete/${id}`);
            if (res.data.deletedCount > 0) {
                Swal.fire("Deleted!", "Blog has been deleted.", "success");
                refetch();
            }
        }
    };

    const handleChange = (e) => {
        setFilter(e.target.value);
    };

    if (isLoading) {
        return <p className='text-center py-10'>Loading...</p>;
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
                            {filteredBlogs.map((blog, index) => (
                                <tr key={blog._id} className="border-t">
                                    <td className="py-2 px-4">{index + 1}</td>
                                    <td className="py-2 px-4">{blog.title}</td>
                                    <td className="py-2 px-4">
                                        <span className={`px-2 py-1 rounded text-white text-sm ${blog.blog_status === "draft" ? "bg-yellow-500" : "bg-green-600"}`}>
                                            {blog.blog_status}
                                        </span>
                                    </td>
                                    {
                                        !isRoleLoading && role === 'volunteer' ? '' : 
                                        <td className="py-2 px-4 flex gap-3 sm:items-center">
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
                                                    Unpublish
                                                </button>
                                            )}

                                            <button
                                                onClick={() => handleDelete(blog._id)}
                                                 
                                            >
                                                  <FaTrash />
                                            </button>
                                        </td>
                                    }
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredBlogs.length === 0 && (
                        <p className='text-center py-6 text-gray-500'>No blogs found for this filter.</p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default AllBlogs;
