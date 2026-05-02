import { useState } from "react";
import "./App.css";
import BasicPropsExample from "./components/examples/01-BasicProps.jsx";
import DestructuringExample from "./components/examples/02-PropDestructuring.jsx";
import DefaultPropsExample from "./components/examples/03-DefaultProps.jsx";
import FunctionsAsPropsExample from "./components/examples/04-FunctionsAsProps.jsx";
import FunctionsWithArgsExample from "./components/examples/05-FunctionsWithArgs.jsx";
import ChildrenPropExample from "./components/examples/06-ChildrenProp.jsx";
import MultiPropExample from "./components/examples/07-MultiProp.jsx";
import CompleteDashboard from "./components/examples/08-CompleteDashboard.jsx";

export default function App() {
  const [activeTab, setActiveTab] = useState("props"); // "props" or "rendering"

  const examples = [
    { id: 1, name: "Basic Props", component: BasicPropsExample },
    { id: 2, name: "Prop Destructuring", component: DestructuringExample },
    { id: 3, name: "Default Props", component: DefaultPropsExample },
    { id: 4, name: "Functions as Props", component: FunctionsAsPropsExample },
    { id: 5, name: "Functions with Args", component: FunctionsWithArgsExample },
    { id: 6, name: "Children Prop", component: ChildrenPropExample },
    { id: 7, name: "Multiple Props", component: MultiPropExample },
    { id: 8, name: "Complete Dashboard", component: CompleteDashboard },
  ];

  const [activeExample, setActiveExample] = useState(1);
  const ActiveComponent = examples.find(
    (ex) => ex.id === activeExample,
  ).component;

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      <h1 style={{ textAlign: "center", color: "#61dafb" }}>
        🎯 React Props Practice Hub
      </h1>

      {/* Navigation Buttons */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          justifyContent: "center",
          marginBottom: "30px",
          padding: "10px",
          backgroundColor: "#282c34",
          borderRadius: "8px",
        }}
      >
        {examples.map((example) => (
          <button
            key={example.id}
            onClick={() => setActiveExample(example.id)}
            style={{
              padding: "10px 20px",
              backgroundColor:
                activeExample === example.id ? "#61dafb" : "#444",
              color: activeExample === example.id ? "#282c34" : "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              transition: "all 0.3s",
            }}
          >
            {example.name}
          </button>
        ))}
      </div>

      {/* Active Example */}
      <div
        style={{
          backgroundColor: "#f5f5f5",
          borderRadius: "8px",
          minHeight: "500px",
        }}
      >
        <ActiveComponent />
      </div>

      {/* Footer with instructions */}
      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          backgroundColor: "#e0e0e0",
          borderRadius: "8px",
          fontSize: "14px",
        }}
      >
        <h3>📝 How to Use This Practice Hub</h3>
        <ul>
          <li>
            Click on any example button above to see that concept in action
          </li>
          <li>Open DevTools (F12) to see console logs in Examples 4 & 5</li>
          <li>Try modifying the code in each example file to experiment</li>
          <li>Each example is completely independent - perfect for learning</li>
        </ul>
        <p>
          <strong>💡 Tip:</strong> Open each example file in{" "}
          <code>src/components/examples/</code>
          and try changing values, adding new buttons, or modifying styles!
        </p>
      </div>
    </div>
  );
}
