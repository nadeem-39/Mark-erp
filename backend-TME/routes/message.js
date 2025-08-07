const express = require("express");
const router = express.Router();

const Student = require("../models/studentSchema");
const messageFunction = require("../utils/twilioMessageConfig");

router.post("/messageToParents", async (req, res) => {
  let messageContent = req.body.content;
  let allStudent = await Student.find({});
  allStudent.forEach((student) => {
    messageFunction({
      phoneNo: student.fatherNo,
      contentOfMsg: messageContent,
    });
  });
  //   console.log(messageContent);

  res.json("Successfully message delivered");
});
router.post("/messageToStudents", async (req, res) => {
  let messageContent = req.body.content;
  let allStudent = await Student.find({});
  allStudent.forEach((student) => {
    messageFunction({
      phoneNo: student.studentNo,
      contentOfMsg: messageContent,
    });
  });

  //   console.log(messageContent);
  res.json("Successfully message delivered");
});

module.exports = router;
