const createHttpError = require("http-errors");
const { updateStudent } = require("../services/students");

const upsertStudentCtrl = async (req, res, next) => {
    const { id } = req.params;
    const result = await updateStudent(id, req.body, { upsert: true });
    console.log(result)
    if (!result) {
        next(createHttpError(404, 'Student not found'));
        return;
    }
    const status = result.isNew ? 201 : 200;

    res.status(status).json({
        status,
        message: "Student has been successfuly updated",
        data: result.student,
    })
}

module.exports = upsertStudentCtrl;