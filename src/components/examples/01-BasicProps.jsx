// Main component for this example

function Button(props) {
  const styleTheme = {
    margin: "5px",
    padding: "10px",
  };
  return <button style={styleTheme}>{props.text}</button>;
}

// Main component for this example
export default function BasicPropsExample() {
  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", margin: "10px" }}>
      <h2>Example 1: Basic Props</h2>
      <p>Same Button component, different text via props:</p>
      <Button text="Click Me!" />
      <Button text="Don't Click Me!" />
      <Button text="Maybe Later" />
      <Button text="Submit Form" />
    </div>
  );
}
