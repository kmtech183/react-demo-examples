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
import RenderingTechniquesDemo from "./components/examples/RenderingTechniquesDemo.jsx";
import KeysDemo from "./components/examples/KeysDemo.jsx";
import ActiveStateExample from "./components/examples/ActiveStateExample.jsx";
import SideEffects from "./components/examples/SideEffects.jsx";
import ClassExamples from "./components/examples/ClassExamples.jsx";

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
      {/* Header with Tabs */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <h1 style={{ color: "#61dafb" }}>🎯 React Learning Hub</h1>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            justifyContent: "center",
          }}
        >
          <button
            onClick={() => setActiveTab("props")}
            style={{
              padding: "12px 30px",
              fontSize: "16px",
              backgroundColor: activeTab === "props" ? "#61dafb" : "#282c34",
              color: activeTab === "props" ? "#282c34" : "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            📦 Props Practice Hub
          </button>
          <button
            onClick={() => setActiveTab("rendering")}
            style={{
              padding: "12px 30px",
              fontSize: "16px",
              backgroundColor:
                activeTab === "rendering" ? "#61dafb" : "#282c34",
              color: activeTab === "rendering" ? "#282c34" : "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            🎨 Rendering Techniques
          </button>
          <button
            onClick={() => setActiveTab("keys")}
            style={{
              padding: "12px 30px",
              fontSize: "16px",
              backgroundColor: activeTab === "keys" ? "#61dafb" : "#282c34",
              color: activeTab === "keys" ? "#282c34" : "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            🔑 Keys Demo
          </button>
          <button
            onClick={() => setActiveTab("state")}
            style={{
              padding: "12px 30px",
              fontSize: "16px",
              backgroundColor: activeTab === "state" ? "#61dafb" : "#282c34",
              color: activeTab === "state" ? "#282c34" : "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            📊 State Management
          </button>
          {/* NEW SIDE EFFECTS TAB */}
          <button
            onClick={() => setActiveTab("sideeffects")}
            style={{
              padding: "12px 30px",
              fontSize: "16px",
              backgroundColor:
                activeTab === "sideeffects" ? "#61dafb" : "#282c34",
              color: activeTab === "sideeffects" ? "#282c34" : "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            🎣 Side Effects (useEffect)
          </button>
          {/* Class Components Tab  */}
          <button
            onClick={() => setActiveTab("classcomponents")}
            style={{
              padding: "12px 30px",
              fontSize: "16px",
              backgroundColor:
                activeTab === "classcomponents" ? "#61dafb" : "#282c34",
              color: activeTab === "classcomponents" ? "#282c34" : "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            🏛️ Class Components
          </button>
        </div>
      </div>

      {/* Props Section */}
      {activeTab === "props" && (
        <>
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
                  fontSize: "14px",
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
              padding: "20px",
            }}
          >
            <ActiveComponent />
          </div>
        </>
      )}

      {/* Rendering Techniques Section */}
      {activeTab === "rendering" && (
        <div
          style={{
            backgroundColor: "#f5f5f5",
            borderRadius: "8px",
            minHeight: "500px",
            padding: "20px",
          }}
        >
          <RenderingTechniquesDemo />
        </div>
      )}

      {activeTab === "keys" && (
        <div
          style={{
            backgroundColor: "#f5f5f5",
            borderRadius: "8px",
            minHeight: "500px",
            padding: "20px",
          }}
        >
          <KeysDemo />
        </div>
      )}

      {activeTab === "state" && (
        <div
          style={{
            backgroundColor: "#f5f5f5",
            borderRadius: "8px",
            minHeight: "500px",
            padding: "20px",
          }}
        >
          <ActiveStateExample />
        </div>
      )}

      {/* NEW SIDE EFFECTS SECTION */}
      {activeTab === "sideeffects" && (
        <div
          style={{
            backgroundColor: "#f5f5f5",
            borderRadius: "8px",
            minHeight: "500px",
            padding: "20px",
          }}
        >
          <SideEffects />
        </div>
      )}

      {activeTab === "classcomponents" && (
        <div
          style={{
            backgroundColor: "#f5f5f5",
            borderRadius: "8px",
            minHeight: "500px",
            padding: "20px",
          }}
        >
          <ClassExamples />
        </div>
      )}

      {/* Class Components Section */}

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
        <h3>📝 How to Use This Learning Hub</h3>
        <ul>
          <li>
            Click on <strong>Props Practice Hub</strong>,{" "}
            <strong>Rendering Techniques</strong>, <strong>Keys Demo</strong>,{" "}
            <strong>State Management</strong>, <strong>Side Effects</strong>, or{" "}
            <strong>Class Components</strong> tabs to switch between sections
          </li>
          <li>
            In Props section: Click any example button to see that concept in
            action
          </li>
          <li>
            In Rendering section: Click Conditional Rendering or List Rendering
          </li>
          <li>
            In Keys Demo section: Click any of the 7 examples to learn about
            keys in React
          </li>
          <li>
            In Side Effects section: Explore 4 different useEffect patterns with
            live demos
          </li>
          <li>
            <strong>🆕 In Class Components section:</strong> Learn legacy React
            patterns with 7 interactive examples covering state, binding,
            lifecycle methods, and a complete todo app
          </li>
          <li>
            <strong>❓ How do you use state in a class component?</strong> -
            Using <code>this.state</code> and <code>this.setState()</code>
          </li>
          <li>
            <strong>❓ How do you use state in a functional component?</strong>{" "}
            - Using the useState hook:{" "}
            <code>const [value, setValue] = useState(initialValue);</code>
          </li>
          <li>
            <strong>❓ What are side effects in React?</strong> - Interactions
            with outside systems (timers, API calls, DOM events) using useEffect
          </li>
          <li>
            Open DevTools (F12) to see console logs in Functions and Side
            Effects examples
          </li>
          <li>Each example is completely independent - perfect for learning</li>
        </ul>
        <p>
          <strong>💡 Tip:</strong> Try modifying values, adding new buttons, or
          changing conditions to experiment!
        </p>
      </div>
    </div>
  );
}
