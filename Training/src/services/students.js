const StudentsCollection = require("../db/models/student");

const getAllStudents = async () => {
  const students = await StudentsCollection.find({});
  return students;
};

const getStudentById = async (studentId) => {
  const student = await StudentsCollection.findById(studentId);
  return student;
};

const createStudent = async (payload) => {
  const student = await StudentsCollection.create(payload);
  return student;
};
const deleteStudent = async (id) => {
  const student = await StudentsCollection.findByIdAndDelete(id);
  return student;
};
const updateStudent = async (id, data, options = {}) => {
  const student = await StudentsCollection.findByIdAndUpdate(id, data, {
    new: true,
    includeResultMetadata: true,
    ...options,
  });
  console.log(student)
  if (!student || !student.value) return null;
  return {student: student.value, isNew: Boolean(student?.lastErrorObject?.upserted)}
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  deleteStudent,
  updateStudent,
};
