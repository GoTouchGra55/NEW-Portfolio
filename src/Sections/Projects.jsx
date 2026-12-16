import ProjectCard from "../Components/ProjectCard";
import CASSINI from "../assets/CASSINI-v2.png";
import FOC from "../assets/FOC.png";
import NOT618 from "../assets/NOT-618.png";

const feats = [
  {
    image: CASSINI,
    title: "CASSINI-v2",
    desc: "A high performance rocket FC.",
    tags: ["STM32", "Aerospace", "Electronics"],
    link: "https://github.com/GoTouchGra55/CASSINI-v2",
  },
  {
    image: NOT618,
    title: "NOT-618",
    desc: "Custom CoreXY 3D printer",
    tags: ["3DP", "STM32", "Electronics"],
    link: "https://github.com/GoTouchGra55/NOT-618",
  },
  {
    image: FOC,
    title: "FOC",
    desc: "Field oriented controller board.",
    tags: ["STM32", "Robotics", "Electronics"],
    link: "https://github.com/GoTouchGra55/FOC",
  },
];

export default function Projects() {
  return (
    <div
      id="projects"
      className="bg-bg px-10 pb-30 text-white/90 font-mono text-2xl"
    >
      <div className="flex justify-between items-center pb-5">
        <div>Featured Projects</div>
        <div className="text-sm text-accent hover:text-accent-hover transition-colors delay-100">
          <a href="https://github.com/GoTouchGra55" target="_blank">
            View all projects ►
          </a>
        </div>
      </div>

      <div className="flex gap-5">
        {feats.map((feat) => (
          <ProjectCard
            key={feat.title}
            img={feat.image}
            title={feat.title}
            desc={feat.desc}
            tags={feat.tags}
            link={feat.link}
          />
        ))}
      </div>
    </div>
  );
}
