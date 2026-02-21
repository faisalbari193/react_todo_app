import { useState } from "react";
import { Trash2 } from "lucide-react";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (!task.trim()) return;
    setTodos([...todos, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 to-indigo-500 p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">
          My Todo App
        </h1>

        {/* Input Section */}
        <div className="flex gap-2 mb-6">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            type="text"
            placeholder="Enter your task..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <button
            onClick={addTodo}
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg transition duration-300"
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-3">
          {todos.length === 0 && (
            <p className="text-center text-gray-400">No tasks added yet</p>
          )}

          {todos.map((todo, index) => (
            <li
              key={index}
              className="flex items-center justify-between bg-gray-100 px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <span className="text-gray-700">{todo}</span>

              <button
                onClick={() => deleteTask(index)}
                className="text-red-500 hover:text-red-700 transition"
              >
                <Trash2 size={18} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
