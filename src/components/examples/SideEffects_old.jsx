import { useState } from "react";
import "./SideEffects.css";

// ============================================
// DEMO 1: Live Clock with Cleanup
// ============================================
function ClockDemo() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [showclock, setShowclock] = useState(true);

  return (
    <div>
      <div className="demo-header">
        <h3>⏰ Live Timer with Cleanup</h3>
        <p>This demonstrates useEffect with setInterval and cleanup function</p>
      </div>

      <button
        onClick={() => setShowclock(!showclock)}
        style={{
          padding: "10px 20px",
          marginBottom: "20px",
          background: "#667eea",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        {showClock ? "Hide" : "Show"} Timer Component
      </button>

      {showClock && (
        <TimerComponent
          seconds={seconds}
          setSeconds={setSeconds}
          isRunning={isRunning}
          setIsRunning={setIsRunning}
        />
      )}

      <div className="console-hint">
        💡 Check console to see when effect runs and cleans up!
      </div>
    </div>
  );
}

function TimerComponent({ seconds, setSeconds, isRunning, setIsRunning }) {
  useEffect(() => {
    if (!isRunning) return;

    console.log("🟢 [Clock] Effect running - Starting timer");

    const intervalId = setInterval(() => {
      setSeconds((prev) => {
        console.log(`⏰ [Clock] Tick: ${prev + 1} seconds`);
        return prev + 1;
      });
    }, 1000);

    return () => {
      console.log("🔴 [Clock] Cleanup - Clearing interval");
      clearInterval(intervalId);
    };
  }, [isRunning, setSeconds]);

  return (
    <div
      style={{
        background: "#f0f4ff",
        padding: "20px",
        borderRadius: "8px",
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: "48px", fontWeight: "bold", color: "#667eea" }}>
        {seconds}
      </div>
      <div style={{ marginBottom: "15px" }}>seconds elapsed</div>

      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button
          onClick={() => setIsRunning(!isRunning)}
          style={{
            padding: "8px 16px",
            background: "#667eea",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          {isRunning ? "Pause" : "Start"}
        </button>
        <button
          onClick={() => setSeconds(0)}
          style={{
            padding: "8px 16px",
            background: "#e0e0e0",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Reset
        </button>
      </div>

      <div style={{ marginTop: "15px", fontSize: "14px", color: "#666" }}>
        Status: {isRunning ? "🟢 Running" : "⏸️ Paused"}
      </div>
    </div>
  );
}

export default function SideEffects() {
  const sideEffectsExamples = [
    { id: "clock", name: "⏰ Live Clock (Cleanup)", component: ClockDemo },
  ];

  const [activeDemo, setActiveDemo] = useState(clock);

  const ActiveDemoComponent = sideEffectsExamples.find(
    (ex) => ex.id === activeDemo,
  ).component;

  return (
    <div>
      <h2>Side Effects</h2>
      <h2 style={{ color: "#61dafb", marginBottom: "20px" }}>
        Side Effects in React - Complete Guide
      </h2>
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
        {sideEffectsExamples.map((example) => (
          <button
            key={example.id}
            onClick={() => {
              setActiveDemo(example.id);
            }}
            style={{
              padding: "10px 20px",
              backgroundColor: activeDemo === example.id ? "#61dafb" : "#444",
              color: activeDemo === example.id ? "#282c34" : "white",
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
      <div
        style={{
          backgroundColor: "#f5f5f5",
          borderRadius: "8px",
          minHeight: "500px",
          padding: "20px",
        }}
      >
        <ActiveDemoComponent />
      </div>

      <div className="key-takeaways">
        <h3>🎯 Key Takeaways about useEffect</h3>
        <div className="takeaways-grid">
          <div className="takeaway-card">
            <h4>✅ When to use useEffect</h4>
            <ul>
              <li>Timers (setInterval, setTimeout)</li>
              <li>Event listeners (resize, scroll, keyboard)</li>
              <li>API calls (data fetching)</li>
              <li>Subscriptions (WebSockets)</li>
              <li>DOM manipulations (not React-controlled)</li>
            </ul>
          </div>
          <div className="takeaway-card">
            <h4>❌ When NOT to use useEffect</h4>
            <ul>
              <li>Calculating derived data</li>
              <li>Responding to user events</li>
              <li>Resetting state (use key instead)</li>
              <li>Parent-child communication (lift state)</li>
            </ul>
          </div>
          <div className="takeaway-card">
            <h4>🧹 Always Cleanup!</h4>
            <ul>
              <li>clearInterval / clearTimeout</li>
              <li>removeEventListener</li>
              <li>AbortController for fetch</li>
              <li>Unsubscribe from subscriptions</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
