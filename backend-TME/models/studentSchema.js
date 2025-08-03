require("dotenv").config();

const { Schema, mongoose } = require("mongoose");

async function main() {
  await mongoose.connect(process.env.MONGO_URL);
}

main()
  .then(() => {
    console.log("database successfully connected Local");
  })
  .catch((err) => {
    console.log(err);
  });

const StudentSchema = new Schema({
  code: Number,
  class: Number,
  name: String,
  fatherName: String,
  fatherNo: Number,
  studentNo: Number,
  entryTime: String,
  exitTime: String,
  admissionDate: Date,
  remarks: String,
  subjects: String,
});

module.exports = mongoose.model("Students", StudentSchema);
