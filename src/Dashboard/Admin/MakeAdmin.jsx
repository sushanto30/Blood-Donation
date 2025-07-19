import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
 
import useAxiosSecure from "../../Hook/useAxiosSecure";


const MakeAdmin = () => {
    const [email, setEmail] = useState("");
    const [searchEmail, setSearchEmail] = useState("");
    const AxiosSecure = useAxiosSecure()

    const { data: user, isLoading, refetch, isFetching } = useQuery({
        queryKey: ["userByEmail", searchEmail],
        enabled: !!searchEmail,
        queryFn: async () => {
            const res = await AxiosSecure.get(`/users?email=${email}`);
            return res.data;
        },

    });

    const {
        mutate: makeAdmin,
        isPending,
        isSuccess,
        data: adminResult,
    } = useMutation({
        mutationFn: async() => {
            const res = await AxiosSecure.patch(`/make-admin`, { email });
            return res.data;
        },
        onSuccess: () => {
            refetch();
        },
    });

    const handleSearch = (e) => {
        e.preventDefault();
        
        setSearchEmail(email);
    };

    return (
        <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow mt-10">
            <h2 className="text-2xl font-bold mb-4 text-center text-rose-600">Make Admin</h2>

            <form onSubmit={handleSearch} className="mb-4">
                <input
                    type="email"
                    placeholder="Enter user email"
                    className="w-full p-2 border border-gray-300 rounded mb-2"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <button
                    type="submit"
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded"
                >
                    Search User
                </button>
            </form>

            {isLoading || isFetching ? (
                <p className="text-center text-gray-600">Loading user...</p>
            ) : user && user?.email ? (
                <div className="bg-rose-100 p-3 rounded text-center mb-3">
                    <p><span className="font-semibold">Name:</span> {user.displayName || "N/A"}</p>
                    <p><span className="font-semibold">Email:</span> {user.email}</p>
                    <p><span className="font-semibold">Role:</span> {user.role || "user"}</p>

                    {user.role !== "admin" ? (
                        <button
                            onClick={() => makeAdmin(user.email)}
                            disabled={isPending}
                            className="mt-3 bg-rose-500 hover:bg-rose-600 text-white py-1 px-4 rounded"
                        >
                            {isPending ? "Making Admin..." : "Make Admin"}
                        </button>
                    ) : (
                        <p className="text-green-600 font-medium mt-2">Already Admin</p>
                    )}
                </div>
            ) : searchEmail ? (
                <p className="text-center text-red-500">User not found.</p>
            ) : null}

            {isSuccess && adminResult?.modifiedCount > 0 && (
                <p className="text-green-600 text-center">Successfully made admin!</p>
            )}
        </div>
    );
};

export default MakeAdmin;
