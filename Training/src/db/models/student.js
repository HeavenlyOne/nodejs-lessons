const { model, Schema } = require('mongoose')

const studentSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  gender: {
    type: String,
    required: true,
    enum: ["male", "female", 'helicopter'],
    },
    avgMark: {
        type: Number,
        required: true,
    },
    onDuty: {
        type: Boolean,
        required: true,
        default: false
    }
}, { timestamps: true, versionKey: false });

const StudentsCollection = model('student', studentSchema);

module.exports = StudentsCollection;