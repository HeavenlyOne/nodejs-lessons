const createHttpError = require("http-errors");
const { updateStudent } = require("../services/students");

const patchStudentCtrl = async (req, res, next) => {
  const { id } = req.params;
    const result = await updateStudent(id, req.body);
    console.log(result)
  if (!result) {
    throw createHttpError(404, "Student not found");
  }
  res.json({
    status: 200,
    message: "Successfuly patched a student",
    data: result.student,
  });
};

module.exports = patchStudentCtrl;