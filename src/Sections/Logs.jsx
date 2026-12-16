import ComingSoon from "../Components/ComingSoon";

export default function Logs() {
  return (
    <div
      id="logs"
      className="text-center text-2xl text-text-primary pb-15 border-2 
                flex justify-center flex-col items-center border-border 
                rounded-xl hover:border-accent-hover transition-colors 
                duration-300"
    >
      <h1 className="pb-5 pt-15">Project Logs</h1>
      <ComingSoon />
    </div>
  );
}
