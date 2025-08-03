import Card from "./Card";
import Button from "./Button";
import email from "/images/email.png";

const Message = () => {
  return (
    <div className="w-full ">
      <h1 className="w-full text-center font-bold text-4xl text-green-700">
        Message Services
      </h1>

      <div className="flex m-2 items-center ">
        <Card
          title={"Custom Message To All Parents"}
          image={email}
          bg={"bg-green-700"}
          textColor={"text-white"}
          fontSize={"text"}
        />
        <input
          className=" w-7/12 border-2 rounded-xl h-32 text-center"
          placeholder="Enter Message"
          type="text"
          name=""
          id=""
        />
      </div>
      <div className="flex m-2 items-center ">
        <Card
          title={"Custom Message To All Students"}
          image={email}
          bg={"bg-green-700"}
          textColor={"text-white"}
          fontSize={"text"}
        />
        <input
          className=" w-7/12 border-2 rounded-xl h-32 text-center"
          placeholder="Enter Message"
          type="text"
          name=""
          id=""
        />
      </div>
    </div>
  );
};

export default Message;
