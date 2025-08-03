const { mongoose } = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  code: {
    type: Number,
    required: true,
  },

  attendance: {
    type: Array,
  },
});

module.exports = mongoose.model("Attendance", attendanceSchema);
