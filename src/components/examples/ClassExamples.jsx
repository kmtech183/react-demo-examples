import { Component, useState } from "react";
// ============================================
// STYLES
// ============================================

const stylesClass = {
  section: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "20px",
    margin: "20px 0",
    backgroundColor: "#f9f9f9",
  },

  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "20px",
    margin: "10px 0",
    backgroundColor: "white",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  input: {
    padding: "8px",
    margin: "0 10px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  button: {
    padding: "8px 16px",
    margin: "5px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    backgroundColor: "#61dafb",
    color: "#282c34",
    fontWeight: "bold",
    fontSize: "14px",
  },
  form: {
    marginBottom: "20px",
    display: "flex",
    gap: "10px",
    alignItems: "center",
    flexWrap: "wrap",
  },
  countDisplay: {
    margin: "10px 0",
    padding: "10px",
    backgroundColor: "#e3f2fd",
    borderRadius: "4px",
    textAlign: "center",
  },
  todoList: {
    listStyle: "none",
    padding: 0,
  },
  todoItem: {
    margin: "10px 0",
    padding: "10px",
    backgroundColor: "#f5f5f5",
    borderRadius: "4px",
  },
  todoContent: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
    flexWrap: "wrap",
  },
  todoText: {
    flex: 1,
    fontSize: "16px",
  },
  buttonGroup: {
    display: "flex",
    gap: "8px",
  },
  editContainer: {
    display: "flex",
    gap: "8px",
    alignItems: "center",
    flexWrap: "wrap",
  },
  editInput: {
    flex: 1,
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  emptyMessage: {
    textAlign: "center",
    color: "#666",
    padding: "20px",
  },
  /*  STYLES - Inline for demonstration - Odin React 15 - React Component Lifecycle Methods Explained */
  parentContainer: {
    fontFamily: "Arial, sans-serif",
    maxWidth: "800px",
    margin: "0 auto",
    padding: "20px",
    backgroundColor: "#f5f5f5",
    borderRadius: "8px",
  },
  container: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    marginTop: "20px",
  },
  statusBox: {
    backgroundColor: "#e3f2fd",
    padding: "10px",
    borderRadius: "4px",
    marginBottom: "15px",
    fontFamily: "monospace",
  },
  buttonGroupLifeCycle: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px",
  },
  dataBox: {
    backgroundColor: "#f0f0f0",
    padding: "10px",
    borderRadius: "4px",
    marginBottom: "10px",
  },
  instructions: {
    marginTop: "15px",
    padding: "8px",
    backgroundColor: "#fff3cd",
    borderRadius: "4px",
    color: "#856404",
  },
  controlBar: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    marginBottom: "15px",
  },
  info: {
    marginLeft: "auto",
    fontFamily: "monospace",
    backgroundColor: "#e9ecef",
    padding: "5px 10px",
    borderRadius: "4px",
  },
  unmountedMessage: {
    textAlign: "center",
    padding: "40px",
    backgroundColor: "#f8d7da",
    borderRadius: "8px",
    color: "#721c24",
  },
  legend: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#e9ecef",
    borderRadius: "8px",
    fontSize: "14px",
  },
  /*  STYLES - Inline for demonstration - Odin React 15 - React Component Lifecycle Methods Explained */
};
// ============================================
// COMPARISON: Functional vs Class
// ============================================

// Functional component for comparison
const FunctionalInput = ({ name }) => {
  const [todos, setTodos] = useState(["Just some demo tasks", "As an example"]);
  const [inputVal, setInputVal] = useState("");

  const handleInputChange = (e) => {
    setInputVal(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputVal.trim() && inputVal != "") {
      setTodos((prevTodos) => [...prevTodos, inputVal]);
      setInputVal("");
    }
  };

  return (
    <section style={stylesClass.section}>
      <h3>{name}</h3>
      <form onSubmit={handleSubmit}>
        <label htmlFor="task-entry-functional">Enter a task: </label>
        <input
          type="text"
          id="task-entry-functional"
          value={inputVal}
          onChange={handleInputChange}
          style={stylesClass.input}
        />
        <button style={stylesClass.button} type="submit">
          Submit
        </button>
      </form>
      <h4>All the tasks!</h4>
      <ul>
        {todos.map((todo) => (
          <li style={stylesClass.todoItem} key={todo}>
            {todo}
          </li>
        ))}
      </ul>
    </section>
  );
};

// Class component for comparison
class ClassComponentWithProps extends Component {
  render() {
    return (
      <div>
        <h3>Hello, {this.props.name}!</h3>
        <p>Age: {this.props.age}</p>
      </div>
    );
  }
}

const FunctionalVsClassDemo = () => {
  const [showFunctional, setShowFunctional] = useState(true);

  return (
    <div>
      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <button
          onClick={() => setShowFunctional(true)}
          style={{
            padding: "10px 20px",
            marginRight: "10px",
            backgroundColor: showFunctional ? "#61dafb" : "#ccc",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Show Functional Component
        </button>
        <button
          onClick={() => setShowFunctional(false)}
          style={{
            padding: "10px 20px",
            backgroundColor: !showFunctional ? "#61dafb" : "#ccc",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Show Class Component
        </button>
      </div>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {showFunctional ? (
          <div style={{ flex: 1 }}>
            <h3>⚛️ Functional Component (Modern)</h3>
            <FunctionalInput name="Functional Example" />
          </div>
        ) : (
          <div style={{ flex: 1 }}>
            <h3>🏛️ Class Component (Legacy)</h3>
            <ClassComponentWithProps name="Class Example" age={25} />
            <p style={{ fontSize: "12px", color: "#666", marginTop: "10px" }}>
              ⚠️ Note: This is a basic class component. For state management,
              see other examples.
            </p>
          </div>
        )}

        <div
          style={{
            flex: 1,
            backgroundColor: "#fff3cd",
            padding: "15px",
            borderRadius: "8px",
          }}
        >
          <h4>📖 Key Differences</h4>
          <table style={{ width: "100%", fontSize: "14px" }}>
            <thead>
              <tr>
                <th>Feature</th>
                <th>Functional</th>
                <th>Class</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>State</td>
                <td>
                  <code>useState</code>
                </td>
                <td>
                  <code>this.state</code>
                </td>
              </tr>
              <tr>
                <td>Props</td>
                <td>Function arguments</td>
                <td>
                  <code>this.props</code>
                </td>
              </tr>
              <tr>
                <td>Lifecycle</td>
                <td>
                  <code>useEffect</code>
                </td>
                <td>
                  <code>componentDidMount</code> etc.
                </td>
              </tr>
              <tr>
                <td>Binding</td>
                <td>Not needed</td>
                <td>
                  Need <code>.bind(this)</code> or arrow functions
                </td>
              </tr>
              <tr>
                <td>Code length</td>
                <td>Shorter</td>
                <td>More verbose</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ============================================
// EXAMPLE 2: State & setState
// ============================================

class CounterModern extends Component {
  state = {
    count: 0,
    step: 1,
  };

  increment = () => {
    this.setState({ count: this.state.count + this.state.step });
  };

  decrement = () => {
    this.setState({ count: this.state.count - this.state.step });
  };

  handleStepChange = (e) => {
    this.setState({ step: Number(e.target.value) });
  };

  render() {
    return (
      <div style={stylesClass.card}>
        <h3>📊 Counter with State</h3>
        <p
          style={{ fontSize: "32px", fontWeight: "bold", textAlign: "center" }}
        >
          {this.state.count}
        </p>
        <div
          style={{
            display: "flex",
            gap: "10px",
            justifyContent: "center",
            marginBottom: "10px",
          }}
        >
          <button onClick={this.decrement} style={stylesClass.button}>
            -{this.state.step}
          </button>
          <button onClick={this.increment} style={stylesClass.button}>
            +{this.state.step}
          </button>
        </div>
        <div style={{ textAlign: "center" }}>
          <label>Step size: </label>
          <input
            type="number"
            value={this.state.step}
            onChange={this.handleStepChange}
            style={{ width: "60px", marginLeft: "10px" }}
          />
        </div>
        <p style={{ fontSize: "12px", color: "#666", marginTop: "10px" }}>
          💡 State initialized as class property. Methods use arrow functions
          for auto-binding.
        </p>
      </div>
    );
  }
}

// ============================================
// EXAMPLE 3: Async setState Demo
// ============================================
class AsyncStateDemo extends Component {
  state = { count: 0 };

  // ❌ WRONG - multiple updates don't work as expected
  handleWrongMultiple = () => {
    this.setState({ count: this.state.count + 1 });
    this.setState({ count: this.state.count + 1 });
    this.setState({ count: this.state.count + 1 });
    // Result: count only increases by 1, not 3!
  };

  // ✅ CORRECT - using functional updates
  handleCorrectMultiple = () => {
    this.setState((prev) => ({ count: prev.count + 1 }));
    this.setState((prev) => ({ count: prev.count + 1 }));
    this.setState((prev) => ({ count: prev.count + 1 }));
    // Result: count increases by 3
  };

  // Getting updated value after setState
  handleWithCallback = () => {
    this.setState({ count: this.state.count + 1 }, () => {
      console.log("Updated count:", this.state.count);
      alert(`Count is now: ${this.state.count}`);
    });
  };

  reset = () => {
    this.setState({ count: 0 });
  };

  render() {
    return (
      <div style={stylesClass.card}>
        <h3>🔄 Async setState Demo</h3>
        <p
          style={{
            margin: "10px 0",
            fontSize: "28px",
            fontWeight: "bold",
            textAlign: "center",
          }}
        >
          Count: {this.state.count}
        </p>
        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <button
            onClick={this.handleWrongMultiple}
            style={{ ...stylesClass.button, backgroundColor: "#dc3545" }}
          >
            ❌ Wrong (increases by 1)
          </button>
          <button
            onClick={this.handleCorrectMultiple}
            style={{ ...stylesClass.button, backgroundColor: "#28a745" }}
          >
            ✅ Correct (increases by 3)
          </button>
          <button
            onClick={this.handleWithCallback}
            style={{ ...stylesClass.button, backgroundColor: "#17a2b8" }}
          >
            With Callback
          </button>
          <button
            onClick={this.reset}
            style={{ ...stylesClass.button, backgroundColor: "#6c757d" }}
          >
            Reset
          </button>
        </div>
        <p style={{ fontSize: "12px", color: "#666", marginTop: "15px" }}>
          💡 setState is asynchronous. Use functional updates when new state
          depends on previous state.
        </p>
      </div>
    );
  }
}

// ============================================
// EXAMPLE 4: 'this' Binding Demo
// ============================================

// Working example with bind in constructor
class BindInConstructor extends Component {
  constructor(props) {
    super(props);
    this.state = { clicked: false, count: 0 };
    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    this.setState((prev) => ({
      clicked: true,
      count: prev.count + 1,
    }));
  }

  render() {
    return (
      <div style={stylesClass.card}>
        <h3>🔗 Solution 1: Bind in Constructor</h3>
        <p>Clicked: {this.state.clicked ? "Yes" : "No"}</p>
        <p>Count: {this.state.count}</p>
        <button onClick={this.handleClick} style={stylesClass.button}>
          Click Me (Bound in constructor)
        </button>
        <p style={{ fontSize: "12px", color: "#666", marginTop: "10px" }}>
          ✅ Method bound once in constructor - traditional approach
        </p>
      </div>
    );
  }
}

// Working example with arrow functions
class ArrowFunctionBinding extends Component {
  state = { clicked: false, count: 0 };

  handleClick = () => {
    this.setState((prev) => ({
      clicked: true,
      count: prev.count + 1,
    }));
  };

  render() {
    return (
      <div style={stylesClass.card}>
        <h3>⚡ Solution 2: Arrow Functions (Recommended)</h3>
        <p>Clicked: {this.state.clicked ? "Yes" : "No"}</p>
        <p>Count: {this.state.count}</p>
        <button onClick={this.handleClick} style={stylesClass.button}>
          Click Me (Arrow function)
        </button>
        <p style={{ fontSize: "12px", color: "#666", marginTop: "10px" }}>
          ✅ Auto-binding with arrow functions - modern approach
        </p>
      </div>
    );
  }
}

// Combined binding demo
const ThisBindingDemo = () => {
  const [showBroken, setShowBroken] = useState(false);

  return (
    <div>
      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <button
          onClick={() => setShowBroken(false)}
          style={{
            padding: "10px 20px",
            marginRight: "10px",
            backgroundColor: !showBroken ? "#61dafb" : "#ccc",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Show Working Examples
        </button>
        <button
          onClick={() => setShowBroken(true)}
          style={{
            padding: "10px 20px",
            backgroundColor: showBroken ? "#dc3545" : "#ccc",
            color: showBroken ? "white" : "black",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          ⚠️ Show Broken Example
        </button>
      </div>

      {showBroken ? (
        <div
          style={{
            backgroundColor: "#f8d7da",
            color: "#721c24",
            padding: "20px",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <h3>❌ Broken Component (No Binding)</h3>
          <p>
            This component would crash because <code>this</code> is undefined in
            the event handler.
          </p>
          <pre
            style={{
              backgroundColor: "#fff",
              padding: "10px",
              borderRadius: "5px",
              overflow: "auto",
            }}
          >
            {`class BrokenComponent extends Component {
  handleClick() {
    // 'this' is undefined here!
    this.setState({ clicked: true }); // 💥 ERROR
  }
  
  render() {
    return <button onClick={this.handleClick}>Click me</button>;
  }
}`}
          </pre>
          <p>
            ✅ <strong>Solution:</strong> Bind in constructor or use arrow
            functions
          </p>
        </div>
      ) : (
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          <div style={{ flex: 1 }}>
            <BindInConstructor />
          </div>
          <div style={{ flex: 1 }}>
            <ArrowFunctionBinding />
          </div>
        </div>
      )}
    </div>
  );
};

class LifecycleChild extends Component {
  componentDidMount() {
    console.log("  🟢 Child component mounted");
  }

  componentWillUnmount() {
    console.log("  🔴 Child component unmounted");
  }

  render() {
    return (
      <p>✨ I'm a child component! Check the console for lifecycle logs ✨</p>
    );
  }
}

class LifecycleDemo extends Component {
  state = {
    count: 0,
    showChild: true,
  };

  constructor(props) {
    super(props);
    console.log("🔵 1. Constructor - Component is being created");
  }

  componentDidMount() {
    console.log("🟢 3. componentDidMount - Component mounted to DOM");
    console.log("   Good place for: API calls, subscriptions, timers");
  }

  componentDidUpdate(prevProps, prevState) {
    console.log("🟡 componentDidUpdate - Component re-rendered");
    console.log(
      "   Count changed from",
      prevState.count,
      "to",
      this.state.count,
    );
  }

  componentWillUnmount() {
    console.log("🔴 componentWillUnmount - Component is being removed");
    console.log("   Good place for: Cleanup timers, remove event listeners");
  }

  increment = () => {
    this.setState((prev) => ({ count: prev.count + 1 }));
  };

  toggleChild = () => {
    this.setState((prev) => ({ showChild: !prev.showChild }));
  };

  render() {
    console.log("🟠 2. render - Rendering JSX (also runs after every update)");

    return (
      <div style={stylesClass.card}>
        <h3>🔄 Lifecycle Methods Demo</h3>
        <p
          style={{
            backgroundColor: "#fff3cd",
            padding: "10px",
            borderRadius: "5px",
          }}
        >
          ⚠️ <strong>Open browser console (F12)</strong> to see lifecycle logs!
        </p>
        <p>
          Count: <strong>{this.state.count}</strong>
        </p>
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <button onClick={this.increment} style={stylesClass.button}>
            Increment
          </button>
          <button onClick={this.toggleChild} style={stylesClass.button}>
            {this.state.showChild ? "Unmount" : "Mount"} Child Component
          </button>
        </div>

        {this.state.showChild && <LifecycleChild />}

        <details style={{ marginTop: "15px" }}>
          <summary style={{ cursor: "pointer", color: "#666" }}>
            📖 Lifecycle Order (click to expand)
          </summary>
          <pre
            style={{
              backgroundColor: "#282c34",
              color: "#abb2bf",
              padding: "10px",
              borderRadius: "5px",
              marginTop: "10px",
            }}
          >
            {`Initial Mount:
1. constructor()
2. render()
3. componentDidMount()

Updates (setState):
1. render()
2. componentDidUpdate()

Unmount:
1. componentWillUnmount()`}
          </pre>
        </details>
      </div>
    );
  }
}

// ============================================
// EXAMPLE 6: Complete Todo App with All Assignments
// ============================================

// Separate Count component (Assignment 2)
export class Count extends Component {
  render() {
    const { todos } = this.props;
    const count = todos.length;

    return (
      <div style={stylesClass.countDisplay}>
        <strong>📊 Live Counter:</strong> You have {count} active task
        {count !== 1 ? "s" : ""}
      </div>
    );
  }
}

export class CompleteTodoApp extends Component {
  state = {
    todos: [
      "Learn React class components",
      "Complete The Odin Project",
      "Build a project",
    ],
    inputVal: "",
    editingIndex: null,
    editingText: "",
  };

  // Assignment 1: Delete functionality
  handleDelete = (indexToDelete) => {
    this.setState((prevState) => ({
      todos: prevState.todos.filter((_, index) => index !== indexToDelete),
    }));
  };

  // Assignment 3: Edit functionality
  handleEditClick = (index, currentText) => {
    this.setState({
      editingIndex: index,
      editingText: currentText,
    });
  };

  handleEditChange = (e) => {
    this.setState({ editingText: e.target.value });
  };

  handleEditSubmit = (index) => {
    this.setState((prevState) => {
      const updatedTodos = [...prevState.todos];
      updatedTodos[index] = prevState.editingText;
      return {
        todos: updatedTodos,
        editingIndex: null,
        editingText: "",
      };
    });
  };

  handleEditCancel = () => {
    this.setState({
      editingIndex: null,
      editingText: "",
    });
  };

  // Add new todo
  handleInputChange = (e) => {
    this.setState({ inputVal: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    if (this.state.inputVal.trim() === "") return;

    this.setState((prevState) => ({
      todos: [...prevState.todos, prevState.inputVal],
      inputVal: "",
    }));
  };

  handleClearAll = () => {
    if (window.confirm("Delete all tasks?")) {
      this.setState({ todos: [] });
    }
  };

  render() {
    const { todos, inputVal, editingIndex, editingText } = this.state;

    return (
      <div>
        <h3>✅ Complete Todo App (All Assignments)</h3>
        <p style={{ color: "#666", marginBottom: "20px" }}>
          Includes: Delete button (Assignment 1) | Count component (Assignment
          2) | Edit functionality (Assignment 3)
        </p>
        {/* Add todo form */}
        <form onSubmit={this.handleSubmit} style={stylesClass.form}>
          <label htmlFor="todo-input">New task: </label>
          <input
            id="todo-input"
            type="text"
            value={inputVal}
            onChange={this.handleInputChange}
            placeholder="What needs to be done?"
            style={stylesClass.input}
          />
          <button type="submit" style={stylesClass.button}>
            ➕ Add Task
          </button>
        </form>
        {/* Assignment 2: Count component */}
        <Count todos={todos} />
        {/* Todo list */}
        <h4>All tasks ({todos.length}):</h4>
        {todos.length === 0 ? (
          <p style={stylesClass.emptyMessage}>
            ✨ No tasks yet! Add one above.
          </p>
        ) : (
          <ul style={stylesClass.todoList}>
            {todos.map((todo, index) => (
              <li key={index} style={stylesClass.todoItem}>
                {editingIndex === index ? (
                  // EDIT MODE (Assignment 3)
                  <div style={stylesClass.editContainer}>
                    <input
                      type="text"
                      value={editingText}
                      onChange={this.handleEditChange}
                      style={stylesClass.editInput}
                      autoFocus
                      onKeyDown={(e) => {
                        if (e.key === "Enter") this.handleEditSubmit(index);
                        if (e.key === "Escape") this.handleEditCancel();
                      }}
                    />
                    <button
                      onClick={() => this.handleEditSubmit(index)}
                      style={{
                        ...stylesClass.button,
                        backgroundColor: "#28a745",
                      }}
                    >
                      💾 Resubmit
                    </button>
                    <button
                      onClick={this.handleEditCancel}
                      style={{
                        ...stylesClass.button,
                        backgroundColor: "#6c757d",
                      }}
                    >
                      ❌ Cancel
                    </button>
                  </div>
                ) : (
                  // DISPLAY MODE
                  <div style={stylesClass.todoContent}>
                    <span style={stylesClass.todoText}>{todo}</span>
                    <div style={stylesClass.buttonGroup}>
                      {/* Assignment 3: Edit button */}
                      <button
                        onClick={() => this.handleEditClick(index, todo)}
                        style={{
                          ...stylesClass.button,
                          backgroundColor: "#ffc107",
                          color: "#282c34",
                        }}
                      >
                        ✏️ Edit
                      </button>
                      {/* Assignment 1: Delete button */}
                      <button
                        onClick={() => this.handleDelete(index)}
                        style={{
                          ...stylesClass.button,
                          backgroundColor: "#dc3545",
                        }}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
        {/* Clear all button (bonus) */}
        {todos.length > 0 && (
          <button
            onClick={this.handleClearAll}
            style={{
              ...stylesClass.button,
              backgroundColor: "#dc3545",
              width: "100%",
              marginTop: "10px",
            }}
          >
            🧹 Clear All Tasks
          </button>
        )}
      </div>
    );
  }
}

// ============================================
// EXAMPLE 7: super(props) Deep Dive
// ============================================

export class SuperPropsDemo extends Component {
  constructor(props) {
    super(props);
    console.log("super(props) demo:");
    console.log("  this.props:", this.props);
    console.log("  this.props.name:", this.props?.name);
  }

  render() {
    return (
      <div style={stylesClass.card}>
        <h3>📦 super(props) Deep Dive</h3>
        <p>
          Name from props:{" "}
          <strong>{this.props.name || "No name provided"}</strong>
        </p>
        <p>
          Age from props: <strong>{this.props.age || "N/A"}</strong>
        </p>
        <div
          style={{
            backgroundColor: "#e8f4f8",
            padding: "15px",
            borderRadius: "5px",
            marginTop: "15px",
          }}
        >
          <h4 style={{ margin: "0 0 10px 0" }}>🔍 Why super(props)?</h4>
          <pre style={{ margin: 0, fontSize: "12px" }}>
            {`constructor(props) {
  super(props);  // MUST call super() before using 'this'
  // Now this.props is available
  console.log(this.props); // ✅ Works
}`}
          </pre>
          <p style={{ marginTop: "10px", fontSize: "12px" }}>
            💡 <code>super(props)</code> calls the parent (Component)
            constructor, which sets up <code>this.props</code> for your
            component.
          </p>
        </div>
      </div>
    );
  }
}

// ============================================
// EXAMPLE 8: Chap 15 Lifecycle Methods - Child COMPONENT - Controls mounting/unmounting
// ============================================
// ============================================
// MAIN DEMO COMPONENT - Demonstrates all 4 lifecycle methods
// ============================================
class LifecycleChildDemo extends Component {
  constructor(props) {
    super(props);
    console.log("🔧 1. constructor() - Component is being initialized");

    this.state = {
      count: 0,
      userData: null,
      isLoading: true,
      timerSeconds: 0,
    };

    // Bind methods (required for class components when passing as callbacks)
    this.incrementCount = this.incrementCount.bind(this);
    this.refetchUserData = this.refetchUserData.bind(this);
  }

  // ===== LIFECYCLE METHOD 1: render() =====
  // Runs on mount AND every update
  // Must be pure - no setState here!
  render() {
    console.log("🎨 render() - Rendering UI (count:", this.state.count, ")");

    return (
      <div style={stylesClass.container}>
        <h2>🔄 React Component Lifecycle Demo</h2>

        {/* Display current stage */}
        <div style={stylesClass.statusBox}>
          <strong>Current State:</strong>
          <br />
          Count: {this.state.count} | Timer: {this.state.timerSeconds}s
          {this.state.userData && (
            <span> | User: {this.state.userData.name}</span>
          )}
        </div>

        {/* Controls */}
        <div style={stylesClass.buttonGroupLifeCycle}>
          <button onClick={this.incrementCount}>
            Increment Count (Triggers Update)
          </button>
          <button onClick={this.refetchUserData}>
            Refetch User Data (Triggers Update)
          </button>
        </div>

        {/* Display user data or loading state */}
        <div style={stylesClass.dataBox}>
          <strong>User Data:</strong>
          <br />
          {this.state.isLoading ? (
            "Loading..."
          ) : this.state.userData ? (
            <>
              Name: {this.state.userData.name}
              <br />
              Email: {this.state.userData.email}
            </>
          ) : (
            "No user data yet"
          )}
        </div>

        {/* Instructions */}
        <div style={stylesClass.instructions}>
          <small>
            Check the browser console (F12) to see lifecycle method logs!
            <br />
            <strong>Note:</strong> Timer updates every second via setInterval
          </small>
        </div>
      </div>
    );
  }

  // ===== LIFECYCLE METHOD 2: componentDidMount =====
  // Runs AFTER component is inserted into DOM
  // Perfect for: API calls, timers, subscriptions, DOM manipulation
  componentDidMount() {
    console.log("✅ 2. componentDidMount() - Component mounted to DOM");

    // Fetch initial user data (simulated API call)
    this.fetchUserData();

    // Start a timer to demonstrate cleanup later
    this.timerInterval = setInterval(() => {
      this.setState((prevState) => ({
        timerSeconds: prevState.timerSeconds + 1,
      }));
      console.log("⏰ Timer tick:", this.state.timerSeconds + 1);
    }, 1000);

    // You can also do direct DOM manipulation here
    console.log(
      "📏 DOM element height:",
      document.querySelector(".lifecycle-demo")?.offsetHeight,
    );
  }

  // ===== LIFECYCLE METHOD 3: componentDidUpdate =====
  // Runs AFTER component re-renders (not on initial mount)
  // Be careful: MUST use conditionals to avoid infinite loops!
  componentDidUpdate(prevProps, prevState) {
    console.log("🔄 3. componentDidUpdate() - Component updated");
    console.log(
      "   Previous count:",
      prevState.count,
      "→ Current count:",
      this.state.count,
    );

    // ✅ SAFE: Conditional update based on previous state
    // This will only run when count reaches multiples of 5
    if (
      this.state.count !== prevState.count &&
      this.state.count % 5 === 0 &&
      this.state.count !== 0
    ) {
      console.log("   🎉 Count is a multiple of 5! Updating document title...");
      document.title = `Count is ${this.state.count}! 🎉`;
    }

    // Another example: Re-fetch data if userId prop changed (commented as we don't have userId prop)
    // if (this.props.userId !== prevProps.userId) {
    //   this.fetchUserData();
    // }

    // ⚠️ DANGER ZONE - Uncommenting this would cause infinite loop!
    // this.setState({ count: this.state.count + 1 });
  }

  // ===== LIFECYCLE METHOD 4: componentWillUnmount =====
  // Runs RIGHT BEFORE component is removed from DOM
  // Perfect for: cleanup (timers, subscriptions, cancel requests)
  componentWillUnmount() {
    console.log("🗑️ 4. componentWillUnmount() - Cleaning up before removal");

    // Clear the timer interval to prevent memory leaks
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      console.log("   ⏰ Timer interval cleared");
    }

    // Reset document title
    document.title = "React App";
    console.log("   📄 Document title reset");
  }

  // ===== HELPER METHODS =====
  incrementCount() {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  }

  refetchUserData() {
    console.log("   🔄 Manual refetch triggered");
    this.setState({ isLoading: true }, () => {
      this.fetchUserData();
    });
  }

  // Simulated API call
  fetchUserData() {
    console.log("   📡 Fetching user data...");

    // Simulate network delay
    setTimeout(() => {
      const mockUserData = {
        name: "John Doe",
        email: "john.doe@example.com",
        id: Math.floor(Math.random() * 1000),
      };

      this.setState({
        userData: mockUserData,
        isLoading: false,
      });
      console.log("   ✅ User data fetched:", mockUserData.name);
    }, 500);
  }
}
// ============================================
// EXAMPLE 8: Chap 15 Lifecycle Methods - PARENT COMPONENT - Controls mounting/unmounting
// ============================================
class LifecycleParent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showDemo: true,
      forceUpdateTrigger: 0,
    };

    this.toggleDemo = this.toggleDemo.bind(this);
    this.forceParentUpdate = this.forceParentUpdate.bind(this);
  }

  toggleDemo() {
    console.log("\n" + "=".repeat(50));
    console.log(
      this.state.showDemo
        ? "🔄 Unmounting component..."
        : "🔄 Mounting component...",
    );
    console.log("=".repeat(50) + "\n");

    this.setState((prevState) => ({
      showDemo: !prevState.showDemo,
    }));
  }

  forceParentUpdate() {
    this.setState((prevState) => ({
      forceUpdateTrigger: prevState.forceUpdateTrigger + 1,
    }));
  }

  render() {
    return (
      <div className="lifecycle-demo" style={stylesClass.parentContainer}>
        <h1>📘 React Lifecycle Methods - Complete Demo</h1>

        <div style={stylesClass.controlBar}>
          <button
            onClick={this.toggleDemo}
            style={{
              backgroundColor: this.state.showDemo ? "#dc3545" : "#28a745",
            }}
          >
            {this.state.showDemo ? "Unmount Component" : "Mount Component"}
          </button>

          <button onClick={this.forceParentUpdate}>
            Force Parent Update (Doesn't affect child)
          </button>

          <span style={stylesClass.info}>
            Parent Updates: {this.state.forceUpdateTrigger}
          </span>
        </div>

        <hr />

        {this.state.showDemo ? (
          <LifecycleChildDemo />
        ) : (
          <div style={stylesClass.unmountedMessage}>
            ⚡ Component is unmounted. Check console for cleanup logs!
            <br />
            <small>
              Click "Mount Component" to see the lifecycle start over
            </small>
          </div>
        )}

        <div style={stylesClass.legend}>
          <h3>📖 Console Log Legend</h3>
          <ul>
            <li>
              <strong>🔧 constructor</strong> - Component initialization
            </li>
            <li>
              <strong>🎨 render</strong> - UI rendering (runs on mount AND
              updates)
            </li>
            <li>
              <strong>✅ componentDidMount</strong> - After first render (API
              calls, timers)
            </li>
            <li>
              <strong>🔄 componentDidUpdate</strong> - After subsequent renders
              (with conditions)
            </li>
            <li>
              <strong>🗑️ componentWillUnmount</strong> - Before removal
              (cleanup)
            </li>
          </ul>
        </div>
      </div>
    );
  }
}

export default function ClassExamples() {
  const classExamples = [
    { id: 1, name: "🏠 Functional vs Class", component: FunctionalVsClassDemo },
    { id: 2, name: "📊 State & setState", component: CounterModern },
    { id: 3, name: "🔄 Async setState", component: AsyncStateDemo },
    { id: 4, name: "🔗 'this' Binding", component: ThisBindingDemo },
    { id: 5, name: "🔄 Lifecycle Methods", component: LifecycleDemo },
    { id: 6, name: "✅ Complete Todo App", component: CompleteTodoApp },
    { id: 7, name: "📦 super(props) Demo", component: SuperPropsDemo },
    { id: 8, name: "🔄 Chap 15 Lifecycle Methods", component: LifecycleParent },
  ];

  const [activeClassExample, setActiveClassExample] = useState(1);
  const ActiveClassComponent = classExamples.find(
    (ex) => ex.id === activeClassExample,
  ).component;

  return (
    <div>
      <div
        style={{
          marginBottom: "20px",
          padding: "15px",
          backgroundColor: "#e8f4f8",
          borderRadius: "8px",
          borderLeft: "4px solid #61dafb",
        }}
      >
        <h3 style={{ margin: 0, color: "#282c34" }}>
          📘 Understanding Class Components
        </h3>
        <p style={{ margin: "10px 0 0 0", color: "#555" }}>
          Class components were the primary way to build React components before
          hooks (pre-2019). They're still common in legacy codebases. Learn the
          key concepts: <strong>this.state</strong>,{" "}
          <strong>this.setState()</strong>, <strong>lifecycle methods</strong>,
          and <strong>this binding</strong>.
        </p>
      </div>

      {/* Navigation Buttons for Class Components */}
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
        {classExamples.map((example) => (
          <button
            key={example.id}
            onClick={() => setActiveClassExample(example.id)}
            style={{
              padding: "10px 20px",
              backgroundColor:
                activeClassExample === example.id ? "#61dafb" : "#444",
              color: activeClassExample === example.id ? "#282c34" : "white",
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

      {/* Active Class Component Example */}
      <div
        style={{
          backgroundColor: "#f5f5f5",
          borderRadius: "8px",
          minHeight: "500px",
          padding: "20px",
        }}
      >
        <ActiveClassComponent />
      </div>
    </div>
  );
}
