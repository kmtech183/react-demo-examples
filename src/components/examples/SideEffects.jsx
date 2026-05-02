import { useState, useEffect } from "react";

export default function SideEffects() {
  const [activeDemo, setActiveDemo] = useState("clock"); // clock, window, search, api

  const demos = [
    { id: "clock", name: "⏰ Live Clock (Cleanup)" },
    { id: "window", name: "📐 Window Tracker" },
    { id: "search", name: "🔍 Search (NO useEffect!)" },
    { id: "api", name: "🌐 API Fetch with Abort" },
  ];

  return (
    <div className="side-effects-container">
      <div className="side-effects-header">
        <h2>🎣 Understanding useEffect and Side Effects</h2>
        <p>Learn when and how to use effects in React components</p>
      </div>

      {/* Demo Navigation */}
      <div className="demo-navigation">
        {demos.map((demo) => (
          <button
            key={demo.id}
            onClick={() => setActiveDemo(demo.id)}
            className={`demo-btn ${activeDemo === demo.id ? "active" : ""}`}
          >
            {demo.name}
          </button>
        ))}
      </div>

      {/* Demo Content */}
      <div className="demo-content">
        {activeDemo === "clock" && <ClockDemo />}
        {activeDemo === "window" && <WindowDemo />}
        {activeDemo === "search" && <SearchDemo />}
        {activeDemo === "api" && <APIDemo />}
      </div>

      {/* Key Takeaways */}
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

      <style jsx>{`
        .side-effects-container {
          font-family:
            -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }

        .side-effects-header {
          text-align: center;
          margin-bottom: 30px;
          padding: 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 12px;
          color: white;
        }

        .side-effects-header h2 {
          margin: 0 0 10px 0;
          font-size: 28px;
        }

        .side-effects-header p {
          margin: 0;
          opacity: 0.95;
        }

        .demo-navigation {
          display: flex;
          gap: 12px;
          margin-bottom: 30px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .demo-btn {
          padding: 12px 24px;
          font-size: 16px;
          font-weight: 600;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s;
          background: #e0e0e0;
          color: #333;
        }

        .demo-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .demo-btn.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .demo-content {
          background: white;
          border-radius: 12px;
          padding: 20px;
          margin-bottom: 30px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          min-height: 400px;
        }

        .key-takeaways {
          background: #f7f7f7;
          border-radius: 12px;
          padding: 20px;
          margin-top: 20px;
        }

        .key-takeaways h3 {
          margin: 0 0 20px 0;
          color: #333;
          text-align: center;
        }

        .takeaways-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
        }

        .takeaway-card {
          background: white;
          padding: 16px;
          border-radius: 8px;
          border-left: 4px solid #667eea;
        }

        .takeaway-card h4 {
          margin: 0 0 12px 0;
          color: #667eea;
        }

        .takeaway-card ul {
          margin: 0;
          padding-left: 20px;
        }

        .takeaway-card li {
          margin: 8px 0;
          line-height: 1.4;
        }

        .console-hint {
          background: #2d3748;
          color: #68d391;
          padding: 10px;
          border-radius: 6px;
          font-family: monospace;
          font-size: 13px;
          margin-top: 15px;
          text-align: center;
        }

        button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}

// ============================================
// DEMO 1: Live Clock with Cleanup
// ============================================
function ClockDemo() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [showClock, setShowClock] = useState(true);

  return (
    <div>
      <div className="demo-header">
        <h3>⏰ Live Timer with Cleanup</h3>
        <p>This demonstrates useEffect with setInterval and cleanup function</p>
      </div>

      <button
        onClick={() => setShowClock(!showClock)}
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

// ============================================
// DEMO 2: Window Tracker with Event Listener
// ============================================
function WindowDemo() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [tracking, setTracking] = useState(true);

  useEffect(() => {
    if (!tracking) {
      console.log("🎯 [Window] Tracking paused");
      return;
    }

    const handleResize = () => {
      const newSize = {
        width: window.innerWidth,
        height: window.innerHeight,
      };
      setWindowSize(newSize);
      console.log(`📏 [Window] Resized to: ${newSize.width}x${newSize.height}`);
    };

    console.log("🎯 [Window] Adding resize event listener");
    window.addEventListener("resize", handleResize);

    return () => {
      console.log("🧹 [Window] Removing resize event listener");
      window.removeEventListener("resize", handleResize);
    };
  }, [tracking]);

  return (
    <div>
      <div className="demo-header">
        <h3>📐 Window Size Tracker</h3>
        <p>This demonstrates useEffect with event listeners and cleanup</p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            background: "#f0f4ff",
            padding: "20px",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "14px", color: "#666" }}>Width</div>
          <div
            style={{ fontSize: "32px", fontWeight: "bold", color: "#667eea" }}
          >
            {windowSize.width}px
          </div>
        </div>
        <div
          style={{
            background: "#f0f4ff",
            padding: "20px",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "14px", color: "#666" }}>Height</div>
          <div
            style={{ fontSize: "32px", fontWeight: "bold", color: "#667eea" }}
          >
            {windowSize.height}px
          </div>
        </div>
      </div>

      <button
        onClick={() => setTracking(!tracking)}
        style={{
          padding: "10px 20px",
          background: "#667eea",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          width: "100%",
        }}
      >
        {tracking ? "Stop Tracking" : "Start Tracking"}
      </button>

      <div
        style={{
          marginTop: "15px",
          textAlign: "center",
          fontSize: "14px",
          color: "#666",
        }}
      >
        Status: {tracking ? "🎯 Tracking active" : "⏸️ Tracking paused"}
      </div>

      <div className="console-hint">
        💡 Try resizing your browser window! Watch the console for resize
        events.
      </div>
    </div>
  );
}

// ============================================
// DEMO 3: Search (NO useEffect!)
// ============================================
function SearchDemo() {
  const [searchTerm, setSearchTerm] = useState("");

  const fruits = [
    "🍎 Apple",
    "🍌 Banana",
    "🍒 Cherry",
    "📅 Date",
    "🍇 Grape",
    "🍊 Orange",
    "🍓 Strawberry",
    "🥝 Kiwi",
    "🍋 Lemon",
    "🍑 Peach",
    "🍐 Pear",
    "🍍 Pineapple",
    "🍉 Watermelon",
    "🥭 Mango",
  ];

  // ✅ CORRECT: Derived state - calculate during render
  // NO useEffect needed!
  const filteredFruits = fruits.filter((fruit) =>
    fruit.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div>
      <div className="demo-header">
        <h3>🔍 Search Example - NO useEffect!</h3>
        <p>This demonstrates when you DON'T need useEffect (derived state)</p>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search fruits..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            fontSize: "16px",
            border: "2px solid #e0e0e0",
            borderRadius: "8px",
            outline: "none",
          }}
        />
      </div>

      <div
        style={{
          background: "#f0f4ff",
          padding: "15px",
          borderRadius: "8px",
          marginBottom: "15px",
        }}
      >
        Found {filteredFruits.length} of {fruits.length} fruits
      </div>

      <div
        style={{
          maxHeight: "300px",
          overflowY: "auto",
          border: "1px solid #e0e0e0",
          borderRadius: "8px",
          padding: "15px",
        }}
      >
        {filteredFruits.length === 0 ? (
          <div style={{ textAlign: "center", color: "#666" }}>
            😕 No fruits matching "{searchTerm}"
          </div>
        ) : (
          <ul style={{ margin: 0, paddingLeft: "20px" }}>
            {filteredFruits.map((fruit) => (
              <li key={fruit} style={{ margin: "8px 0" }}>
                {fruit}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div
        style={{
          marginTop: "15px",
          padding: "10px",
          background: "#d4edda",
          color: "#155724",
          borderRadius: "6px",
          textAlign: "center",
        }}
      >
        ✅ This component has ZERO useEffect calls! Data is calculated during
        render.
      </div>
    </div>
  );
}

// ============================================
// DEMO 4: API Demo with AbortController
// ============================================
function APIDemo() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(1);

  useEffect(() => {
    const abortController = new AbortController();

    const fetchUser = async () => {
      setLoading(true);
      setError(null);

      try {
        console.log(`🌐 [API] Fetching user ${userId}...`);

        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`,
          { signal: abortController.signal },
        );

        if (!response.ok) throw new Error("User not found");

        const data = await response.json();
        setUser(data);
        console.log(`✅ [API] User ${userId} loaded:`, data.name);
      } catch (err) {
        if (err.name === "AbortError") {
          console.log(`❌ [API] Fetch aborted for user ${userId}`);
        } else {
          setError(err.message);
          console.error(`❌ [API] Error:`, err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUser();

    return () => {
      console.log(`🧹 [API] Cleaning up fetch for user ${userId}`);
      abortController.abort();
    };
  }, [userId]);

  return (
    <div>
      <div className="demo-header">
        <h3>🌐 API Data Fetching with AbortController</h3>
        <p>This demonstrates useEffect for API calls with proper cleanup</p>
      </div>

      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <label
          style={{ display: "block", marginBottom: "10px", fontWeight: "bold" }}
        >
          User ID: {userId}
        </label>
        <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
          <button
            onClick={() => setUserId((prev) => Math.max(1, prev - 1))}
            disabled={loading}
            style={{
              padding: "8px 16px",
              background: "#667eea",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            ◀ Previous
          </button>
          <button
            onClick={() => setUserId((prev) => Math.min(10, prev + 1))}
            disabled={loading}
            style={{
              padding: "8px 16px",
              background: "#667eea",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            Next ▶
          </button>
        </div>
      </div>

      <div
        style={{
          background: "#f0f4ff",
          padding: "20px",
          borderRadius: "8px",
          minHeight: "200px",
        }}
      >
        {loading && (
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                border: "3px solid #f3f3f3",
                borderTop: "3px solid #667eea",
                borderRadius: "50%",
                width: "40px",
                height: "40px",
                animation: "spin 1s linear infinite",
                margin: "0 auto 15px",
              }}
            ></div>
            Loading user data...
          </div>
        )}

        {error && (
          <div
            style={{
              background: "#f8d7da",
              color: "#721c24",
              padding: "15px",
              borderRadius: "6px",
              textAlign: "center",
            }}
          >
            ⚠️ Error: {error}
          </div>
        )}

        {user && !loading && !error && (
          <div>
            <h3 style={{ color: "#667eea", margin: "0 0 10px 0" }}>
              {user.name}
            </h3>
            <p>📧 Email: {user.email}</p>
            <p>📞 Phone: {user.phone}</p>
            <p>🏢 Company: {user.company?.name}</p>
            <p>🌐 Website: {user.website}</p>
          </div>
        )}
      </div>

      <div className="console-hint">
        💡 Try clicking Next/Previous quickly! The fetch will be cancelled (see
        console).
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
