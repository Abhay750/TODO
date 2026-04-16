import React from "react";
import { X } from "lucide-react";

const Notesdetail = ({ notescreated, handleDelete }) => {
  return (
    <div className="
      w-full sm:w-[220px] min-h-[200px]
      bg-zinc-800 text-white rounded-2xl
      shadow-md hover:shadow-xl
      p-4 flex flex-col justify-between
      transition-all duration-300 hover:scale-[1.03]
      group relative
    ">

      {/* Delete Button */}
      <button
        onClick={() => handleDelete(notescreated.id)}
        className="
          absolute top-2 right-2
          p-1 rounded-full
          opacity-0 group-hover:opacity-100
          hover:bg-red-500/20 transition
        "
      >
        <X size={16} />
      </button>

      {/* Content */}
      <div className="flex flex-col gap-2">
        <h1 className="text-base font-semibold break-words">
          {notescreated.title}
        </h1>

        <p className="
          text-sm text-gray-300
          line-clamp-4
        ">
          {notescreated.description}
        </p>
      </div>

      {/* Footer (Optional future use) */}
      <div className="mt-3 text-xs text-gray-500">
        {/* You can add date / tag here later */}
      </div>

    </div>
  );
};

export default Notesdetail;