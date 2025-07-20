import React from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const MyEditor = ({ value, onChange }) => {
  return (
    <div className="my-4">
      <ReactQuill
        theme="snow"
        value={value}
        onChange={onChange}
        placeholder="Type your message here..."
        className="bg-white rounded-md  w-max"
      />
    </div>
  );
};

export default MyEditor;
