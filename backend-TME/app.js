const express = require("express");
const app = express();
const Student = require("./models/studentSchema");
const studentRoute = require("./routes/students");
const attendanceRoute = require("./routes/attendance");
const resultRoute = require("./routes/result");
const feeRoute = require("./routes/fees");
const messageRoute = require("./routes/message");
const methodOverride = require("method-override");
const path = require("path");
const ejsMate = require("ejs-mate");
const cors = require("cors");
const { required } = require("joi");

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "view"));
// app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
// app.use(methodOverride("_method"));
// app.engine("ejs", ejsMate);
app.use(cors());
app.use(express.json()); // for body parser

app.get("/", (req, res) => {
  //   console.log(req.body);

  res.render("home.ejs");
});

app.use("/student", studentRoute);
app.use("/attendance", attendanceRoute);
app.use("/fee", feeRoute);
app.use("/result", resultRoute);
app.use("/message", messageRoute);

app.listen("8000", "0.0.0.0", () => {
  console.log("port 8000 is running");
});
