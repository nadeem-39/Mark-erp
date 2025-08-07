import Card from "./Card";
import Button from "./Button";
import email from "/images/email.png";
import ipContext from "../utils/ipAddressContext";
import { useContext } from "react";

const Message = () => {
  let { ipAddress } = useContext(ipContext);
  async function messageToParents() {
    let contentOfMessage =
      "Dear Parent \n" +
      document.getElementById("parentMessageContent").value +
      "\n\n Regards \n THE MARK EDUCATION";

    let confirmation = confirm(
      "Send Message To All Parents? with \n" + contentOfMessage
    );

    if (confirmation) {
      try {
        const res = await fetch(
          `http://${ipAddress}:8000/message/messageToParents`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              content: contentOfMessage,
            }),
          }
        );

        alert("Messages successfully delivered");
      } catch (err) {
        console.error("Error:", err);
        alert("Messages not delivered");
      }
    }
  }
  // message to students
  async function messageToStudents() {
    let contentOfMessage =
      "Dear Student \n" +
      document.getElementById("studentMessageContent").value +
      "\n\n Regards \n THE MARK EDUCATION";

    let confirmation = confirm(
      "Send Message To All Student? with \n" + contentOfMessage
    );

    if (confirmation) {
      try {
        const res = await fetch(
          `http://${ipAddress}:8000/message/messageToStudents`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              content: contentOfMessage,
            }),
          }
        );

        alert("Messages successfully delivered");
      } catch (err) {
        console.error("Error:", err);
        alert("Messages not delivered");
      }
    }
  }

  return (
    <div className="w-full ">
      <h1 className="w-full text-center font-bold text-4xl text-green-700">
        Message Services
      </h1>

      <div className="flex m-2 items-center ">
        <button
          onClick={() => {
            messageToParents();
          }}
        >
          <Card
            title={"Custom Message To All Parents"}
            image={email}
            bg={"bg-green-700"}
            textColor={"text-white"}
            fontSize={"text"}
          />
        </button>
        <input
          className=" w-7/12 border-2 rounded-xl h-32 text-center"
          placeholder="Enter Message"
          type="text"
          name=""
          id="parentMessageContent"
        />
      </div>
      <div className="flex m-2 items-center ">
        <button
          onClick={() => {
            messageToStudents();
          }}
        >
          <Card
            title={"Custom Message To All Students"}
            image={email}
            bg={"bg-green-700"}
            textColor={"text-white"}
            fontSize={"text"}
          />
        </button>
        <input
          className=" w-7/12 border-2 rounded-xl h-32 text-center"
          placeholder="Enter Message"
          type="text"
          name=""
          id="studentMessageContent"
        />
      </div>
    </div>
  );
};

export default Message;
