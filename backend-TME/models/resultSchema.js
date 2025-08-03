const { mongoose } = require("mongoose");

const resultSchema = new mongoose.Schema({
  code: {
    type: Number,
    required: true,
  },

  result: {
    type: Array,
  },
});

module.exports = mongoose.model("Result", resultSchema);
