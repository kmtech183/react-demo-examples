// Example 4: Passing Functions as Props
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

export default function FunctionsAsPropsExample() {
  // Function defined in parent
  const showAlert = () => {
    alert("Button was clicked");
  };

  const logToConsole = () => {
    console.log("Button clicked at:", new Date().toLocaleTimeString());
  };

  const changeBackground = () => {
    document.body.style.backgroundColor = "#f0f0ff";
    setTimeout(() => {
      document.body.style.backgroundColor = "";
    }, 500);
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", margin: "10px" }}>
      <h2>Example 4: Functions as Props</h2>
      <p>Each button has different behavior passed from parent:</p>
      <Button text="Show Alert" onClick={showAlert} />
      <Button text="Log to Console" onClick={logToConsole} />
      <Button text="Flash Background" onClick={changeBackground} />
    </div>
  );
}
