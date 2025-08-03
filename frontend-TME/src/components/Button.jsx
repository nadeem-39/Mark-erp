const Button = (props) => {
  let { text, bg = "bg-green-700" } = props;

  return (
    <button className={`rounded ${bg} p-1.5 text-white pl-2.5 pr-2.5`}>
      {text}
    </button>
  );
};

export default Button;
