import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { update, ref } from "firebase/database";
import Swal from "sweetalert2";
import db from "../../firebase.config";

const UpdateTask = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [updateTask, setUpdateTask] = useState(state?.task || "");

  const handleUpdate = () => {
    if (!updateTask.trim()) {
      Swal.fire("Oops!", "Update field cannot be empty!", "warning");
      return;
    }

    Swal.fire({
      title: "Are you sure?",
      text: "Do you want to update this task?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#22c55e",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Yes, Update it!",
    }).then((result) => {
      if (result.isConfirmed) {
        update(ref(db, "todolist/" + state.id), {
          task: updateTask,
        })
          .then(() => {
            Swal.fire({
              icon: "success",
              title: "Task Updated Successfully!",
              timer: 1500,
              showConfirmButton: false,
            });
            navigate("/");
          })
          .catch((error) => {
            Swal.fire("Error!", error.message, "error");
          });
      }
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4 relative">
      {/* 🔙 Back Button */}
      <button
        onClick={() => navigate("/")}
        className="absolute top-6 left-6 bg-white text-indigo-600 font-medium px-4 py-2 rounded-lg shadow hover:bg-indigo-50 transition"
      >
        ← Back to Home
      </button>

      {/* Update Card */}
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8">
        <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
          Update Task
        </h2>

        <input
          value={updateTask}
          onChange={(e) => setUpdateTask(e.target.value)}
          type="text"
          placeholder="Update your task..."
          className="w-full border border-indigo-300 rounded-lg px-4 py-3 mb-5 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <button
          onClick={handleUpdate}
          className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition duration-300"
        >
          Update Task
        </button>
      </div>
    </div>
  );
};

export default UpdateTask;
