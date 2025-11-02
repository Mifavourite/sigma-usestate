import { useState } from "react";
import "./App.css";

/* ========== 1. LIKE COUNTER ========== */
function LikeCounter() {
  const [likeCount, setLikeCount] = useState(0);
  return (
    <div>
      <h2>❤️ Like Counter</h2>
      <button onClick={() => setLikeCount(likeCount + 1)}>
        ❤️ {likeCount}
      </button>
    </div>
  );
}

/* ========== 2. TODO LIST ========== */
function TodoList() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  const addTodo = () => {
    if (newTodo.trim() === "") return;
    setTodos([...todos, newTodo]);
    setNewTodo("");
  };

  const deleteTodo = (index) =>
    setTodos(todos.filter((_, i) => i !== index));

  return (
    <div>
      <h2>📝 Todo List</h2>
      <input
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        placeholder="Add a task..."
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}{" "}
            <button onClick={() => deleteTodo(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ========== 3. SHOPPING LIST ========== */
function ShoppingList() {
  const [items, setItems] = useState(["Milk", "Bread", "Eggs"]);

  const markBought = (index) => {
    const updated = [...items];
    updated[index] = "✅ " + updated[index];
    setItems(updated);
  };

  const resetList = () => setItems(["Milk", "Bread", "Eggs"]);

  return (
    <div>
      <h2>🛒 Shopping List</h2>
      <ul>
        {items.map((item, i) => (
          <li key={i}>
            {item}{" "}
            {!item.startsWith("✅") && (
              <button onClick={() => markBought(i)}>Bought</button>
            )}
          </li>
        ))}
      </ul>
      <button onClick={resetList}>Reset</button>
    </div>
  );
}

/* ========== MAIN APP ========== */
export default function App() {
  return (
    <div className="App">
      <h1>Sigma useState Assignments</h1>
      <LikeCounter />
      <TodoList />
      <ShoppingList />
    </div>
  );
}
