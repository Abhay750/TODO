import { LayersPlus, Trash2 } from "lucide-react";
import React, { useState, useEffect } from "react";

const Rightside = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // ✅ Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("tasks");
    if (stored) setTasks(JSON.parse(stored));
  }, []);

  // ✅ Save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask() {
    if (!input.trim()) return;

    const newTask = {
      id: Date.now(),
      text: input,
      complete: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setInput("");
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, complete: !task.complete } : task
      )
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-6 py-6 px-3">

      {/* Input Box */}
      <div className="flex items-center gap-3 w-full bg-black/50 backdrop-blur-lg border border-white/20 rounded-xl p-4">
        <LayersPlus />

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()} // ✅ Enter support
          placeholder="Add a task..."
          className="flex-1 bg-transparent outline-none text-white placeholder-gray-400"
        />

        <button
          onClick={addTask}
          className="px-4 py-2 bg-purple-600 rounded-lg hover:bg-purple-700 transition"
        >
          Add
        </button>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {tasks.length === 0 && (
          <p className="text-center text-gray-400">
            No tasks yet. Start adding 🚀
          </p>
        )}

        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center gap-3 p-3 bg-black/40 border border-white/10 rounded-lg relative hover:bg-black/60 transition"
          >
            <input
              type="checkbox"
              checked={task.complete}
              onChange={() => toggleTask(task.id)}
              className="w-5 h-5 accent-purple-500 cursor-pointer"
            />

            <span
              className={`flex-1 ${
                task.complete ? "line-through text-gray-500" : "text-white"
              }`}
            >
              {task.text}
            </span>

            <button
              onClick={() => deleteTask(task.id)}
              className="p-2 bg-red-600 rounded-lg hover:bg-red-700 transition"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Rightside;