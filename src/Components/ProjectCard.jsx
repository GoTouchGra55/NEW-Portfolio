export default function ProjectCard({ img, title, desc, tags, link }) {
  return (
    <a
      target="_blank"
      href={link}
      className="grid grid-cols-2 text-sm backdrop-blur-2xl bg-border/20 border-border border-2 overflow-hidden hover:border-accent/40 transition-colors duration-300 rounded-2xl"
    >
      <img
        src={img}
        alt="Image"
        className="w-full h-40 object-cover rounded-l-xl"
      />
      <div className="flex flex-col px-3 py-1.5 justify-center">
        <h1 className="text-xl text-text-primary">{title}</h1>
        <p className="text-text-secondary">{desc}</p>
        <ul className="flex gap-x-2 gap-y-2 flex-wrap pt-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="px-3 py-1 rounded-full bg-surface-hover text-accent text-xs"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </a>
  );
}
