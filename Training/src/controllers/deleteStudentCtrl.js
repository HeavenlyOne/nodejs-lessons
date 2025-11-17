const createHttpError = require("http-errors");
const { deleteStudent } = require("../services/students");

const deleteStudentCtrl = async (req, res) => {
    const { id } = req.params;
    const result = await deleteStudent(id);
    if (!result) {
        // next(createHttpError(404, 'Student not found'))
        // return
        throw createHttpError(404, "Student not found");
    }
    res.status(200).json({
        status: 200,
        message: 'Student deleted',
        data: result
    })
    // res.status(204).send()
}

module.exports = deleteStudentCtrl;