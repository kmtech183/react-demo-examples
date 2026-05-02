// Example 7: Complete Dashboard - Combining everything
import { useState } from "react";
function DashboardCard({ title, onRemove, children, borderColor = "#ccc" }) {
  const [isExpanded, setIsExpanded] = useState(true);

  const cardStyle = {
    border: `2px solid ${borderColor}`,
    borderRadius: "8px",
    padding: "16px",
    margin: "10px",
    backgroundColor: "#fff",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  };

  return (
    <div style={cardStyle}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "10px",
        }}
      >
        <h3>{title}</h3>
        <div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            style={{ marginRight: "5px" }}
          >
            {isExpanded ? "−" : "+"}
          </button>
          <button
            onClick={onRemove}
            style={{ backgroundColor: "#ff4444", color: "white" }}
          >
            ✕
          </button>
        </div>
      </div>
      {isExpanded && <div>{children}</div>}
    </div>
  );
}

// Widget components
function WeatherWidget() {
  const [temp, setTemp] = useState(72);
  return (
    <div>
      <p>Temperature: {temp}°F</p>
      <button onClick={() => setTemp(temp + 5)}>+5°</button>
      <button onClick={() => setTemp(temp - 5)}>-5°</button>
    </div>
  );
}

function NoteWidget() {
  const [note, setNote] = useState("");
  return (
    <div>
      <textarea
        placeholder="Write a note..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows="3"
        style={{ width: "100%" }}
      />
      {note && <p>Saved: {note}</p>}
    </div>
  );
}

function CounterWidget() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h2 style={{ textAlign: "center" }}>{count}</h2>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default function CompleteDashboard() {
  const [cards, setCards] = useState([
    {
      id: 1,
      type: "weather",
      title: "Weather",
      color: "#4CAF50",
    },
    {
      id: 2,
      type: "note",
      title: "Notes",
      color: "#2196F3",
    },
    {
      id: 3,
      type: "counter",
      title: "Counter",
      color: "#FF9800",
    },
  ]);

  const addCard = (type, title, color) => {
    setCards([...cards, { id: Date.now(), type, title, color }]);
  };

  const removeCard = (id) => {
    setCards(cards.filter((card) => card.id !== id));
  };

  const renderWidget = (type) => {
    switch (type) {
      case "weather":
        return <WeatherWidget />;
      case "note":
        return <NoteWidget />;
      case "counter":
        return <CounterWidget />;
      default:
        return <div>Unknown widget</div>;
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Example 8: Complete Interactive Dashboard</h2>
      <p>All concepts combined: props, state, children, functions as props</p>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => addCard("weather", "Weather", "#4CAF50")}>
          + Add Weather Card
        </button>
        <button onClick={() => addCard("note", "Notes", "#2196F3")}>
          + Add Note Card
        </button>
        <button onClick={() => addCard("counter", "Counter", "#FF9800")}>
          + Add Counter Card
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        }}
      >
        {cards.map((card) => (
          <DashboardCard
            key={card.id}
            title={card.title}
            borderColor={card.color}
            onRemove={() => removeCard(card.id)}
          >
            {renderWidget(card.type)}
          </DashboardCard>
        ))}
      </div>
    </div>
  );
}
