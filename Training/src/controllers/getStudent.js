const { getStudentById } = require('../services/students')
const createHttpError = require('http-errors')

// console.log(createHttpError)
const getStudent = async (req, res) => {
    const { id } = req.params;
    const result = await getStudentById(id);
    if (!result) {
        //1 res.status(404).json({
        //     message: "Not found"
        // })
        // return;

        //2 next(new Error('Student not found'));
        // return;
         throw createHttpError(404, 'Student not found')   
    }
    res.status(200).json({
        status: "succes",
        code: 200,
        data: {
            result,
        }
    })
    
}

module.exports = getStudent;