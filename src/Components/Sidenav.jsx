import React from "react";
import { BookMarked, Calendar, CalendarDays } from "lucide-react";
import { NavLink } from "react-router-dom";

const menu = [
  {
    name: "Today",
    path: "/today",
    icon: <Calendar size={18} />,
  },
  {
    name: "Upcoming",
    path: "/upcoming",
    icon: <CalendarDays size={18} />,
  },
  {
    name: "Note",
    path: "/note",
    icon: <BookMarked size={18} />,
  },
];

const Sidenav = ({ open }) => {
  return (
    <div
      className={`
        fixed md:static top-0 left-0 z-50
        h-screen md:h-[85vh]
        w-[220px] sm:w-[250px]
        bg-black/60 backdrop-blur-lg
        border-r border-white/20
        rounded-none md:rounded-br-lg
        flex flex-col gap-4 py-6 px-4
        transition-transform duration-300

        ${open ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0
      `}
    >
      {/* Title */}
      <h2 className="text-xl font-semibold text-white px-2 mb-2">
        Menu
      </h2>

      {/* Menu Items */}
      {menu.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
            ${
              isActive
                ? "bg-purple-500/20 text-purple-400"
                : "text-gray-300 hover:bg-white/10 hover:text-white"
            }`
          }
        >
          {item.icon}
          {item.name}
        </NavLink>
      ))}
    </div>
  );
};

export default Sidenav;