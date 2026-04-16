import React from "react";
import { CirclePlus } from "lucide-react";

const Notebox = ({ setModel }) => {
  return (
    <button
      onClick={() => setModel(true)}
      className="
        w-full sm:w-[220px] min-h-[200px]
        border-2 border-dashed border-white/20
        rounded-2xl
        flex flex-col items-center justify-center gap-2
        text-gray-300
        hover:bg-white/5 hover:border-purple-400 hover:text-purple-400
        transition-all duration-300
      "
    >
      <CirclePlus size={28} />
      <span className="text-sm font-medium">Add Note</span>
    </button>
  );
};

export default Notebox;