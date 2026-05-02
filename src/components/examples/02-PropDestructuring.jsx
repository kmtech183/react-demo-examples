// Example 2: Prop Destructuring for cleaner code

function Button({ text, color, fontSize }) {
  const buttonStyle = {
    margin: "5px",
    padding: "10px",
    color: color,
    fontSize: fontSize + "px",
  };
  return <button style={buttonStyle}>{text}</button>;
}

export default function DestructuringExample() {
  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", margin: "10px" }}>
      <h2>Example 2: Prop Destructuring</h2>
      <p>Cleaner syntax - no need for props.text, just text directly:</p>
      <Button text="Red Button" color="red" fontSize={14} />
      <Button text="Blue Button" color="blue" fontSize={16} />
      <Button text="Green Button" color="green" fontSize={18} />
    </div>
  );
}
