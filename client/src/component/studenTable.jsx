import { useEffect, useState } from "react";
import axios from "../api/axiosInstance";

function StudentTable() {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    try {
      const res = await axios.get("/students");
      console.log("Students API response:", res.data); // add this
      setStudents(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteStudent = async (id) => {
    try {
      await axios.delete(`/students/${id}`);
      fetchStudents();
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Students List</h2>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 border">Name</th>
            <th className="p-3 border">ID</th>
            <th className="p-3 border">Grade</th>
            <th className="p-3 border">Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s._id} className="text-center hover:bg-gray-50">
              <td className="p-3 border">{s.name}</td>
              <td className="p-3 border">{s.studentId}</td>
              <td className="p-3 border">{s.grade}</td>
              <td className="p-3 border">
                <button
                  onClick={() => deleteStudent(s._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
