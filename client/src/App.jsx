import { useEffect } from "react";
import axios from "./api/axiosInstance";
import StudentTable from "./component/studenTable.jsx";
import AddStudent from "./component/AddStudent.jsx";

function App() {
  useEffect(() => {
    axios.post("/auth/token", {
      client_id: "myclient",
      client_secret: "mysecret",
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Student Management
      </h1>

      <AddStudent />
      <StudentTable />
    </div>
  );
}

export default App;
