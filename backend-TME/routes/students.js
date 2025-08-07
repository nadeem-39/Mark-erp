const Students = require("../models/studentSchema");
const express = require("express");
const router = express.Router();
const { validateStudentSchema } = require("../middleware");
const Attendance = require("../models/attendaceSchema");
const Fee = require("../models/feeSchema");
const Result = require("../models/resultSchema");
// const asycnWrap = require('../utils/asyncWrap.js');

router.get("/allStudents", async (req, res) => {
  let data = await Students.find({});
  // console.log(data);
  res.json(data);
});

router.post("/addStudent", async (req, res) => {
  const allData = await Students.find({});
  let sameId = false;
  allData.forEach((element) => {
    if (req.body.code == element.code) sameId = true;
  });
  if (sameId) {
    res.json({ result: "Student code is already used" });
    console.log("same id");
  } else {
    const newAttendance = Attendance({ code: req.body.code });
    const newStudent = Students(req.body);
    const newFee = Fee({ code: req.body.code });
    const newResult = Result({ code: req.body.code });
    const newStudentData = await newStudent.save();
    const newAttendanceData = await newAttendance.save();
    const newFeeData = await newFee.save();
    const newResultData = await newResult.save();
    // console.log("add student route");
    // console.log(newStudentData);
    res.json({ result: `Successfully Added Student as ${req.body.name}` });
  }

  // console.log(req.body);
});

router.get("/singleStudent/:code", async (req, res) => {
  let { code } = req.params;

  let data = await Students.findOne({ code: code });
  // console.log(data);

  res.json(data);
});

router.put("/updateStudent", async (req, res) => {
  let { formData } = req.body;

  console.log(req.body);

  let response = await Students.findOneAndUpdate(
    { code: req.body.code },
    { ...req.body }
  );
  res.json({ result: `Successfully Updated Student` });
});

router.delete("/deleteStudent/:code", async (req, res) => {
  let { code } = req.params;
  await Students.findOneAndDelete({ code: code });
  await Attendance.findOneAndDelete({ code: code });
  await Result.findOneAndDelete({ code: code });
  await Fee.findOneAndDelete({ code: code });
  res.json({ result: "Successfully Delete " + code });
});

module.exports = router;
