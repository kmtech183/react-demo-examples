import { Component, useState } from "react";

// Basic List Rendering
function BasicList() {
  const animals = ["Lion", "Cow", "Snake", "Lizard", "Elephant", "Leopard"];
  return (
    <div>
      <h3>📋 Basic List Rendering</h3>
      <ul>
        {animals.map((animal) => (
          <li key={animal}>{animal}</li>
        ))}
      </ul>
    </div>
  );
}

// Custom Component List
function CustomComponentList({ animals }) {
  const ListItem = ({ animal }) => <li>{animal}</li>;
  return (
    <div>
      <h3>🎨 Custom Components List</h3>
      <ul>
        {animals.map((animal) => (
          <ListItem key={animal} animal={animal} />
        ))}
      </ul>
    </div>
  );
}

// Ternary Operator
function TernaryConditional({ animals }) {
  return (
    <div>
      <h3>❓ Ternary Operator (Starts with 'L')</h3>
      <ul>
        {animals.map((animal) => {
          return animal.startsWith("L") ? (
            <li key={animal}>{animal} ✓</li>
          ) : null;
        })}
      </ul>
    </div>
  );
}

//Logical AND
function AndConditional({ animals }) {
  return (
    <div>
      <h3>🔗 Logical AND (Starts with 'L')</h3>
      <ul>
        {animals.map((animal) => {
          return animal.startsWith("L") && <li key={animal}>{animal} ✓</li>;
        })}
      </ul>
    </div>
  );
}

// State Handler
function StateHandler({ animals, isLoading }) {
  if (isLoading) {
    return <div className="Loading">⏳ Loading animals...</div>;
  }

  if (!animals) {
    return <div className="error">❌ No animals data provided</div>;
  }

  if (animals.length === 0) {
    return <div className="empty">📭 No animals in the list</div>;
  }

  return (
    <div>
      <h3>📊 State Handler</h3>
      <ul>
        {animals.map((animal) => (
          <li key={animal}>{animal} </li>
        ))}
      </ul>
    </div>
  );
}

// Filtered List
function FilteredList({ animals }) {
  const filterAnimals = animals.filter((animal) => animal.startsWith("L"));
  return (
    <div>
      <h3>🔍 Filtered List (Only 'L' animals)</h3>
      {filterAnimals.length === 0 ? (
        <div>No animals starting with 'L'</div>
      ) : (
        <ul>
          {filterAnimals.map((animal) => (
            <li key={animal}>{animal}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Keys Preview
function KeysPreview() {
  const [badItems, setBadItems] = useState(["Apple", "Banana", "Cherry"]);
  const [goodItems, setGoodItems] = useState([
    { id: 1, name: "Apple" },
    { id: 2, name: "Banana" },
    { id: 3, name: "Cherry" },
  ]);

  return (
    <div>
      <h3>🔑 Keys in React (Preview)</h3>
      <div style={{ display: "grid", gap: "20px" }}>
        <div>
          <h4>❌ Bad: Using Index as Key</h4>
          <button onClick={() => setBadItems(["Date", ...badItems])}>
            Add 'Date' to beginning
          </button>
          <ul>
            {badItems.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
          <p className="note">⚠️ React may incorrectly update items!</p>
        </div>
        <div>
          <h4>✅ Good: Using Unique ID as Key</h4>
          <button
            onClick={() => {
              const newId = goodItems.length + 1;
              setGoodItems([{ id: newId, name: "Date" }, ...goodItems]);
            }}
          >
            Add 'Date' to beginning
          </button>
          <ul>
            {goodItems.map((item) => (
              <li key={item.id}>{item.name}</li>
            ))}
          </ul>
          <p className="note">✓ React correctly tracks each item!</p>
        </div>
      </div>
    </div>
  );
}

// Knowledge Check
function KnowledgeCheck() {
  const [selected, setSelected] = useState(null);
  const questions = [
    {
      q: "How do you render a list in JSX?",
      a: "Using .map() method inside {} with unique keys",
    },
    {
      q: "Why are keys necessary?",
      a: "Keys help React identify which items changed, were added, or removed",
    },
    {
      q: "What are 3 ways to conditionally render?",
      a: "if statements, ternary operator, logical AND (&&)",
    },
    {
      q: "What's the pitfall with && operator?",
      a: "Never use {array.length && ...} because 0 will be rendered!",
    },
  ];

  return (
    <div>
      <h3>📚 Knowledge Check</h3>
      {questions.map((q, idx) => (
        <div key={idx} style={{ marginBottom: "10px" }}>
          <button
            onClick={() => setSelected(selected === idx ? null : idx)}
            style={{ width: "100%", textAlign: "left", padding: "10px" }}
          >
            {q.q}
          </button>
          {selected === idx && (
            <div
              style={{
                padding: "10px",
                background: "#fff3cd",
                marginTop: "5px",
              }}
            >
              {q.a}
            </div>
          )}
          {/* <p>
            <strong>Question {idx + 1}: </strong> {q.q}
          </p>
          <p>
            <strong>Answer {idx + 1}: </strong>
            {q.a}
          </p> */}
        </div>
      ))}
    </div>
  );
}

// Rendering Techniques Component with all examples
export default function RenderingTechniquesDemo() {
  const techniques = [
    { id: 1, name: "Basic Lists", component: BasicList },
    { id: 2, name: "Custom Components", component: CustomComponentList },
    { id: 3, name: "Ternary Operator", component: TernaryConditional },
    { id: 4, name: "Logical AND", component: AndConditional },
    { id: 5, name: "State Handling", component: StateHandler },
    { id: 6, name: "Filtering", component: FilteredList },
    { id: 7, name: "Keys Preview", component: KeysPreview },
    { id: 8, name: "Knowledge Check", component: KnowledgeCheck },
  ];

  const [activeTech, setActiveTech] = useState(1);

  const ActiveTechComponent = techniques.find(
    (t) => t.id === activeTech,
  ).component;

  const animals = ["Lion", "Snake", "Lizard", "Elephant", "Leopard"];
  const emptyAnimals = [];

  return (
    <div>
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
        {techniques.map((tech) => (
          <button
            key={tech.id}
            onClick={() => {
              setActiveTech(tech.id);
            }}
            style={{
              padding: "8px 16px",
              backgroundColor: activeTech === tech.id ? "#61dafb" : "#444",
              color: activeTech === tech.id ? "#282c34" : "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              transition: "all 0.3s",
              fontSize: "14px",
            }}
          >
            {tech.name}
          </button>
        ))}
      </div>

      <div className="demo-section">
        {activeTech === 1 && <BasicList />}
        {activeTech === 2 && <CustomComponentList animals={animals} />}
        {activeTech === 3 && <TernaryConditional animals={animals} />}
        {activeTech === 4 && <AndConditional animals={animals} />}
        {activeTech === 5 && (
          <>
            <StateHandler animals={animals} isLoading={false} />
            <StateHandler animals={emptyAnimals} isLoading={false} />
            <StateHandler animals={null} isLoading={false} />
            <StateHandler animals={animals} isLoading={true} />
          </>
        )}
        {activeTech === 6 && <FilteredList animals={animals} />}
        {activeTech === 7 && <KeysPreview />}
        {activeTech === 8 && <KnowledgeCheck />}
      </div>
    </div>
  );
}
