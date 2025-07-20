 // hooks/useDeleteItem.js
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import useAxiosSecure from "./useAxiosSecure";

const useDeleteItem = (refetch) => {
  const AxiosSecure = useAxiosSecure();

  const mutation = useMutation({
    mutationFn: async ( id ) => {
        console.log(id)
      const res = await AxiosSecure.delete(`/Delete-request/${id}`);
      return res.data;
    },
    onSuccess: (data) => {
      if (data.deletedCount > 0) {
        toast.success("Deleted successfully");
        refetch?.(); // Optional
      } else {
        toast.error("No item deleted");
      }
    },
    onError: () => {
      toast.error("Delete failed");
    },
  });

  return mutation;
};

export default useDeleteItem;
