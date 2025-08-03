import { useParams } from "react-router-dom";
import { useContext, useState } from "react";
import studentsData from "../utils/studentsData";
import ipContext from "../utils/ipAddressContext";
import resultData from "../utils/resultData";

const AddResultSubAndClassWise = () => {
  const [topic, setTopic] = useState("");
  const [date, setDate] = useState("");
  const [totalMarks, setTotalMarks] = useState("");
  const { ipAddress } = useContext(ipContext);
  let { className, subject } = useParams();

  let data = studentsData();

  let output = data.filter(
    (e) =>
      e.class == className && e.subjects.toLowerCase().indexOf(subject) > -1
  );

  //   console.log(output);

  const submitResultInfo = async (code, obtainedMarks) => {
    if (!topic) return alert("Enter Topic");
    else if (!date) return alert("Enter Date");
    else if (!totalMarks) return alert("Enter Total Marks");
    else if (!obtainedMarks) return alert("Enter Obtained Marks");

    // console.log("I am next to return");

    let resultData = {
      topic: topic,
      date: date,
      marksObtained: obtainedMarks,
      marksTotal: totalMarks,
      subject: subject,
    };

    try {
      const res = await fetch(
        `http://${ipAddress}:8000/result/updateResultByComman/${code}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ resultArr: resultData }),
        }
      );
      alert("Result successfully updated");
    } catch (err) {
      console.error("Error:", err);
      alert("Upload failed");
    }
    console.log(obtainedMarks, code);
  };

  return (
    <div className="mb-20 mt-2">
      <h1 className="text-center text-3xl font-bold text-green-700 ">
        Test List of {className}th
      </h1>
      <div className="commanInfo flex justify-evenly w-250 mt-10 mb4">
        <div>
          <label>Topic</label>
          <input
            type="text"
            name=""
            className="border-2 border-gray-600 ml-2 rounded pl-1"
            onChange={(e) => {
              setTopic(e.target.value);
            }}
            value={topic}
          />
        </div>
        <div>
          <label>Date</label>
          <input
            type="date"
            name=""
            className="border-2 border-gray-600 ml-2 rounded pl-1"
            onChange={(e) => {
              setDate(e.target.value);
            }}
            value={date}
          />
        </div>
        <div>
          <label>Total Marks</label>
          <input
            type="number"
            name=""
            className="border-2 border-gray-600 ml-2 rounded pl-1"
            onChange={(e) => {
              setTotalMarks(e.target.value);
            }}
            value={totalMarks}
          />
        </div>
      </div>

      <div className="studentResultForm mt-10">
        {output.map((e, index) => (
          <div className="flex items-center justify-evenly mt-2" key={index}>
            <p className="w-4/12 bg-gray-400 text-center rounded text-white">
              {e.code + " - " + e.name}
            </p>
            <div>
              Enter Marks
              <input
                type="number"
                id={`${index}`}
                className="border rounded border-green-700 ml-2 pl-1"
              />
            </div>

            <button
              className="bg-green-700 text-white rounded p-1"
              onClick={() => {
                submitResultInfo(
                  e.code,
                  document.getElementById(`${index}`).value
                );
              }}
            >
              Add Result
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddResultSubAndClassWise;
