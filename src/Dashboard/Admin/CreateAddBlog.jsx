import React, { useState, useRef } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { ImageConvert } from "../../utilits/ImageConvert";
import useAxiosSecure from "../../Hook/useAxiosSecure";
import Swal from "sweetalert2";
 

const CreateAddBlog = () => {


  const AxiosSecure = useAxiosSecure()
  const [title, setTitle] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [content, setContent] = useState("");
  const quillRef = useRef(null);



  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        // uploading state শুরু করো চাইলে
        const imageURL = await ImageConvert(file);
        setImagePreview(imageURL); // preview দেখাবে uploaded image এর
        setImage(imageURL); // এই image url submit এর সময় ব্যবহার করবা
      } catch (err) {
        console.error("❌ Image upload failed:", err);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Title:", title);
    console.log("Image File:", image);
    // console.log( content);
    const htmlString = content;
    const plainText = htmlString.replace(/<[^>]+>/g, '');

    console.log("Content:", plainText);

    const blogInfo = {
      title, image,
      content: plainText,
      blog_status: 'draft',
      blog_create: new Date().toISOString()
    }


    try {
      const result = await AxiosSecure.post('/addBlog', blogInfo)
      if (result.data.insertedId) {
        Swal.fire({
          title: "Drag me!",
          icon: "success",
          draggable: true
        });
      }
     

    }
    catch (err) {
      console.log(err)
    }
     

    // এখানে ইমেজ ও কন্টেন্ট API দিয়ে পাঠানো যাবে
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl mx-auto p-8 bg-white rounded-lg shadow-lg"
    >
      <h2 className="text-3xl font-bold mb-8 text-gray-800">Create Blog Post</h2>

      {/* Title */}
      <label className="block mb-2 font-semibold text-gray-700">Title</label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        placeholder="Enter blog title"
        className="w-full p-3 border border-gray-300 rounded-md mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {/* Image Upload */}
      <label className="block mb-2 font-semibold text-gray-700">Cover Image</label>
      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="mb-4"
      />
      {imagePreview && (
        <img
          src={imagePreview}
          alt="Preview"
          className="mb-6 w-full h-64 object-cover rounded-md"
        />
      )}

      {/* Rich Text Editor */}
      <label className="block mb-2 font-semibold text-gray-700">Content</label>
      <ReactQuill
        ref={quillRef}
        theme="snow"
        value={content}
        onChange={setContent}
        placeholder="Write your blog content here..."
        style={{ height: "300px", marginBottom: "1.5rem" }}
        className="rounded-md"
      />

      <button
        type="submit"
        className="w-full py-4 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition mt-8"
      >
        Publish
      </button>
    </form>
  );
};

export default CreateAddBlog;
