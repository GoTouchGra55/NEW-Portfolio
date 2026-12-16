import { useState } from "react";
import Satellite from "../assets/Satellite.png";

const interests = [
  "Embedded Systems",
  "Robotics",
  "Aerospace",
  "Hardware Engineering",
];

export default function Main() {
  const [fly, setFly] = useState(false);

  return (
    <main
      id="home"
      className="flex min-h-screen pt-20 bg-bg text-accent font-mono items-center"
    >
      <section className="grid grid-cols-[60%_40%] w-screen min-h-full px-10 py-20">
        <div className="text-sm">
          <p className="mb-8">// hi, i'm shaurya</p>
          <h1 className="text-5xl text-[#f1f1f1]">
            I build things that
            <br />
            <span className="text-accent cursor-pointer">move,</span>{" "}
            <span
              className="text-accent cursor-pointer"
              onMouseEnter={() => setFly(true)}
              onMouseLeave={() => setFly(false)}
            >
              fly,
              {fly && (
                <img
                  className="absolute w-50 top-50 left-55 pointer-events-none scale-50"
                  src="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExa3RodjRodmN3eGhjczlzaTY0ZjFpMzI1aXMxYWE0N2ExZDJpNnZuZiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/IqgySmxEgP0rs40ZMB/giphy.gif"
                />
              )}
            </span>{" "}
            and compute.
          </h1>
          <ul className="flex text-lg pt-5">
            {interests.map((interest, index) => {
              const isTerminal = index === 0;

              return (
                <li key={interest} className="text-white/50 mr-5">
                  {!isTerminal && <span className="text-accent mr-5">•</span>}
                  {interest}
                </li>
              );
            })}
          </ul>
          <div className="flex gap-5 mt-8">
            <a
              href="#projects"
              className="inline-flex items-center gap-3 px-5 py-3
                  border border-accent rounded-xl text-accent
                hover:bg-accent hover:text-bg transition-colors 
                  duration-200"
            >
              View Projects
              <span className="text-xl">►</span>
            </a>

            <a
              href="#about"
              className="flex px-5 py-3 text-text-secondary
                  hover:text-accent transition-colors 
                  items-center duration-200 text-xl underline
                  underline-offset-10"
            >
              About Me
            </a>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <img
            src={Satellite}
            alt="Satellite"
            className="w-full max-w-full scale-130 mt-8 object-contain satellite -rotate-20"
          />
        </div>
      </section>
    </main>
  );
}
