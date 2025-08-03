import { Link } from "react-router-dom";
import Button from "./Button";
import openBookPNG from "/images/open-book.png";
import { useState } from "react";
import markImage from "/images/markWithoutBackground.png";

const Header = () => {
  let [inputCode, setInputCode] = useState();
  return (
    <>
      <div className="complete-header  bg-gray-100 flex justify-between items-center m-2 border-b-6 border-gray-300 sticky top-0 ">
        <div className="flex items-center ">
          <div className="font-bold text-3xl m-2 text-green-700">
            ERP-System
          </div>
        </div>
        <div className="flex items-center">
          <img className="h-10" src={markImage} alt="" />
          <div className="font-bold text-3xl m-2 text-green-700">
            THE MARK EDUCATION
          </div>
        </div>
        <div className="">
          <input
            className="border-1 border-gray-500 rounded p-1 mr-2"
            type="number"
            name="code"
            onChange={() => {
              setInputCode(document.getElementById("code").value);
            }}
            id="code"
            placeholder="Enter student's Id"
          />

          <a href={`/Student/${inputCode}`}>
            <button className="bg-green-700 rounded text-white p-1.5">
              Submit
            </button>
          </a>
        </div>
      </div>
    </>
  );
};

export default Header;
