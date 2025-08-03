const { mongoose } = require("mongoose");

const feeSchema = new mongoose.Schema({
  code: {
    type: Number,
    required: true,
  },

  fee: {
    type: Array,
  },
});

module.exports = mongoose.model("Fee", feeSchema);
