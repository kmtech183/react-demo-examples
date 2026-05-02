import { Component, useState } from "react";
// Example 1: Basic Keys with List Rendering
const TodoListExample = () => {
  const [todos, setTodos] = useState([
    {
      id: crypto.randomUUID(),
      task: "Mow the yard",
      completed: false,
    },
    {
      id: crypto.randomUUID(),
      task: "Work on Odin Projects",
      completed: false,
    },
    {
      id: crypto.randomUUID(),
      task: "Feed the cat",
      completed: false,
    },
  ]);

  const addTodo = () => {
    const newTodo = {
      id: crypto.randomUUID(),
      task: `Task ${todos.length + 1}`,
      completed: false,
    };
    // console.log(newTodo);
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  return (
    <div style={styles.card}>
      <h3>✅ Good Keys (Using Unique IDs)</h3>
      <button onClick={addTodo} style={styles.button}>
        Add Todo
      </button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} style={styles.listItem}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span style={todo.completed ? styles.completed : {}}>
              {todo.task}
            </span>
            <span style={styles.idLabel}>(ID: {todo.id.slice(0, 8)}...)</span>
          </li>
        ))}
      </ul>
      <p style={styles.note}>✅ Each todo has a stable, unique ID as its key</p>
    </div>
  );
};

// Example 2: BAD PATTERN - Using Index as Key
const BadIndexExample = () => {
  const [items, setItems] = useState(["Apple", "Banana", "Cherry"]);

  const addToTop = () => {
    setItems([`Fruit ${items.length + 1}`, ...items]);
  };

  const removeFirst = () => {
    setItems(items.slice(1));
  };

  const shuffle = () => {
    const shuffled = [...items];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setItems(shuffled);
  };
  return (
    <div style={styles.card}>
      <h3>⚠️ ANTI-PATTERN - Using Index as Key</h3>
      <div>
        <button onClick={addToTop} style={styles.button}>
          Add to Top
        </button>
        <button onClick={removeFirst} style={styles.button}>
          Remove First
        </button>
        <button onClick={shuffle} style={styles.button}>
          Shuffle
        </button>
      </div>
      <ul>
        {items.map((item, index) => (
          <li key={index} style={styles.listItem}>
            <input type="text" defaultValue={item} />
            <span style={styles.warningLabel}> (Index: {index})</span>
          </li>
        ))}
      </ul>
      <p style={styles.warning}>
        ⚠️ BUG: Try adding to top or shuffling - the input values won't match
        the labels!
      </p>
    </div>
  );
};

// Example 3: Fixed Version of Above (Using IDs)
const GoodKeyExample = () => {
  const [items, setItems] = useState([
    { id: crypto.randomUUID(), name: "Apple" },
    { id: crypto.randomUUID(), name: "Banana" },
    { id: crypto.randomUUID(), name: "Cherry" },
  ]);

  const addToTop = () => {
    const newItem = {
      id: crypto.randomUUID(),
      name: `Fruit ${items.length + 1}`,
    };
    setItems([newItem, ...items]);
  };

  const removeFirst = () => {
    setItems(items.slice(1));
  };

  const shuffle = () => {
    const shuffled = [...items];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setItems(shuffled);
  };

  return (
    <div style={styles.card}>
      <h3>✅ Fixed - Using Unique IDs as Keys</h3>
      <div>
        <button onClick={addToTop} style={styles.button}>
          Add to Top
        </button>
        <button onClick={removeFirst} style={styles.button}>
          Remove First
        </button>
        <button onClick={shuffle} style={styles.button}>
          Shuffle
        </button>
      </div>
      <ul>
        {items.map((item) => (
          <li key={item.id} style={styles.listItem}>
            <input type="text" defaultValue={item.name} />
            <span style={styles.idLabel}>(ID: {item.id.slice(0, 8)}...)</span>
          </li>
        ))}
      </ul>
      <p style={styles.note}>✅ Works correctly! Each item has a stable ID.</p>
    </div>
  );
};

// Example 4: NEVER Generate Keys on the Fly
const BadKeyGenerationExample = () => {
  const [count, setCount] = useState(0);
  const items = ["React", "Vue", "Angular"];

  const forceRerender = () => setCount(count + 1);

  return (
    <div style={styles.card}>
      <h3>⚠️ ANTI-PATTERN - Generating Keys During Render</h3>
      <button onClick={forceRerender} style={styles.button}>
        Force Re-render (Count: {count})
      </button>
      <ul>
        {items.map((item) => (
          <li key={crypto.randomUUID()} style={styles.listItem}>
            {item}
            <span style={styles.warningLabel}>(New Key Every Render)</span>
          </li>
        ))}
      </ul>
      <p style={styles.warning}>
        ⚠️ BAD: Each re-render generates new keys! React thinks these are brand
        new components every time.
      </p>
    </div>
  );
};

// Example 5: Using Keys to Reset Component State
const Game = ({ resetGame }) => {
  const [score, setScore] = useState(0);
  const [clicks, setClicks] = useState(0);

  const handleClick = () => {
    setScore(score + 1);
    setClicks(clicks + 1);
  };

  return (
    <div style={styles.gameContainer}>
      <h4>🎮 Game Component</h4>
      <p>Score: {score}</p>
      <p>Total Clicks: {clicks}</p>
      <button onClick={handleClick} style={styles.button}>
        Click Me!
      </button>
      <button onClick={resetGame} style={styles.resetButton}>
        Reset Game (via Key)
      </button>
      <p style={styles.note}>
        💡 Click "Reset Game" - it changes the key prop, forcing a complete
        reset!
      </p>
    </div>
  );
};

const GamePageExample = () => {
  const [key, setKey] = useState(0);

  const resetGame = () => setKey(key + 1);

  return (
    <div style={styles.card}>
      <h3>🎯 Using Keys to Reset Component State</h3>
      <Game key={key} resetGame={resetGame} />
      <p style={styles.note}>
        💡 The Game component's key changes from "{key}" to "{key + 1}" on reset
      </p>
    </div>
  );
};

// Example 6: Static List (Index as Key is OK here)
const StaticListExample = () => {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return (
    <div style={styles.card}>
      <h3>📅 Static List (Index as Key is Acceptable)</h3>
      <ul style={styles.gridList}>
        {months.map((month, index) => (
          <li key={index} style={styles.gridItem}>
            {index + 1}. {month}
          </li>
        ))}
      </ul>
      <p style={styles.note}>
        ✅ Using index as key is fine here because the list never changes.
      </p>
    </div>
  );
};

// CV Application Assignment
const CVApplication = () => {
  const [basicInfo, setBasicInfo] = useState({
    id: crypto.randomUUID(),
    name: "John Doe",
    phone: "(555) 123-4567",
    email: "john.doe@example.com",
  });

  const [education, setEducation] = useState([
    {
      id: crypto.randomUUID(),
      school: "University of Example",
      degree: "Bachelor of Science in Computer Science",
      period: "2018 - 2022",
    },
  ]);

  const [experience, setExperience] = useState([
    {
      id: crypto.randomUUID(),
      employer: "Tech Corp",
      position: "Frontend Developer",
      responsibilities: "Building React applications with proper key usage",
      period: "2022 - Present",
    },
  ]);

  const [editingSection, setEditingSection] = useState(null);
  const [editingItemId, setEditingItemId] = useState(null);

  const basicInfoFields = [
    { name: "name", label: "Full Name", type: "text" },
    { name: "phone", label: "Phone Number", type: "tel" },
    { name: "email", label: "Email Address", type: "email" },
  ];

  const educationFields = [
    { name: "school", label: "School Name", type: "text" },
    { name: "degree", label: "Degree/Field of Study", type: "text" },
    { name: "period", label: "Period Attended", type: "text" },
  ];

  const experienceFields = [
    { name: "employer", label: "Employer Name", type: "text" },
    { name: "position", label: "Position Title", type: "text" },
    { name: "responsibilities", label: "Responsibilities", type: "textarea" },
    { name: "period", label: "Employment Period", type: "text" },
  ];

  const handleSaveBasicInfo = (data) => {
    setBasicInfo({ ...data, id: basicInfo.id });
    setEditingSection(null);
  };

  const handleSaveEducation = (data) => {
    if (editingItemId) {
      setEducation(
        education.map((item) =>
          item.id === editingItemId ? { ...data, id: item.id } : item,
        ),
      );
    } else {
      setEducation([...education, { ...data, id: crypto.randomUUID() }]);
    }
    setEditingSection(null);
    setEditingItemId(null);
  };

  const handleSaveExperience = (data) => {
    if (editingItemId) {
      setExperience(
        experience.map((item) =>
          item.id === editingItemId ? { ...data, id: item.id } : item,
        ),
      );
    } else {
      setExperience([...experience, { ...data, id: crypto.randomUUID() }]);
    }
    setEditingSection(null);
    setEditingItemId(null);
  };

  const handleAddEducation = () => {
    setEditingSection("education");
    setEditingItemId(null);
  };

  const handleAddExperience = () => {
    setEditingSection("experience");
    setEditingItemId(null);
  };

  const handleEditEducation = (itemId) => {
    setEditingSection("education");
    setEditingItemId(itemId);
  };

  const handleEditExperience = (itemId) => {
    setEditingSection("experience");
    setEditingItemId(itemId);
  };

  const getCurrentEditData = () => {
    if (editingSection === "basic") return basicInfo;
    if (editingSection === "education" && editingItemId) {
      return education.find((e) => e.id === editingItemId);
    }
    if (editingSection === "experience" && editingItemId) {
      return experience.find((e) => e.id === editingItemId);
    }
    return {};
  };

  const getCurrentFields = () => {
    if (editingSection === "basic") return basicInfoFields;
    if (editingSection === "education") return educationFields;
    if (editingSection === "experience") return experienceFields;
    return [];
  };

  const getCurrentTitle = () => {
    if (editingSection === "basic") return "Basic Information";
    if (editingSection === "education")
      return editingItemId ? "Edit Education" : "Add New Education";
    if (editingSection === "experience")
      return editingItemId ? "Edit Experience" : "Add New Experience";
    return "";
  };

  const getCurrentSaveHandler = () => {
    if (editingSection === "basic") return handleSaveBasicInfo;
    if (editingSection === "education") return handleSaveEducation;
    if (editingSection === "experience") return handleSaveExperience;
    return () => {};
  };

  const EditForm = ({ title, data, fields, onSave, onCancel }) => {
    const [formData, setFormData] = useState(data);

    const handleChange = (field, value) => {
      setFormData({ ...formData, [field]: value });
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      onSave(formData);
    };

    return (
      <div style={styles.formContainer}>
        <h4 style={styles.formTitle}>{title}</h4>
        <form onSubmit={handleSubmit}>
          {fields.map((field) => (
            <div key={field.name} style={styles.formGroup}>
              <label style={styles.label}>{field.label}:</label>
              {field.type === "textarea" ? (
                <textarea
                  value={formData[field.name] || ""}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  style={styles.textarea}
                />
              ) : (
                <input
                  type={field.type || "text"}
                  value={formData[field.name] || ""}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  style={styles.input}
                />
              )}
            </div>
          ))}
          <div style={styles.formButtons}>
            <button type="submit" style={styles.saveButton}>
              Save
            </button>
            <button
              type="button"
              onClick={onCancel}
              style={styles.cancelButton}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  };

  return (
    <div style={styles.cvContainer}>
      <h3 style={styles.cvTitle}>
        📄 CV Application - The Odin Project Assignment
      </h3>
      <p style={styles.cvSubtitle}>
        Demonstrates proper key usage in a real-world application
      </p>

      {editingSection ? (
        <EditForm
          title={getCurrentTitle()}
          data={getCurrentEditData()}
          fields={getCurrentFields()}
          onSave={getCurrentSaveHandler()}
          onCancel={() => {
            setEditingSection(null);
            setEditingItemId(null);
          }}
        />
      ) : (
        <>
          <div style={styles.cvCard}>
            <h4>📋 Basic Information</h4>
            <div key={basicInfo.id} style={styles.infoRow}>
              <p>
                <strong>Name:</strong> {basicInfo.name}
              </p>
              <p>
                <strong>Phone:</strong> {basicInfo.phone}
              </p>
              <p>
                <strong>Email:</strong> {basicInfo.email}
              </p>
            </div>
            <button
              onClick={() => setEditingSection("basic")}
              style={styles.editButton}
            >
              Edit Basic Info
            </button>
          </div>

          <div style={styles.cvCard}>
            <h4>🎓 Education</h4>
            {education.map((edu) => (
              <div key={edu.id} style={styles.infoRow}>
                <p>
                  <strong>School:</strong> {edu.school}
                </p>
                <p>
                  <strong>Degree:</strong> {edu.degree}
                </p>
                <p>
                  <strong>Period:</strong> {edu.period}
                </p>
                <button
                  onClick={() => handleEditEducation(edu.id)}
                  style={styles.smallButton}
                >
                  Edit
                </button>
              </div>
            ))}
            <button onClick={handleAddEducation} style={styles.addButton}>
              + Add Education
            </button>
          </div>

          <div style={styles.cvCard}>
            <h4>💼 Work Experience</h4>
            {experience.map((exp) => (
              <div key={exp.id} style={styles.infoRow}>
                <p>
                  <strong>Employer:</strong> {exp.employer}
                </p>
                <p>
                  <strong>Position:</strong> {exp.position}
                </p>
                <p>
                  <strong>Responsibilities:</strong> {exp.responsibilities}
                </p>
                <p>
                  <strong>Period:</strong> {exp.period}
                </p>
                <button
                  onClick={() => handleEditExperience(exp.id)}
                  style={styles.smallButton}
                >
                  Edit
                </button>
              </div>
            ))}
            <button onClick={handleAddExperience} style={styles.addButton}>
              + Add Experience
            </button>
          </div>

          <div style={styles.keyNote}>
            <strong>🔑 Key Implementation Notes:</strong>
            <ul>
              <li>
                Each CV entry has a unique ID using{" "}
                <code>crypto.randomUUID()</code>
              </li>
              <li>
                IDs are generated ONCE when creating new entries (not during
                render)
              </li>
              <li>
                The <code>key={`edu.id`}</code> prop ensures React can track
                each education entry
              </li>
              <li>
                This prevents bugs when editing, reordering, or deleting items
              </li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
};

export default function KeysDemo() {
  const keyExamples = [
    { id: 1, name: "Good Keys (Unique IDs)", component: TodoListExample },
    { id: 2, name: "Bad: Index as Key", component: BadIndexExample },
    { id: 3, name: "Fixed: Using IDs", component: GoodKeyExample },
    { id: 4, name: "Bad: Generate Keys", component: BadKeyGenerationExample },
    { id: 5, name: "Reset State with Key", component: GamePageExample },
    { id: 6, name: "Static List", component: StaticListExample },
    { id: 7, name: "CV Application", component: CVApplication },
  ];

  const [activeKeyExample, setActiveKeyExample] = useState(1);

  const ActiveKeyComponent = keyExamples.find(
    (ex) => ex.id === activeKeyExample,
  ).component;
  return (
    <div>
      <h2 style={{ color: "#61dafb", marginBottom: "20px" }}>
        🔑 Keys in React - Complete Guide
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
        {keyExamples.map((example) => (
          <button
            key={example.id}
            onClick={() => {
              setActiveKeyExample(example.id);
            }}
            style={{
              padding: "10px 20px",
              backgroundColor:
                activeKeyExample === example.id ? "#61dafb" : "#444",
              color: activeKeyExample === example.id ? "#282c34" : "white",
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
        <ActiveKeyComponent />
      </div>

      <div style={styles.summary}>
        <h3>📚 Key Takeaways:</h3>
        <ul>
          <li>
            ✅ Always use stable, unique IDs from your data as keys when
            rendering dynamic lists
          </li>
          <li>
            ⚠️ Avoid using array indices as keys for lists that can change
            (add/remove/reorder)
          </li>
          <li>
            🚫 NEVER generate keys during render (no Math.random() or
            crypto.randomUUID() inside .map())
          </li>
          <li>
            💡 You can change a component's key to force it to reset its state
          </li>
          <li>
            ✅ Static lists that never change can safely use indices as keys
          </li>
        </ul>
      </div>
    </div>
  );
}

// ============================================
// STYLES
// ============================================

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "20px",
    marginBottom: "20px",
    backgroundColor: "white",
  },
  button: {
    padding: "8px 16px",
    margin: "5px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  resetButton: {
    padding: "8px 16px",
    margin: "5px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  note: {
    fontSize: "14px",
    color: "#28a745",
    marginTop: "15px",
    padding: "10px",
    backgroundColor: "#d4edda",
    borderRadius: "4px",
  },
  warning: {
    fontSize: "14px",
    color: "#dc3545",
    marginTop: "15px",
    padding: "10px",
    backgroundColor: "#f8d7da",
    borderRadius: "4px",
  },
  listItem: {
    padding: "8px",
    margin: "5px 0",
    borderBottom: "1px solid #eee",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  completed: {
    textDecoration: "line-through",
    color: "#888",
  },
  idLabel: {
    fontSize: "12px",
    color: "#999",
    marginLeft: "10px",
  },
  warningLabel: {
    fontSize: "12px",
    color: "#dc3545",
    marginLeft: "10px",
  },
  gridList: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "10px",
    padding: 0,
  },
  gridItem: {
    padding: "8px",
    backgroundColor: "#e0e0e0",
    borderRadius: "4px",
    listStyle: "none",
    textAlign: "center",
  },
  gameContainer: {
    padding: "15px",
    backgroundColor: "#e8f4f8",
    borderRadius: "8px",
    marginTop: "10px",
  },
  summary: {
    marginTop: "20px",
    padding: "20px",
    backgroundColor: "#e7f3ff",
    borderRadius: "8px",
    borderLeft: "4px solid #007bff",
  },
  cvContainer: {
    backgroundColor: "white",
    borderRadius: "8px",
    padding: "20px",
  },
  cvTitle: {
    color: "#2c3e50",
    marginTop: 0,
  },
  cvSubtitle: {
    color: "#7f8c8d",
    marginBottom: "20px",
  },
  cvCard: {
    backgroundColor: "#f8f9fa",
    borderRadius: "8px",
    padding: "15px",
    marginBottom: "20px",
    border: "1px solid #dee2e6",
  },
  infoRow: {
    padding: "10px",
    marginBottom: "10px",
    backgroundColor: "#fff",
    borderRadius: "4px",
    border: "1px solid #e9ecef",
  },
  editButton: {
    padding: "6px 12px",
    backgroundColor: "#ffc107",
    color: "#212529",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "14px",
  },
  addButton: {
    padding: "8px 16px",
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    marginTop: "10px",
  },
  smallButton: {
    padding: "4px 8px",
    backgroundColor: "#6c757d",
    color: "white",
    border: "none",
    borderRadius: "3px",
    cursor: "pointer",
    fontSize: "12px",
    marginTop: "5px",
  },
  formContainer: {
    backgroundColor: "#fff",
    borderRadius: "8px",
    padding: "20px",
    marginBottom: "20px",
    border: "1px solid #dee2e6",
  },
  formTitle: {
    marginTop: 0,
    marginBottom: "20px",
  },
  formGroup: {
    marginBottom: "15px",
  },
  label: {
    display: "block",
    marginBottom: "5px",
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    padding: "8px",
    border: "1px solid #ced4da",
    borderRadius: "4px",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    padding: "8px",
    border: "1px solid #ced4da",
    borderRadius: "4px",
    minHeight: "80px",
    boxSizing: "border-box",
  },
  formButtons: {
    display: "flex",
    gap: "10px",
    marginTop: "20px",
  },
  saveButton: {
    padding: "8px 16px",
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  cancelButton: {
    padding: "8px 16px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  keyNote: {
    backgroundColor: "#e8f4fd",
    padding: "15px",
    borderRadius: "8px",
    marginTop: "20px",
    fontSize: "14px",
  },
};
