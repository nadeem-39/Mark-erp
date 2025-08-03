import greenMans from "/images/greenMans.png";
import Button from "./Button";
import Card from "./Card";
import { Link } from "react-router-dom";
import studentsData from "../utils/studentsData";
import { useState } from "react";

const Student = () => {
  // let lock = "mark";
  // let key = prompt("Enter the Key to Access");
  let data = studentsData();
  let class9 = [];
  let class10 = [];
  let class11 = [];
  let class12 = [];
  if (data)
    data.map((e) => {
      e.class == 9 && class9.push(e),
        e.class == 10 && class10.push(e),
        e.class == 11 && class11.push(e),
        e.class == 12 && class12.push(e);
    });
  return (
    <div className="w-full ">
      <h1 className="w-full text-center font-bold text-4xl text-green-700">
        Student Data
      </h1>

      <div className="flex m-2 flex-wrap ">
        <Link>
          <Card
            title={"Student in Center"}
            numbers={
              class9.length + class10.length + class11.length + class12.length
            }
            image={greenMans}
          />
        </Link>

        <Link to={"/allStudents/12"}>
          <Card
            title={"Students in Class 12"}
            numbers={class12.length}
            image={greenMans}
          />
        </Link>

        <Link to={"/allStudents/11"}>
          <Card
            title={"Students in Class 11"}
            numbers={class11.length}
            image={greenMans}
          />
        </Link>
        <Link to={"/allStudents/10"}>
          <Card
            title={"Students in Class 10"}
            numbers={class10.length}
            image={greenMans}
          />
        </Link>
        <Link to={"/allStudents/9"}>
          <Card
            title={"Students in Class 9"}
            numbers={class9.length}
            image={greenMans}
          />
        </Link>
      </div>

      <Link to="/StudentForm">
        <div className="w-ful flex justify-center mt-20 mb-20 ">
          <h1 className=" w-9/12 rounded-xl text-center font-bold text-2xl bg-green-700">
            <Button text={"+Add Students"} />
          </h1>
        </div>
      </Link>
    </div>
  );
};

export default Student;
