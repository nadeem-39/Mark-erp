const Students = require("../models/attendaceSchema");
const express = require("express");
const router = express.Router();
const Attendance = require("../models/attendaceSchema");
const messageFunction = require("../utils/twilioMessageConfig");

router.get("/allStudents", async (req, res) => {
  let data = await Attendance.find({});
  console.log(data);
  res.json(data);
});

router.post("/updateAttendace", async (req, res) => {
  let { presentStudents, absentStudents } = req.body;
  //   console.log(presentStudents, absentStudents);

  absentStudents.forEach(async (element) => {
    let studentAttendaceData = await Attendance.findOne({ code: element.code });
    let now = new Date();
    now = now.toDateString();
    let attendanceArray = studentAttendaceData.attendance;
    if (
      attendanceArray.length == 0 ||
      attendanceArray[attendanceArray.length - 1]?.Date != now
    ) {
      console.log(
        "attendance last",
        attendanceArray[attendanceArray.length - 1]
      );
      console.log("attendace now", now);

      attendanceArray.push({ Date: now, status: false });

      let result = await Attendance.findOneAndUpdate(
        { code: element.code },
        { attendance: attendanceArray },
        { new: true }
      );
    }

    // console.log(result);
  });

  presentStudents.forEach(async (element) => {
    let studentAttendaceData = await Attendance.findOne({ code: element.code });
    let now = new Date();
    now = now.toDateString();
    let attendanceArray = studentAttendaceData.attendance;
    if (
      attendanceArray.length == 0 ||
      attendanceArray[attendanceArray.length - 1]?.Date != now
    ) {
      attendanceArray.push({ Date: now, status: true });
      // console.log(attendanceArray);

      let result = await Attendance.findOneAndUpdate(
        { code: element.code },
        { attendance: attendanceArray },
        { new: true }
      );
    }

    // console.log(result);
  });

  res.send("data");
});

router.get("/singleStudent/:code", async (req, res) => {
  let { code } = req.params;

  let data = await Attendance.findOne({ code: code });
  res.json(data);
});

module.exports = router;
