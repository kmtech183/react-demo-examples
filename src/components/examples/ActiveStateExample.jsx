import { useState } from "react";
import "./ActiveStateExample.css";

// Example 1: Basic Counter
function BasicCounter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecreament = () => {
    setCount(count - 1);
  };

  const handleResetCounter = () => {
    setCount(0);
  };

  return (
    <div className="example-container">
      <div className="example-header">
        <span className="example-icon">📊</span>
        <h3 className="example-title">
          1. Basic Counter - useState Fundamentals
        </h3>
      </div>
      <div className="explanation-box">
        <strong>💡 Concept:</strong> useState returns an array with
        [currentValue, setterFunction]. When setter is called, component
        re-renders with new value.
      </div>
      <div className="counter-display">{count}</div>
      <div className="button-group">
        <button className="btn btn-primary" onClick={handleIncrement}>
          ➕ Increment
        </button>
        <button className="btn btn-secondary" onClick={handleDecreament}>
          ➖ Decrement
        </button>
        <button className="btn btn-danger" onClick={handleResetCounter}>
          🔄 Reset
        </button>
      </div>
    </div>
  );
}

function MultipleStates() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div className="example-container">
      <div className="example-header">
        <span className="example-icon">📝</span>
        <h3 className="example-title">2. Multiple State Variables</h3>
      </div>
      <div className="explanation-box">
        <strong>💡 Concept:</strong> Call useState multiple times for different
        pieces of state. Each piece is independent and triggers its own
        re-render.
      </div>
      <div className="input-group">
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input-field"
        />
        <input
          type="number"
          placeholder="Enter age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="input-field"
        />
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input-field"
        />
      </div>
      <div className="state-preview">
        <strong>Current State:</strong>
        <br />
        <span className="preview-item">📛 Name: {name || "Not Set"} </span>
        <span className="preview-item">🎂 Age: {age || "Not Set"}</span>
        <span className="preview-item">📧 Email: {email || "Not Set"}</span>
      </div>
    </div>
  );
}

// Example 3: Functional Updates
function FunctionalUpdates() {
  const [count, setCount] = useState(0);

  const incrementWithFunctionalUpdate = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const incrementMultiple = () => {
    setCount((prevCount) => prevCount + 1);
    setCount((prevCount) => prevCount + 1);
    setCount((prevCount) => prevCount + 1);
  };

  const incrementIncorrect = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  const resetCount = () => {
    setCount(0);
  };

  return (
    <div className="example-container">
      <div className="example-header">
        <span className="example-icon">🔄</span>
        <h3 className="example-title">
          3. Functional Updates - When State Depends on Previous
        </h3>
      </div>
      <div className="explanation-box">
        <strong>💡 Concept:</strong> Use functional update{" "}
        <code>setCount(prev =&gt; prev + 1)</code> when new state depends on
        previous state. React batches updates, and functional form ensures you
        always get the latest value.
      </div>
      <div className="counter-display">{count}</div>
      <div className="button-group">
        <button
          className="btn btn-success"
          onClick={incrementWithFunctionalUpdate}
        >
          ✅ Correct Increment
        </button>
        <button className="btn btn-info" onClick={incrementMultiple}>
          ⬆️ Increment by 3 (Correct)
        </button>
        <button className="btn btn-warning" onClick={incrementIncorrect}>
          ⚠️ Increment by 3 (Incorrect)
        </button>
        <button className="btn btn-danger" onClick={resetCount}>
          Reset
        </button>
      </div>
      <div className="note-box">
        <strong>📌 Note:</strong> Try both increment by 3 buttons. The
        "Incorrect" one only increments by 1 because it uses stale state. The
        "Correct" one increments by 3 because it always uses the latest previous
        value.
      </div>
    </div>
  );
}

// Example 4: State with Objects
function ObjectState() {
  const [user, setUser] = useState({
    name: "John",
    age: 30,
    city: "New York",
  });

  const updateName = (newName) => {
    setUser({ ...user, name: newName });
  };

  const updateAge = (newAge) => {
    setUser({ ...user, age: newAge });
  };

  const updateCity = (newCity) => {
    setUser({ ...user, city: newCity });
  };

  const wrongUpdate = () => {
    user.age = 43;
    setUser(user);
  };
  return (
    <div className="example-container">
      <div className="example-header">
        <span className="example-icon">📦</span>
        <h3 className="example-title">
          4. State with Objects - Immutability Matters
        </h3>
      </div>
      <div className="explanation-box">
        <strong>💡 Concept:</strong> Always create a NEW object when updating
        state objects. Use spread operator{" "}
        <code>{"{...user, property: newValue}"}</code>. Direct mutation doesn't
        trigger re-renders and leads to bugs.
      </div>
      <div className="state-preview">
        <div className="preview-item">👤 Name: {user.name}</div>
        <div className="preview-item">🎂 Age: {user.age}</div>
        <div className="preview-item">📍 City: {user.city}</div>
      </div>
      <div className="button-group">
        <button
          className="btn btn-success"
          onClick={() => updateName("Mrunal")}
        >
          ✅ Change Name to Mrunal
        </button>
        <button className="btn btn-success" onClick={() => updateAge(43)}>
          ✅ Change Age to 43
        </button>
        <button
          className="btn btn-success"
          onClick={() => updateCity("Ahmedabad")}
        >
          ✅ Change City to Ahmedabad
        </button>
        <button className="btn btn-danger" onClick={wrongUpdate}>
          ❌ Wrong Update (Mutates Directly)
        </button>
      </div>
    </div>
  );
}

// Example 5: State with Arrays
function ArrayState() {
  const [items, setItem] = useState(["Item 1", "Item 2", "Item 3"]);
  const [newItem, setnewItem] = useState("");

  const addItem = () => {
    if (newItem.trim && newItem != "") {
      setItem([...items, newItem]);
      setnewItem("");
    }
  };

  const updateItem = (indextoUpdate, newValue) => {
    const updatedItems = items.map((item, index) =>
      index === indextoUpdate ? newValue : item,
    );
    setItem(updatedItems);
  };

  const removeItem = (indextoRemove) => {
    const removedItem = items.filter((_, index) => index !== indextoRemove);
    setItem(removedItem);
  };

  const wrongAdd = () => {
    items.push("Wrong Item");
    setItem(items);
  };

  return (
    <div className="example-container">
      <div className="example-header">
        <span className="example-icon">📋</span>
        <h3 className="example-title">
          5. State with Arrays - Immutable Updates
        </h3>
      </div>
      <div className="explanation-box">
        <strong>💡 Concept:</strong> Use array methods that return NEW arrays
        (spread, filter, map, concat). Avoid push, pop, splice which mutate
        directly.
      </div>
      <div className="input-group">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setnewItem(e.target.value)}
          placeholder="Enter new item"
          className="input-field"
        />
        <button className="btn btn-success" onClick={addItem}>
          ✅ Add Item
        </button>
        <button className="btn btn-warning" onClick={wrongAdd}>
          ⚠️ Wrong Add (Mutates)
        </button>
      </div>
      <ul className="items-list">
        {items.map((item, index) => (
          <li key={index} className="list-item">
            <span className="item-text">{item}</span>
            <div className="item-actions">
              <button
                className="btn-small btn-edit"
                onClick={() => updateItem(index, `${item} (updated)`)}
              >
                ✏️ Update
              </button>
              <button
                className="btn-small btn-delete"
                onClick={() => removeItem(index)}
              >
                ❌ Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ============================================
// EXAMPLE 6: Lazy Initial State (Expensive calculations)
// ============================================
function LazyInitialState() {
  // ❌ BAD: This runs on EVERY render, even if state never changes
  const [badInitialState, setBadInitialState] = useState(
    expensiveComputation(),
  );

  // ✅ GOOD: This runs only once - on initial render
  const [goodInitialState, setGoodInitialState] = useState(() =>
    expensiveComputationGood(),
  );

  function expensiveComputation() {
    console.log("Bad Running expensive computation runs on every render...");
    let result = 0;
    for (let i = 0; i < 100000000; i++) {
      result += i;
    }
    return result;
  }

  function expensiveComputationGood() {
    console.log(
      "Good Running expensive computation runs only once while load...",
    );
    let result = 0;
    for (let i = 0; i < 100000000; i++) {
      result += i;
    }
    return result;
  }

  const [renderCount, setRenderCount] = useState(0);

  return (
    <div style={{ padding: "20px" }}>
      <h3>⚡ 6. Lazy Initial State - Performance Optimization</h3>
      <div
        className="explanation"
        style={{
          background: "#e8f5e9",
          padding: "10px",
          borderRadius: "5px",
          marginBottom: "15px",
        }}
      >
        <strong>💡 Concept:</strong> Pass a function to useState for expensive
        calculations. The function runs only once during initial render, not on
        every re-render.
        <br />
        <strong>📌 Check console:</strong> The expensive computation should log
        only once!
      </div>
      <p>
        <strong>Render Count:</strong> {renderCount}
      </p>
      <button onClick={() => setRenderCount(renderCount + 1)}>
        🔄 Re-render Component
      </button>
      <div
        className="explanation"
        style={{ marginTop: "10px", background: "#fff3e0", fontSize: "12px" }}
      >
        <strong>🎯 Optimization Tip:</strong> If you open console, you'll see
        "Running expensive computation..." logged only ONCE even if you click
        re-render multiple times. The bad version would run it every time!
      </div>
    </div>
  );
}

// ============================================
// ASSIGNMENT SOLUTION: Background Color Changer with Counter
// ============================================
function BackgroundColorChanger() {
  const [backgroundColor, setBackgroundColor] = useState("white");
  const [changeCount, setchangeCount] = useState(0);

  const resetAll = () => {
    setBackgroundColor("white");
    setchangeCount(0);
  };

  const handleColorChange = (color) => {
    setBackgroundColor(color);
    setchangeCount(changeCount + 1);
  };

  const colors = [
    { name: "Red", value: "#f44336", emoji: "🔴" },
    { name: "Green", value: "#4caf50", emoji: "🟢" },
    { name: "Blue", value: "#2196f3", emoji: "🔵" },
    { name: "Purple", value: "#9c27b0", emoji: "🟣" },
    { name: "Orange", value: "#ff9800", emoji: "🟠" },
    { name: "Yellow", value: "#ffeb3b", emoji: "🟡" },
    { name: "Pink", value: "#e91e63", emoji: "🌸" },
  ];

  return (
    <div className="example-container">
      <div className="example-header">
        <span className="example-icon">🎨</span>
        <h3 className="example-title">
          7. ASSIGNMENT SOLUTION: Background Color Changer with Counter
        </h3>
      </div>
      <div className="explanation-box assignment-solution">
        <strong>✅ The Odin Project Assignment:</strong>
        <br />
        "Add a new state variable to keep track of the number of times the
        background color has been changed. Display the number of times the
        background color has been changed on the page."
        <br />
        <br />
        <strong>Solution:</strong> Added{" "}
        <code>const [changeCount, setChangeCount] = useState(0);</code> and
        increment it each time color changes using functional update.
      </div>

      <div
        className="color-demo-area"
        style={{ backgroundColor: backgroundColor }}
      >
        <div className="counter-badge">
          🔄 Background color changed:{" "}
          <strong className="counter-value">{changeCount}</strong> time(s)
        </div>

        <div className="color-buttons-grid">
          {colors.map((color) => (
            <button
              key={color.name}
              onClick={() => handleColorChange(color.value)}
              className="color-btn"
              style={{
                backgroundColor: color.value,
                color: color.value === "#ffeb3b" ? "#333" : "white",
              }}
            >
              {color.emoji}
              {color.name}
            </button>
          ))}
          <button onClick={resetAll} className="reset-btn">
            🗑️ Reset All
          </button>
        </div>
      </div>

      <div className="code-box">
        <strong>📝 Code for Assignment Solution:</strong>
        <pre className="code-snippet">
          {`const [changeCount, setChangeCount] = useState(0);

const handleColorChange = (color) => {
  setBackgroundColor(color);
  setChangeCount(prevCount => prevCount + 1); // Functional update
};

// Display: Background color changed: {changeCount} time(s)`}
        </pre>
      </div>
    </div>
  );
}

// Rules of Hooks Component
function RulesOfHooks() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  let message = null;
  if (count > 5) {
    message = (
      <div className="success-message">
        🎉 You've clicked more than 5 times!
      </div>
    );
  }

  return (
    <div className="example-container">
      <div className="example-header">
        <span className="example-icon">📜</span>
        <h3 className="example-title">Rules of Hooks Demonstration</h3>
      </div>
      <div className="explanation-box">
        <strong>⚠️ Rules of Hooks (Must Follow):</strong>
        <br />
        1. <strong>Only call hooks at the top level</strong> - Don't call inside
        loops, conditions, or nested functions
        <br />
        2. <strong>Only call hooks from React functions</strong> - Call from
        React function components or custom hooks
        <br />
        3. <strong>Hooks must be called in the same order every time</strong> -
        React relies on this to preserve state
      </div>

      <div className="state-preview">
        <div className="preview-item">Count: {count}</div>
        <div className="preview-item">Name: {name || "Not set"}</div>
      </div>

      <div className="button-group">
        <button className="btn btn-primary" onClick={() => setCount(count + 1)}>
          Increment Count
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => setName(`User ${count}`)}
        >
          Set Name
        </button>
      </div>

      {message}

      <div className="warning-box">
        <strong>❌ What NOT to do:</strong>
        <pre className="code-snippet">
          {`// NEVER do this - breaks React's internal state tracking
if (condition) {
  const [value, setValue] = useState(0); // ❌ WRONG
}

// ALWAYS do this
const [value, setValue] = useState(0); // ✅ CORRECT - at top level`}
        </pre>
      </div>
    </div>
  );
}

// ============================================
// EXAMPLE 1: Grouping Related State
// ============================================
function Example1_GroupingState() {
  // ❌ BAD: Separate state for related values
  // const [x, setX] = useState(0);
  // const [y, setY] = useState(0);

  // ✅ GOOD: Single state object for related values
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    // Update both values at once
    setPosition({
      x: event.clientX,
      y: event.clientY,
    });
  };

  return (
    <div>
      <h2>1. Grouping Related State</h2>
      <div
        onMouseMove={handleMouseMove}
        style={{
          border: "2px solid blue",
          padding: "20px",
          minHeight: "100px",
          background: "#f0f0f0",
        }}
      >
        <p>Move your mouse inside this box:</p>
        <p>
          X: {position.x}, Y: {position.y}
        </p>
        <p>
          <small>✅ x and y are stored together in one state object</small>
        </p>
      </div>
    </div>
  );
}

// ============================================
// EXAMPLE 2: Avoiding Contradictions
// ============================================
function Example2_AvoidingContradictions() {
  // ❌ BAD: Multiple booleans that could conflict
  // const [isSending, setIsSending] = useState(false);
  // const [isSent, setIsSent] = useState(false);

  // ✅ GOOD: Single status variable
  const [status, setStatus] = useState("idle"); // 'idle', 'sending', 'sent'

  const handleSend = async () => {
    setStatus("sending");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setStatus("sent");

    // Reset after 2 seconds
    setTimeout(() => setStatus("idle"), 2000);
  };

  return (
    <div>
      <h2>2. Avoiding Contradictions with State</h2>

      {status === "sending" && <p>📤 Sending message...</p>}
      {status === "sent" && <p>✅ Message sent successfully!</p>}
      {status === "idle" && <p>💬 Ready to send</p>}

      <button
        onClick={handleSend}
        disabled={status !== "idle"}
        style={{
          padding: "8px 16px",
          background: status === "idle" ? "#007bff" : "#ccc",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: status === "idle" ? "pointer" : "not-allowed",
        }}
      >
        {status === "sending"
          ? "Sending..."
          : status === "sent"
            ? "Sent!"
            : "Send Message"}
      </button>

      <p>
        <small>
          ✅ Single status variable prevents conflicting states (can't be
          'sending' and 'sent' at the same time)
        </small>
      </p>
    </div>
  );
}

// ============================================
// EXAMPLE 3: Updating Objects in State
// ============================================
function Example3_UpdatingObjects() {
  const [person, setPerson] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
  });

  // BAD way - this would NOT work:
  // const handleBadUpdate = () => {
  //   person.firstName = 'Jane'; // Mutation!
  //   setPerson(person); // No re-render
  // };

  // GOOD way - create new object with spread
  const handleFirstNameChange = (e) => {
    setPerson({
      ...person, // Copy all existing properties
      firstName: e.target.value, // Override only firstName
    });
  };

  const handleLastNameChange = (e) => {
    setPerson({
      ...person,
      lastName: e.target.value,
    });
  };

  const handleEmailChange = (e) => {
    setPerson({
      ...person,
      email: e.target.value,
    });
  };

  return (
    <div>
      <h2>3. Updating Objects in State (Immutability)</h2>

      <div style={{ marginBottom: "10px" }}>
        <label>First Name: </label>
        <input
          type="text"
          value={person.firstName}
          onChange={handleFirstNameChange}
          style={{ marginLeft: "8px", padding: "4px" }}
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>Last Name: </label>
        <input
          type="text"
          value={person.lastName}
          onChange={handleLastNameChange}
          style={{ marginLeft: "8px", padding: "4px" }}
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>Email: </label>
        <input
          type="email"
          value={person.email}
          onChange={handleEmailChange}
          style={{ marginLeft: "8px", padding: "4px" }}
        />
      </div>

      <div
        style={{
          background: "#e9ecef",
          padding: "10px",
          borderRadius: "4px",
          marginTop: "10px",
        }}
      >
        <strong>Current Person Object:</strong>
        <pre>{JSON.stringify(person, null, 2)}</pre>
        <p>
          <small>
            ✅ Each update creates a NEW object using spread operator
            (...person)
          </small>
        </p>
      </div>
    </div>
  );
}

// ============================================
// EXAMPLE 4: Updating Arrays in State
// ============================================
function Example4_UpdatingArrays() {
  const [artists, setArtists] = useState([
    { id: 1, name: "The Beatles" },
    { id: 2, name: "Pink Floyd" },
    { id: 3, name: "Queen" },
  ]);
  const [newArtistName, setNewArtistName] = useState("");
  let nextId = 4;

  // ✅ GOOD: Add using spread operator (not .push)
  const handleAddArtist = () => {
    if (newArtistName.trim() === "") return;

    // setArtists([...artists, { id: nextId++, name: newArtistName }]);
    setArtists([...artists, { id: crypto.randomUUID(), name: newArtistName }]);
    setNewArtistName("");
  };

  // ✅ GOOD: Remove using .filter (not .splice)
  const handleRemoveArtist = (id) => {
    setArtists(artists.filter((artist) => artist.id !== id));
  };

  // ✅ GOOD: Update using .map
  const handleUpdateArtist = (id, newName) => {
    setArtists(
      artists.map((artist) => {
        if (artist.id === id) {
          // Return new object for changed artist
          return { ...artist, name: newName };
        }
        // Return original for others
        return artist;
      }),
    );
  };

  return (
    <div>
      <h2>4. Updating Arrays in State</h2>

      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          value={newArtistName}
          onChange={(e) => setNewArtistName(e.target.value)}
          placeholder="Enter artist name"
          style={{ padding: "4px", marginRight: "8px" }}
        />
        <button onClick={handleAddArtist} style={{ padding: "4px 12px" }}>
          Add Artist
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {artists.map((artist) => (
          <li
            key={artist.id}
            style={{
              marginBottom: "8px",
              padding: "8px",
              background: "#f8f9fa",
              borderRadius: "4px",
            }}
          >
            <input
              type="text"
              value={artist.name}
              onChange={(e) => handleUpdateArtist(artist.id, e.target.value)}
              style={{ marginRight: "8px", padding: "4px" }}
            />
            <button
              onClick={() => handleRemoveArtist(artist.id)}
              style={{
                padding: "4px 8px",
                background: "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <p>
        <small>
          ✅ Using .filter for removal, .map for updates, and spread for
          addition (never .push, .splice, or direct mutation)
        </small>
      </p>
    </div>
  );
}

// ============================================
// EXAMPLE 5: Reactive UI with State
// ============================================
function Example5_ReactiveUI() {
  const [status, setStatus] = useState("empty"); // 'empty', 'typing', 'submitting', 'success', 'error'
  const [text, setText] = useState("");

  const handleSubmit = async () => {
    setStatus("submitting");

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (text.trim().length < 5) {
        throw new Error("Message too short");
      }

      setStatus("success");

      // Reset after 2 seconds
      setTimeout(() => {
        setStatus("empty");
        setText("");
      }, 2000);
    } catch (error) {
      setStatus("error");
      setTimeout(() => setStatus("typing"), 2000);
    }
  };

  const handleTextChange = (e) => {
    const newText = e.target.value;
    setText(newText);
    setStatus(newText.trim() === "" ? "empty" : "typing");
  };

  return (
    <div>
      <h2>5. Reactive UI with State (Declarative Approach)</h2>

      {status === "success" && (
        <div
          style={{
            background: "#d4edda",
            padding: "15px",
            borderRadius: "4px",
            marginBottom: "15px",
          }}
        >
          ✅ Thank you! Your message was sent successfully.
        </div>
      )}

      {status === "error" && (
        <div
          style={{
            background: "#f8d7da",
            padding: "15px",
            borderRadius: "4px",
            marginBottom: "15px",
          }}
        >
          ❌ Error: Message must be at least 5 characters long.
        </div>
      )}

      <div style={{ display: status === "submitting" ? "none" : "block" }}>
        <textarea
          value={text}
          onChange={handleTextChange}
          placeholder="Type your message here..."
          disabled={status === "submitting"}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            minHeight: "100px",
          }}
        />

        <button
          onClick={handleSubmit}
          disabled={status === "empty" || status === "submitting"}
          style={{
            padding: "8px 16px",
            background:
              status === "empty" || status === "submitting"
                ? "#ccc"
                : "#28a745",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor:
              status === "empty" || status === "submitting"
                ? "not-allowed"
                : "pointer",
          }}
        >
          {status === "submitting" ? "Submitting..." : "Submit Message"}
        </button>
      </div>

      {status === "submitting" && (
        <div style={{ textAlign: "center", padding: "20px" }}>
          ⏳ Sending your message...
        </div>
      )}

      <p>
        <small>
          ✅ Single status variable controls all UI states
          (empty/typing/submitting/success/error)
        </small>
      </p>
    </div>
  );
}

// ============================================
// EXAMPLE 6: Assignment Solution (from Odin Project)
// ============================================
function Example6_AssignmentSolution() {
  // Solution to the lesson assignment
  const [firstName, setFirstName] = useState("John");
  const [lastName, setLastName] = useState("Doe");

  // Full name is COMPUTED during render (not stored in state)
  const fullName = `${firstName} ${lastName}`;

  return (
    <div>
      <h2>6. Assignment Solution (Odin Project)</h2>
      <p>
        <strong>Task:</strong> Create two input fields that update a full name
        in real-time.
      </p>

      <div
        style={{
          background: "#fff3cd",
          padding: "20px",
          borderRadius: "8px",
          border: "1px solid #ffc107",
        }}
      >
        <h1 style={{ color: "#856404" }}>{fullName || "Enter your name"}</h1>

        <div style={{ marginBottom: "10px" }}>
          <label>First Name: </label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="First name"
            style={{ marginLeft: "8px", padding: "6px", width: "200px" }}
          />
        </div>

        <div>
          <label>Last Name: </label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Last name"
            style={{ marginLeft: "8px", padding: "6px", width: "200px" }}
          />
        </div>

        <p style={{ marginTop: "15px", fontSize: "14px", color: "#666" }}>
          ✅ Full name is computed during render (not stored in state)
          <br />
          ✅ Each input is a controlled component
          <br />✅ No redundant state (fullName is derived, not stored)
        </p>
      </div>
    </div>
  );
}

export default function ActiveStateExample() {
  const stateExamples = [
    { id: 1, name: "Basic Counter", component: BasicCounter },
    { id: 2, name: "Multiple States", component: MultipleStates },
    { id: 3, name: "Functional Updates", component: FunctionalUpdates },
    { id: 4, name: "Objects State", component: ObjectState },
    { id: 5, name: "Arrays State", component: ArrayState },
    { id: 6, name: "Lazy Initial State", component: LazyInitialState },
    {
      id: 7,
      name: "🎯 ASSIGNMENT SOLUTION",
      component: BackgroundColorChanger,
    },
    { id: 8, name: "Rules Of Hook", component: RulesOfHooks },
    { id: 9, name: "Grouping State", component: Example1_GroupingState },
    {
      id: 10,
      name: "Avoiding Contradictions",
      component: Example2_AvoidingContradictions,
    },
    {
      id: 11,
      name: "Updating Objects",
      component: Example3_UpdatingObjects,
    },
    {
      id: 12,
      name: "Updating Arrays",
      component: Example4_UpdatingArrays,
    },
    {
      id: 13,
      name: "Reactive UI",
      component: Example5_ReactiveUI,
    },
    {
      id: 14,
      name: "Odin Assignment Solution",
      component: Example6_AssignmentSolution,
    },
  ];

  const [activeStateExample, setActiveStateExample] = useState(1);

  const ActiveStateComponent = stateExamples.find(
    (ex) => ex.id === activeStateExample,
  ).component;

  return (
    <div>
      <h2 style={{ color: "#61dafb", marginBottom: "20px" }}>
        React State Management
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
        {stateExamples.map((example) => (
          <button
            key={example.id}
            onClick={() => {
              setActiveStateExample(example.id);
            }}
            style={{
              padding: "10px 20px",
              backgroundColor:
                activeStateExample === example.id ? "#61dafb" : "#444",
              color: activeStateExample === example.id ? "#282c34" : "white",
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
        <ActiveStateComponent />
      </div>
    </div>
  );
}
