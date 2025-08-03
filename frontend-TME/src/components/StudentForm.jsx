import { useState, useContext } from "react";
import studentsData from "../utils/studentsData";
import ipContext from "../utils/ipAddressContext";

const StudentForm = () => {
  const { ipAddress } = useContext(ipContext);
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    fatherName: "",
    fatherNo: "",
    studentNo: "",
    entryTime: "",
    exitTime: "",
    admissionDate: "",
    remarks: "",
    subjects: "",
    class: "",
  });
  const [image, setImage] = useState(null);
  let totalData = studentsData();

  // Input handlers
  const handleChange = (e) => {
    setFormData(() => ({
      ...formData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // console.log(formData);

    let correctCode = true;
    totalData.forEach((student) => {
      if (student.code == formData.code) {
        correctCode = false;
      }
    });

    if (correctCode) {
      try {
        const res = await fetch(`http://${ipAddress}:8000/student/addStudent`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        const result = await res.json();

        alert(result.result);
      } catch (err) {
        console.error("Error:", err);
        alert();
      }

      // console.log(formData);
    } else {
      alert(`Code ${formData.code} already registered`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-4 w-10/12">
      <div className="flex items-center w-full">
        <label className="me-2 w-40 text-center bg-gray-500 rounded p-2 text-white">
          ID*
        </label>
        <input
          type="number"
          name="code"
          placeholder="Student Code"
          value={formData.code}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <div className="flex items-center w-full">
        <label className="me-2 w-40 text-center bg-gray-500 rounded p-2 text-white">
          Class
        </label>
        <input
          type="number"
          name="class"
          placeholder="Student Class"
          value={formData.class}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <div className="flex items-center w-full">
        <label className="me-2 bg-gray-500 w-40 text-center rounded p-2 text-white">
          Name
        </label>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>
      {/* here father is used as parents */}
      <div className="flex items-center w-full">
        <label className="me-2 bg-gray-500 w-40 text-center rounded p-2 text-white">
          Parent's Name
        </label>
        <input
          type="text"
          name="fatherName"
          placeholder="Enter Father's Name"
          value={formData.fatherName}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>
      {/* here father is used as parents */}
      <div className="flex items-center w-full">
        <label className="me-2 bg-gray-500 w-40 text-center rounded p-2 text-white">
          Parents's Mob
        </label>
        <input
          type="number"
          name="fatherNo"
          min="1000000000"
          max="9999999999"
          placeholder="Enter Father's Mobile Number"
          value={formData.fatherNo}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <div className="flex items-center w-full">
        <label className="me-2 bg-gray-500 w-40 text-center rounded p-2 text-white">
          Student's Mob
        </label>
        <input
          type="number"
          name="studentNo"
          placeholder="Enter Student's Mobile Number"
          min="1000000000"
          max="9999999999"
          value={formData.studentNo}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <div className="flex items-center w-full">
        <label className="me-2 bg-gray-500 w-40 text-center rounded p-2 text-white">
          Entry Time
        </label>
        <input
          type="time"
          name="entryTime"
          placeholder="Enter Entry Time"
          value={formData.entryTime}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <div className="flex items-center w-full">
        <label className="me-2 bg-gray-500 w-40 text-center rounded p-2 text-white">
          Exit Time
        </label>
        <input
          type="time"
          name="exitTime"
          placeholder="Enter Exit Time"
          value={formData.exitTime}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <div className="flex items-center w-full">
        <label className="me-2 bg-gray-500 w-40 text-center rounded p-2 text-white">
          D.O. Admission
        </label>
        <input
          type="date"
          name="admissionDate"
          placeholder="Enter Admission Date"
          value={formData.admissionDate}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <div className="flex items-center w-full">
        <label className="me-2 bg-gray-500 w-40 text-center rounded p-2 text-white">
          Remarks
        </label>
        <input
          type="text"
          name="remarks"
          placeholder="Enter Remarks"
          value={formData.remarks}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />
      </div>
      <div className="flex items-center w-full">
        <label className="me-2 bg-gray-500 w-40 text-center rounded p-2 text-white">
          Subjects
        </label>
        <input
          type="text"
          name="subjects"
          placeholder="Enter Subjects like physics chemistry etc"
          value={formData.subjects}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <button
        type="submit"
        className="bg-green-700 text-white px-4 py-2 rounded w-full"
      >
        Submit
      </button>
    </form>
  );
};

export default StudentForm;
