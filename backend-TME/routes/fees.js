const express = require("express");
const router = express.Router();
const Fees = require("../models/feeSchema");

router.get("/allStudents", async (req, res) => {
  let data = await Fees.find({});
  // console.log(data);
  res.json(data);
});

router.get("/singleStudent/:code", async (req, res) => {
  let { code } = req.params;

  let data = await Fees.findOne({ code: code });
  res.json(data);
});

router.post("/updateFee/:code", async (req, res) => {
  let { code } = req.params;

  let data = await Fees.findOneAndUpdate(
    { code: code },
    { fee: req.body.feeArr }
  );
  res.json(data);
});

module.exports = router;
