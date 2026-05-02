// Example 3: Default Props using default parameters
function Button({ text = "Default Text", color = "grey", fontSize = 12 }) {
  const buttonStyle = {
    margin: "5px",
    padding: "10px",
    color: color,
    fontSize: fontSize + "px",
    backgroundColor: "#f0f0f0",
  };
  return <button style={buttonStyle}>{text}</button>;
}

export default function DefaultPropsExample() {
  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", margin: "10px" }}>
      <h2>Example 3: Default Props</h2>
      <p>Notice how missing props use defaults:</p>
      <Button /> {/* Uses all defaults */}
      <Button text="Custom Text" /> {/* Uses default color and fontSize */}
      <Button text="Large Red" color="red" fontSize={20} /> {/* All custom */}
      <Button fontSize={24} /> {/* Default text and color, custom size */}
    </div>
  );
}
