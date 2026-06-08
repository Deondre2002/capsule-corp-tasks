import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");

  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo(e) {
    e.preventDefault();

    if (!task.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function deleteAllTodos() {
    const confirmDelete = window.confirm("Delete all tasks? 👀");

    if (confirmDelete) {
      setTodos([]);
    }
  }

  function toggleComplete(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const completedCount = todos.filter((todo) => todo.completed).length;

  let rank = "base";

  if (completedCount >= 15) {
    rank = "Ultra Instinct";
  } else if (completedCount >= 10) {
    rank = "Super Saiyan Blue";
  } else if (completedCount >= 5) {
    rank = "Super Saiyan";
  }

  return (
    <div className="container">
      <h1>🐲 Dragon Ball 🟠 Task</h1>

      <form onSubmit={addTodo}>
        <input
          type="text"
          placeholder="Enter your next training mission..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      <div className="filters">
        <button onClick={() => setFilter("all")}>All😎</button>
        <button onClick={() => setFilter("active")}>Active🔥</button>
        <button onClick={() => setFilter("completed")}>Completed💯</button>

        <button onClick={deleteAllTodos} className="delete-all">
          Delete All😈
        </button>
      </div>

      <ul>
        {filteredTodos.map((todo) => (
          <li key={todo.id} className={todo.completed ? "completed" : ""}>
            <label>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(todo.id)}
              />
              <span>{todo.text}</span>
            </label>

            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <div className="power-level">
        <h2>Power Level: {completedCount * 1000}</h2>

        <p>
          Tasks Completed: {completedCount} / {todos.length}
        </p>

        <p>Rank: {rank}</p>
      </div>
    </div>
  );
}

export default App;
