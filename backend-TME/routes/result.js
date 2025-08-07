const express = require("express");
const router = express.Router();
const Result = require("../models/resultSchema");
const Students = require("../models/studentSchema");
const messageFunction = require("../utils/twilioMessageConfig");

router.get("/allStudents", async (req, res) => {
  let data = await Result.find({});
  console.log(data);
  res.json(data);
});

router.get("/singleStudent/:code", async (req, res) => {
  let { code } = req.params;

  let data = await Result.findOne({ code: code });
  res.json(data);
});

router.post("/updateResultAdd/:code", async (req, res) => {
  let { code } = req.params;

  let data = await Result.findOneAndUpdate(
    { code: code },
    { result: req.body.resultArr },
    { new: true }
  );

  let LastResultInfo = req.body.resultArr[req.body.resultArr.length - 1];

  let studentData = await Students.findOne({ code: code });
  let parentNo = studentData?.fatherNo;
  let name = studentData?.name;
  let ObtainedMarks = LastResultInfo?.marksObtained;
  let totalMarks = LastResultInfo?.marksTotal;
  let topic = LastResultInfo?.topic;

  let studentMessageInfo = {
    phoneNo: parentNo,
    contentOfMsg:
      "Dear Parent\n" +
      `Your ward ${name} got marks ${ObtainedMarks}/${totalMarks} in topic ${topic} \n\nWarm Regards \n THE MARK EDUCATION`,
  };

  messageFunction(studentMessageInfo);

  res.json(data);
});

router.post("/updateResultDelete/:code", async (req, res) => {
  let { code } = req.params;

  let data = await Result.findOneAndUpdate(
    { code: code },
    { result: req.body.resultArr },
    { new: true }
  );

  res.json(data);
});
// this route is used by AddResultSubAndClass.jsx
router.post("/updateResultByComman/:code", async (req, res) => {
  let { code } = req.params;

  let oldArr = await Result.findOne({ code: code });

  oldArr.result.push(req.body.resultArr);

  let data = await Result.findOneAndUpdate(
    { code: code },
    { result: oldArr.result },
    { new: true }
  );
  console.log("result", data);

  res.json("data");
});

module.exports = router;
