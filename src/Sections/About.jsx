const interests = [
  "Embedded Systems",
  "Aerospace",
  "Robotics",
  "Electronics",
  "Guitar",
  "Tutoring",
];

export default function About() {
  return (
    <div
      id="about"
      className="bg-bg w-full py-8 px-10 text-2xl font-mono text-text-primary grid grid-cols-[60%_40%]"
    >
      <div className="pr-18">
        <div className="pb-3 text-accent">About me</div>
        <p className="text-lg text-text-secondary">
          I'm a student and aspiring engineer interested in the intersection of
          electronics, computing, and physical systems.
          <br />
          <br />
          If I'm unresponsive online, I'm probably busy designing PCBs,
          experimenting with robotic systems, and working on cool stuff.
          <br />
          <br />
          I'm particularly interested in aerospace, robotics, and low-level
          systems engineering.
        </p>
      </div>
      <div className="text-center pb-5">
        <h1>Some stuff I like</h1>
        <ul className="text-left text-lg">
          {interests.map((interest, index) => (
            <li
              key={interest}
              className="py-5 border-y border-border flex gap-5
              items-center hover:text-accent transition-colors"
            >
              <span className="text-accent text-sm">0{index + 1}</span>
              {interest}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
