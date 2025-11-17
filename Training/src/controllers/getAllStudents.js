const { getAllStudents } = require('../services/students')

const getAll = async (req, res) => {
    const result = await getAllStudents()
    res.json({
        status: "success",
        code: 200,
        data: {
            result
        }
    })
}

module.exports = getAll