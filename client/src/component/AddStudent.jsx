import { useState } from "react";
import axios from "../api/axiosInstance";

function AddStudent() {
  const [form, setForm] = useState({
    name: "",
    studentId: "",
    grade: "",
  });

  const submitHandler = async () => {
    try {
      await axios.post("/students", form);

      alert("Student added");
      window.location.reload();
    } catch (err) {
      console.log(err);
      alert("Error adding student");
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 mb-6 max-w-lg mx-auto">
      <h2 className="text-xl font-semibold mb-4">Add Student</h2>

      <input
        type="text"
        placeholder="Name"
        className="w-full border p-2 rounded mb-3"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        type="text"
        placeholder="Student ID"
        className="w-full border p-2 rounded mb-3"
        onChange={(e) => setForm({ ...form, studentId: e.target.value })}
      />

      <input
        type="text"
        placeholder="Grade"
        className="w-full border p-2 rounded mb-3"
        onChange={(e) => setForm({ ...form, grade: e.target.value })}
      />

      <button
        onClick={submitHandler}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
      >
        Add Student
      </button>
    </div>
  );
}

export default AddStudent;
