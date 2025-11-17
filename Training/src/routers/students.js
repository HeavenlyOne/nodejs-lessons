const { Router } = require('express');
const getAll = require('../controllers/getAllStudents');
const getStudent = require('../controllers/getStudent');
const ctrlWrapper = require('../utils/ctrlWrapper');
const createStudentCtrl = require('../controllers/createStudentCtrl');
const deleteStudentCtrl = require('../controllers/deleteStudentCtrl');
const upsertStudentCtrl = require('../controllers/upsertStudentCtrl');
const patchStudentCtrl = require('../controllers/patchStudentCtrl');


const router = Router();

router.get("/", ctrlWrapper(getAll));

router.get("/:id", ctrlWrapper(getStudent));

router.post("/", ctrlWrapper(createStudentCtrl))

router.delete("/:id", ctrlWrapper(deleteStudentCtrl))

router.put("/:id", ctrlWrapper(upsertStudentCtrl))

router.patch("/:id", ctrlWrapper(patchStudentCtrl))

module.exports = router;