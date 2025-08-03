import { useContext, useState } from "react";
import ipContext from "../utils/ipAddressContext";
import singleStudentsData from "../utils/singleStudentData";

const FeeSectionStudent = (props) => {
  let { ipAddress } = useContext(ipContext);
  const [refresh, setRefresh] = useState(false);
  let monthArr = [
    "Junuary",
    "Feburary",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "Novamber",
    "December",
  ];
  // let studentCode = props?.studentFee?.code;
  // console.log("studentCode ", studentCode);

  const SubmitFee = async () => {
    let amount = document.getElementById("feeAmount").value;
    let date = document.getElementById("feeDate").value;
    let mode = document.getElementById("feeMode").value;
    let month = document.getElementById("month").value;
    if (!amount || !date || !mode || !month)
      return alert("Please fill all fee sections");
    props?.studentFee?.fee?.push({
      amount: amount,
      date: date,
      mode: mode,
      month: month,
    });
    try {
      const res = await fetch(
        `http://${ipAddress}:8000/fee/updateFee/${props?.studentFee?.code}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ feeArr: props?.studentFee?.fee }),
        }
      );

      alert("Fee successfully updated");
    } catch (err) {
      console.error("Error:", err);
      alert("Upload failed");
    }
  };

  const updateFee = async (date) => {
    let confirm = prompt(
      `Do you want to delete? So Enter Student ID as ${props?.studentFee?.code}`
    );
    if (confirm != props?.studentFee?.code)
      return alert("You Entered Wrong ID");
    let result = props?.studentFee?.fee?.filter((e) => e.date != date);
    props.studentFee.fee = result;
    // console.log(feeArr);
    try {
      const res = await fetch(
        `http://${ipAddress}:8000/fee/updateFee/${props?.studentFee?.code}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ feeArr: props?.studentFee?.fee }),
        }
      );

      alert("Fee successfully updated");
    } catch (err) {
      console.error("Error:", err);
      alert("Upload failed");
    }
  };

  // console.log(props?.studentFee?.fee);

  // console.log();

  return (
    <div className="">
      <div className=" FeeForm flex justify-center">
        <form>
          <input
            className="border rounded border-green-700 p-1"
            id="feeAmount"
            type="number"
            placeholder="Enter amount in ₹ "
            required
          />
          <input
            className="border rounded border-green-700 p-1 ml-2"
            id="feeDate"
            type="date"
            placeholder="Chose Fee Date "
            required
          />
          <input
            className="border rounded border-green-700 p-1 ml-2"
            id="month"
            type="number"
            placeholder="Enter Fee month "
            required
          />
          <input
            className="border rounded border-green-700 p-1 ml-2"
            id="feeMode"
            type="text"
            placeholder="Cash/Online "
            required
          />
        </form>
        <button
          type="submit"
          onClick={() => {
            SubmitFee();
            setRefresh(!refresh);
          }}
          className="bg-green-700 text-white p-1 rounded ml-2"
        >
          Add Fee
        </button>
      </div>
      <div className="feeView">
        {props?.studentFee?.fee?.map((e, index) => (
          <div className="flex justify-evenly w-9/12 m-auto mt-3" key={index}>
            <div className="border border-green-600 rounded flex p-1 justify-evenly w-9/12">
              <p>{"₹" + e?.amount}</p>
              <p>{"Date - " + e?.date}</p>
              <p>{"Mode - " + e?.mode}</p>
              <p>{"Month - " + e?.month}</p>
            </div>
            <button
              onClick={() => {
                updateFee(e?.date);
                setRefresh(!refresh);
              }}
              className="bg-red-700 text-white p-1 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeeSectionStudent;
