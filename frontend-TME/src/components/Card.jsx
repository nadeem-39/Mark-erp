const Card = (props) => {
  let {
    title,
    numbers,
    image,
    bg = "bg-white",
    textColor = "text-black",
    fontSize = "text-2xl",
  } = props;

  return (
    <div
      className={`border-2 border-gray-400 ${bg} ps-5 pt-1.5 pe-5 pb-1.5 rounded-xl m-2`}
    >
      <h1 className={`font-bold ${fontSize} ${textColor}`}>{title}</h1>
      <div className="flex justify-center items-center flex-wrap">
        <img className="w-22 me-2" src={image} alt="icon" />
        <h1 className="font-bold text-5xl ms-2">{numbers}</h1>
      </div>
    </div>
  );
};
export default Card;
