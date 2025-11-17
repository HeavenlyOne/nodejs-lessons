const express = require("express")
const cors = require('cors')
const pino = require('pino-http');
const studentsRouter = require('./routers/students')

const getEnvVar = require('./utils/getEnvVar');
const errorHandler = require("./middlewares/errorHandler");
const notFoundHandler = require("./middlewares/noFoundHandler");



const PORT = Number(getEnvVar("PORT", "3000"));
// console.log(typeof(PORT))

const startServer = () => {
    const app = express()
    
    app.use(express.json());
    app.use(cors())
    
    app.use(pino({
        transport: {
            target: 'pino-pretty'
        }
    }))
    app.use((_, res, next) => {
        console.log(`Time: ${new Date().toLocaleString()}`)
        next();
    })

    // app.get("/students", getAll)
    // app.get('/students/:id', getStudent)

    app.get('/', (req, res) => {
        res.json({
        message: "Hello world"
    })
    })
    
    app.use("/students", studentsRouter)


    app.use(notFoundHandler)

    app.use(errorHandler)

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    })
}

module.exports = startServer