// Example 5: Functions with Arguments using Arrow Function Wrappers
import { useState } from "react";

function Button({ text = "Default Text", onClick }) {
  const buttonStyle = {
    margin: "5px",
    padding: "10px",
    cursor: "pointer",
    backgroundColor: "#f0f0f0",
  };
  return (
    <button onClick={onClick} style={buttonStyle}>
      {text}
    </button>
  );
}

export default function FunctionsWithArgsExample() {
  const [message, setMessage] = useState("");

  // Function that accepts arguments
  const handleClick = (buttonName) => {
    setMessage(`You Clicked:${buttonName}`);
    console.log(`Button Clicked:${buttonName}`);
  };

  // Alternative: Using curried function
  const createClickHandler = (buttonName) => {
    return () => {
      setMessage(`You Clicked:${buttonName} (from curried function)`);
      console.log(`Button Clicked:${buttonName}`);
    };
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", margin: "10px" }}>
      <h2>Example 5: Functions with Arguments</h2>
      <p>Using arrow function wrappers to pass arguments:</p>
      <Button text="Button A" onClick={() => handleClick("Button A")} />
      <Button text="Button B" onClick={() => handleClick("Button B")} />
      <Button
        text="Button C (curried)"
        onClick={createClickHandler("Button C")}
      />
      {message && (
        <div
          style={{
            marginTop: "20px",
            padding: "10px",
            backgroundColor: "#e0e0e0",
          }}
        >
          <strong>Last action:</strong> {message}
        </div>
      )}
    </div>
  );
}
