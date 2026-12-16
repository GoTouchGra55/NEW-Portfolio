import PFP from "../assets/PFP.jpeg";

const items = ["~/", "projects", "logs", "research", "about", "contact"];

export default function NavBar() {
  return (
    <nav
      className="grid grid-cols-2 w-full p-5 bg-bg/80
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
          <a
            key={item}
            href={item === "~/" ? "#home" : `#${item}`}
            className="relative pb-1 cursor-pointer transition-colors duration-200
            after:absolute after:bottom-0 after:left-0 after:h-0.5
            after:w-0 after:bg-accent
            after:transition-all after:duration-300
            text-text-secondary hover:text-accent hover:after:w-full"
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
}
