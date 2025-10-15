import React, { useState } from "react";
import Display from "./Component/Display";
import Button from "./Component/Button";
import "./App.css";

const App = () => {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    if (value === "=") {
      try {
        setInput(eval(input).toString()); //Evaluate the expression
      } catch {
        setInput("ERROR");
      }
    } else if (value === "C") {
      setInput(""); // Clear Input
    } else {
      setInput(input + value); // Append Value
    }
  };

  return (
    <div className="calculator">
      <Display value={input} />
      <div className="buttons">
        {[
          "7",
          "8",
          "9",
          "/",
          "4",
          "5",
          "6",
          "*",
          "1",
          "2",
          "3",
          "-",
          "0",
          ".",
          "=",
          "+"
        ].map((btn) => (
          <Button key={btn} value={btn} onClick={handleClick} />
        ))}
        <Button value="C" onClick={handleClick} />
      </div>
    </div>
  );
};

export default App;
