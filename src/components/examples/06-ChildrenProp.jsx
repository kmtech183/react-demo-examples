// Example 6: The Children Prop for Wrapper Components

// Wrapper component using children prop
function Card({ title, children, backgroundColor = "#fff" }) {
  const cardStyle = {
    border: "2px solid #ddd",
    borderRadius: "8px",
    padding: "16px",
    margin: "10px",
    backgroundColor: backgroundColor,
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  };

  const headerStyle = {
    borderBottom: "2px solid #ddd",
    marginBottom: "12px",
    paddingBottom: "8px",
  };

  return (
    <div style={cardStyle}>
      <div style={headerStyle}>
        <h3>{title}</h3>
      </div>
      <div>
        {children} {/* This renders whatever is passed between tags */}
      </div>
    </div>
  );
}

// Different content components to be used as children
function WeatherInfo() {
  return (
    <div>
      <p>🌤️ Sunny, 72°F</p>
      <p>💨 Wind: 5 mph</p>
    </div>
  );
}

function TodoItem() {
  return (
    <ul>
      <li>✅ Learn React props</li>
      <li>⏳ Build a project</li>
      <li>📝 Write documentation</li>
    </ul>
  );
}

function QuoteOfTheDay() {
  return (
    <blockquote style={{ fontStyle: "italic" }}>
      "The only way to do great work is to love what you do."
      <footer>- Steve Jobs</footer>
    </blockquote>
  );
}

export default function ChildrenPropExample() {
  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", margin: "10px" }}>
      <h2>Example 6: Children Prop (Wrapper Components)</h2>
      <p>Same Card component, completely different content via children:</p>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        <Card title="Weather Widget" backgroundColor="#e3f2fd">
          <WeatherInfo />
        </Card>

        <Card title="Todo List" backgroundColor="#f1f8e9">
          <TodoItem />
        </Card>

        <Card title="Inspiration" backgroundColor="#fff3e0">
          <QuoteOfTheDay />
        </Card>

        <Card title="Custom Content" backgroundColor="#fce4ec">
          <div>
            <p>
              You can put <strong>anything</strong> here!
            </p>
            <button
              style={{
                margin: "5px",
                padding: "10px",
                cursor: "pointer",
                backgroundColor: "#f0f0f0",
              }}
              onClick={() => alert("Button inside card clicked!")}
            >
              Click Me
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
