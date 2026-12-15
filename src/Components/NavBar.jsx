import { NavLink } from "react-router-dom";
import PFP from "../assets/PFP.jpeg";

const items = [
  { name: "~/", path: "/" },
  { name: "projects", path: "/projects" },
  { name: "logs", path: "/logs" },
  { name: "research", path: "/research" },
  { name: "about", path: "/about" },
  { name: "contact", path: "/contact" },
];

export default function NavBar() {
  return (
    <nav
      className="grid grid-cols-2 w-screen p-5 bg-bg/80 
      text-text-primary backdrop-blur-3xl font-mono 
      items-center fixed top-0 left-0 z-50 text-xl"
    >
      <div className="flex items-center gap-4 ml-5">
        <img
          src={PFP}
          alt="Profile Picture"
          className="rounded-full w-10 h-10 object-cover"
        />
        <a href="/">@GoTouchGra55</a>
      </div>
      <div className="flex gap-5 text-text-secondary justify-end pr-3">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `relative pb-1 cursor-pointer transition-colors duration-200
              after:absolute after:bottom-0 after:left-0 after:h-0.5
              after:w-0 after:bg-[#182F29]/70
              after:transition-all after:duration-300
              ${
                isActive
                  ? "text-accent after:w-full"
                  : "text-text-secondary hover:text-accent hover:after:w-full"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
