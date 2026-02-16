import Student from "../model/student.js";

export const createStudent = async (req, res) => {
  try {
    const data = req.decryptedData || req.body;

    console.log("DATA SAVED:", data);

    const student = await Student.create(data);
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getStudents = async (req, res) => {
  const students = await Student.find();
  res.json(students);
};

export const updateStudent = async (req, res) => {
  const updated = await Student.findByIdAndUpdate(
    req.params.id,
    req.decryptedData,
    { new: true },
  );
  res.json(updated);
};

export const deleteStudent = async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
