import React, { useState } from "react";
import { X } from "lucide-react";

const Model = ({ setModel, setNotesCreated }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function handleSave() {
    if (!title.trim() || !description.trim()) return;

    const newNote = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
    };

    setNotesCreated((prev) => [...prev, newNote]);
    setModel(false);
    setTitle("");
    setDescription("");
  }

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50"
      onClick={() => setModel(false)} // ✅ click outside
    >
      {/* Modal Box */}
      <div
        className="w-[90%] sm:w-[400px] md:w-[500px] bg-[#111] text-white rounded-2xl p-6 flex flex-col gap-4 shadow-xl relative animate-fadeIn"
        onClick={(e) => e.stopPropagation()} // ✅ prevent closing when clicking inside
      >
        {/* Close Button */}
        <button
          onClick={() => setModel(false)}
          className="absolute top-3 right-3 p-1 rounded-full hover:bg-red-500/20 transition"
        >
          <X size={18} />
        </button>

        <h1 className="text-xl font-semibold">New Note</h1>

        {/* Title */}
        <input
          type="text"
          placeholder="Title"
          className="w-full p-2 rounded-lg bg-black/40 border border-white/20 outline-none"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Description */}
        <textarea
          placeholder="Description"
          className="w-full h-32 p-2 rounded-lg bg-black/40 border border-white/20 outline-none resize-none"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {/* Actions */}
        <div className="flex justify-end gap-3 mt-2">
          <button
            onClick={() => setModel(false)}
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 transition"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default Model;