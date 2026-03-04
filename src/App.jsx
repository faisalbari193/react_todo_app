import { useEffect, useState } from "react";
import { push, ref, set, onValue, remove } from "firebase/database";
import { Trash2, Pencil } from "lucide-react";
import Swal from "sweetalert2";
import db from "../firebase.config";
import { Link } from "react-router";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // ✅ Add Todo
  const addTodo = () => {
    if (!task.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Oops...",
        text: "Please enter a task!",
      });
      return;
    }

    set(push(ref(db, "todolist/")), {
      task: task,
    })
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Task added successfully 🎉",
          timer: 1500,
          showConfirmButton: false,
        });
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: error.message,
        });
      });

    setTask("");
  };

  // ✅ Fetch Todos
  useEffect(() => {
    const todoList = ref(db, "todolist");

    const unsubscribe = onValue(todoList, (snapshot) => {
      let array = [];

      snapshot.forEach((item) => {
        array.push({
          id: item.key,
          ...item.val(),
        });
      });

      setTodos(array);
    });

    return () => unsubscribe();
  }, []);

  // ✅ Delete with Confirmation
  const deleteTask = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This task will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#6366f1",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        remove(ref(db, "todolist/" + id))
          .then(() => {
            Swal.fire({
              icon: "success",
              title: "Deleted!",
              text: "Your task has been deleted.",
              timer: 1500,
              showConfirmButton: false,
            });
          })
          .catch((error) => {
            Swal.fire({
              icon: "error",
              title: "Error!",
              text: error.message,
            });
          });
      }
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 to-indigo-500 p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6">
        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">
          My Todo App
        </h1>

        {/* Input */}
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

          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between bg-gray-100 px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-gray-700">{todo.task}</h3>

              <div className="flex gap-3">
                <button className="text-blue-500 hover:text-blue-700 transition">
                  <Link to="/update" state={{ id: todo.id, task: todo.task }}>
                    <Pencil size={18} />
                  </Link>
                </button>

                <button
                  onClick={() => deleteTask(todo.id)}
                  className="text-red-500 hover:text-red-700 transition"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
