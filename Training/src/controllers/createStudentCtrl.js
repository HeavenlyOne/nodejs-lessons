const { createStudent } = require("../services/students");

const createStudentCtrl = async (req, res) => {
  const result = await createStudent(req.body);
  res.status(201).json({
    statrus: 201,
    message: "Student has been successfuly created",
    data: result,
  });
};

module.exports = createStudentCtrl;
