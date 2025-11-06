import { RiArrowGoBackFill, RiPercentLine } from "react-icons/ri";
import { TbDivide, TbPlusMinus } from "react-icons/tb";
import { FiClock, FiMinus, FiPlus } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { LuDot, LuEqual } from "react-icons/lu";
import Button from "./Button";
import { useEffect, useRef, useState } from "react";
import NumericFormat from "./NumericFormat";
const Buttons = {
  row1: [
    {
      value: "AC",
      label: "AC",
      className: "bg-(--light-300) dark:bg-(dark-300)",
      type: "clear",
    },
    {
      value: "+/-",
      label: <TbPlusMinus size={25} />,
      className: "bg-(--light-300) dark:bg-(dark-300)",
      type: "plusminus",
    },
    {
      value: "%",
      label: <RiPercentLine size={25} />,
      className: "bg-(--light-300) dark:bg-(dark-300)",
      type: "percent",
    },
    {
      value: "/",
      label: <TbDivide size={25} />,
      className: "bg-(--primary) text-white",
      type: "operator",
    },
  ],
  row2: [
    {
      value: "7",
      label: "7",
      type: "number",
    },
    {
      value: "8",
      label: "8",
      type: "number",
    },
    {
      value: "9",
      label: "9",
      type: "number",
    },
    {
      value: "*",
      label: <RxCross2 size={25} />,
      className: "bg-(--primary) text-white",
      type: "operator",
    },
  ],
  row3: [
    {
      value: "4",
      label: "4",
      type: "number",
    },
    {
      value: "5",
      label: "5",
      type: "number",
    },
    {
      value: "6",
      label: "6",
      type: "number",
    },
    {
      value: "-",
      label: <FiMinus size={25} />,
      className: "bg-(--primary) text-white",
      type: "operator",
    },
  ],
  row4: [
    {
      value: "1",
      label: "1",
      type: "number",
    },
    {
      value: "2",
      label: "2",
      type: "number",
    },
    {
      value: "3",
      label: "3",
      type: "number",
    },
    {
      value: "+",
      label: <FiPlus size={25} />,
      className: "bg-(--primary) text-white",
      type: "operator",
    },
  ],
  row5: [
    {
      value: "0",
      label: "0",
      className: "col-span-2",
      type: "number",
    },
    {
      value: ".",
      label: <LuDot size={25} />,
      type: "dot",
    },
    {
      value: "=",
      label: <LuEqual size={25} />,
      type: "equal",
      className: "bg-(--primary) text-white",
    },
  ],
};

const Calculator = () => {
  const buttonRef = useRef([]);
  const [inputValue, setInputValue] = useState([]);
  const [result, setResult] = useState(0);
  const backspaceBtnRef = useRef(null);
  const [calculated, setCalculated] = useState(false);
  const [history, setHistory] = useState([]);

  const handleButtonClick = (value) => {
    // if value calculated
    if (calculated && value !== "=") {
      setInputValue([]);
      setResult(0);
      setCalculated(false);
    }

    // get all the clicked button details from buttons array
    const button = Object.values(Buttons)
      .flat()
      .find((item) => item.value === value);

    //if value calculated and current result as last input value
    let resultValue;
    if (calculated) {
      //if result value is too big we will convert it to scintific notation so convert it back to number than a string.
      resultValue = Number(result).toString();
    }

    // we will store input values in an array
    //get the last element of the array
    const lastInputValue = calculated
      ? { value: resultValue, label: resultValue, type: "number" }
      : inputValue[inputValue.length - 1];
    // console.log(lastInputValue)

    // functionto handle unanary operation
    const handleUnaryOperations = (operation) => {
      if (lastInputValue && lastInputValue.type == "number") {
        //perform the function on last value
        const newInputValue = {
          ...lastInputValue,
          value: operation(parseFloat(lastInputValue.value)),
          label: operation(lastInputValue.value),
        };

        //update the value in inputValue array
        setInputValue((prev) => [...prev.slice(0, -1), newInputValue]);
      }
    };

    // function to handle numbers
    const handleNumbers = () => {
      if (lastInputValue && lastInputValue.type == "number") {
        // if last value is also number thean add in the last value
        let newValue = lastInputValue.value;
        if (lastInputValue.value.toString().length < 15) {
          //add a limit of 15 characters
          newValue = lastInputValue.value.toString() + value.toString();
        }
        const newInputValue = {
          ...lastInputValue,
          value: newValue,
          label: newValue,
        };

        //update the new value
        setInputValue((prev) => [...prev.slice(0, -1), newInputValue]);
      } else {
        //if last value is not a number than add curract as a new
        setInputValue((prev) => [...prev, button]);
      }
    };

    //function to handle operators
    const handleOperator = () => {
      if (inputValue.length > 0) {
        // const lastInputValue = inputValue[inputValue.length - 1];
        //only allow operator if input value not empty
        if (lastInputValue && lastInputValue.type == "operator") {
          //if last value is arlredy a operator the just replace it
          const newInputValue = {
            ...lastInputValue,
            value: button.value,
            label: button.label,
          };
          setInputValue((prev) => [...prev.slice(0, -1), newInputValue]);
          return;
        } else {
          //if last value is not operator than add operator
          setInputValue((prev) => [
            ...prev.slice(0, -1),
            lastInputValue,
            button,
          ]);
        }
      }
    };

    //function to handle Dot
    function handleDot() {
      if (lastInputValue && lastInputValue.type == "number") {
        // if last value is number add dot
        let newValue = lastInputValue.value;
        if (!lastInputValue.value.includes(".")) {
          //if dot not already exists add one
          newValue = lastInputValue.value + ".";
        }
        const newInputValue = {
          ...lastInputValue,
          value: newValue,
          label: newValue,
        };

        ///update value
        setInputValue((prev) => [...prev.slice(0, -1), newInputValue]);
      } else if (!lastInputValue || lastInputValue.type != "number") {
        //if there is no last value of its not a number
        const newInputValue = { value: "0.", label: "0.", type: "number" };
        setInputValue((prev) => [...prev, newInputValue]);
      }
    }

    // function handle clear
    function handleClear() {
      setInputValue([]);
      setResult(0);
      setCalculated(false);
    }

    const handleEqual = () => {
      if (inputValue.length > 0) {
        calculate();
      }
    };

    switch (button.type) {
      case "number":
        handleNumbers();
        break;
      case "operator":
        handleOperator();
        break;
      case "plusminus":
        handleUnaryOperations((num) => -num);
        break;
      case "percent":
        handleUnaryOperations((num) => num / 100);
        break;
      case "dot":
        handleDot();
        break;
      case "clear":
        handleClear();
        break;
      case "equal":
        handleEqual();
        break;
      default:
        console.warn("Unknown button type:", button.type);
        break;
    }
  };

  const handleKeyButtonPress = (btn) => {
    console.log(btn);
    buttonRef.current[btn].click();

    //add a click animation
    buttonRef.current[btn].classList.add("ring-2", "ring-blue-500");
    //remove after 2ms
    setTimeout(() => {
      buttonRef.current[btn].classList.remove("ring-2", "ring-blue-500");
    }, 200);
  };

  const handleBackspace = () => {
    if (inputValue.length > 0) {
      const lastInputValue = inputValue[inputValue.length - 1];
      if (
        lastInputValue.type == "number" &&
        lastInputValue.value.toString().length > 1
      ) {
        //if last value is number and more than 1 charecter only remove last charecter from lat value
        const newInputValue = {
          ...lastInputValue,
          value: lastInputValue.value.toString().slice(0, -1),
          label: lastInputValue.value.toString().slice(0, -1),
        };
        //update value
        setInputValue((prev) => [...prev.slice(0, -1), newInputValue]);
      } else {
        // else remove whole last value
        setInputValue((prev) => [...prev.slice(0, -1)]);
      }
    }
  };

  const calculate = () => {
    const inputValueToCalculate = [...inputValue];
    const lastInputValue =
      inputValueToCalculate[inputValueToCalculate.length - 1];

    //if there is a operator in last remove it
    if (lastInputValue && lastInputValue.type == "operator") {
      inputValueToCalculate.pop();
      setInputValue(inputValueToCalculate);
    }

    // create expression from input value
    const expression = inputValueToCalculate
      .map((item, i) => {
        //remove ;eadom zeroes
        if (item.type == "number") {
          return Number(item.value);
        }
        return item.value;
      })
      .join("");

    //solve the expression
    try {
      const newResult = eval(expression);
      if (isNaN(newResult) || !isFinite(newResult)) {
        //if not a number
        throw new Error("Invalid Expression");
      }

      setResult(newResult);
      setCalculated(true);
      setHistory((prev) => [...prev, { inputValue, result: newResult }]);
    } catch (err) {
      console.log(err);
    }
  };

  const handleKeyPress = (e) => {
    if (buttonRef.current[e.key]) {
      //if pressed key is from buttons
      handleKeyButtonPress(e.key);
    }
    //if backspace pressed
    if (e.key == "Backspace") {
      //handle backspace
      backspaceBtnRef.current && backspaceBtnRef.current.click();
    }
    if (e.key == "Enter") {
      handleKeyButtonPress("=");
    }
    if (e.key == "ArrowUp") {
      //enter key
      console.log("aaaaa");

      history.length > 1 && handleRestoreHistory(history[history.length - 1]);
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, []);


  const renderInputValue = () => {
    // if input value empty just return 0
    if (!inputValue.length) return <span>0</span>;
    // else map input value
    return inputValue.map((item, index) => {
      return item.type == "number" ? (
        //lets formate th long numbers with thousand separator
        <NumericFormat key={index} value={item.value} />
      ) : (
        // if operator add classes primary
        <span key={index} className="text-(--primary)">
          {item.label}
        </span>
      );
    });
  };
  return (
    <>
      <div className="mb-2 px-4">
        <div className="flex min-h-36 flex-col items-end justify-end py-4 text-right">
  
        
          <NumericFormat
            className="w-full text-6xl text-(--text-dark) dark:text-white"
            maxLimit={20}
            value={result}
            autoTextSize={{
              mode: "oneline",
              minFontSize: 20,
              maxFontSize: 50,
            }}
          />
        </div>
      </div>


      
      <div className="flex items-center justify-center bg-(--light-100) px-4 py-2 dark:bg-(--dark-100)">
        <span
          ref={backspaceBtnRef}
          onClick={handleBackspace}
          className="mr-3 cursor-pointer hover:text-black dark:hover:text-white"
        >
          <RiArrowGoBackFill size={20} />
        </span>
        <div className="flex w-full items-center overflow-x-auto text-2xl font-extralight [&>*:first-child]:ml-auto">
          {renderInputValue()}
        </div>
      </div>




      {/* keyboard */}
      <div className="flex items-center justify-between p-4">
        <div className="flex w-full flex-col gap-1 rounded-lg">
          {/* buttons */}
          {Object.keys(Buttons).map((key, index) => (
            <div className="grid grid-cols-4 gap-1" key={index}>
              {Buttons[key].map((item) => (
                <Button
                  ref={(button) => {
                    buttonRef.current[item.value] = button;
                  }}
                  key={item.value}
                  className={"w-full" + " " + item.className || ""}
                  onClick={() => handleButtonClick(item.value)}
                >
                  {item.label}
                </Button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Calculator;
