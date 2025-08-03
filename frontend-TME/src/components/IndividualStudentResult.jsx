import { useContext, useState } from "react";
import ipContext from "../utils/ipAddressContext";

const IndividualStudentResult = (props) => {
  let [refresh, setRefresh] = useState(false);
  let { ipAddress } = useContext(ipContext);
  // console.log(props);

  const submitResultInfo = async () => {
    let resultData = {
      topic: document.getElementById("testTopic").value,
      date: document.getElementById("resultDate").value,
      marksObtained: document.getElementById("marksObtained").value,
      marksTotal: document.getElementById("marksTotal").value,
    };

    let oldArr = props?.studentResultData?.result;
    oldArr.push(resultData);

    props.studentResultData.result = oldArr;

    try {
      const res = await fetch(
        `http://${ipAddress}:8000/result/updateResultAdd/${props?.studentResultData?.code}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ resultArr: props?.studentResultData?.result }),
        }
      );

      alert("Result successfully updated");
    } catch (err) {
      console.error("Error:", err);
      alert("Upload failed");
    }
  };

  const deletSingleResult = async (index) => {
    let sure = confirm("Do you want to DELETE RESULT");
    if (sure) {
      let arr = props.studentResultData.result.filter(
        (Element, idx) => index !== idx
      );

      props.studentResultData.result = arr;

      try {
        const res = await fetch(
          `http://${ipAddress}:8000/result/updateResultDelete/${props?.studentResultData?.code}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              resultArr: props?.studentResultData?.result,
            }),
          }
        );

        alert("Result successfully updated");
      } catch (err) {
        console.error("Error:", err);
        alert("Upload failed");
      }
    }
  };

  return (
    <div className=" mainDiv  w-full">
      <div className="resultForm flex">
        <form>
          <input
            className="border rounded border-green-700 p-1"
            id="testTopic"
            type="text"
            placeholder="Enter Test Topic "
            required
          />
          <input
            className="border rounded border-green-700 p-1 ml-2"
            id="resultDate"
            type="date"
            placeholder="Chose Test Date "
            required
          />
          <input
            className="border rounded border-green-700 p-1 ml-2"
            id="marksObtained"
            type="text"
            placeholder="Marks as Obtained"
            required
          />
          <input
            className="border rounded border-green-700 p-1 ml-2"
            id="marksTotal"
            type="text"
            placeholder="Marks as Total"
            required
          />
        </form>
        <button
          type="submit"
          onClick={() => {
            submitResultInfo();
            setRefresh(!refresh);
          }}
          className="bg-green-700 text-white p-1 rounded ml-2"
        >
          Add Result
        </button>
      </div>

      <div className="showResult mt-4">
        {props?.studentResultData?.result.map((e, index) => (
          <div
            className="singleTestStatus flex w-9/12 m-auto items-center mt-2"
            key={index}
          >
            <div className="flex justify-between border border-green-600 w-10/12   rounded">
              <p className="w-6/12 ml-1 ">
                {e?.topic}/{e?.subject}
              </p>
              <p className="w-2/12 ">{e?.date}</p>
              <p className="w-2/12 ">
                {e?.marksObtained} / {e?.marksTotal}
              </p>
            </div>
            <button
              className="bg-red-700 text-white rounded p-1 ml-2"
              onClick={() => {
                deletSingleResult(index);
                setRefresh(!refresh);
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IndividualStudentResult;
