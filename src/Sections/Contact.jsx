import { CgMail } from "react-icons/cg";
import { FaGithub, FaInstagram } from "react-icons/fa";
import Work from "../assets/Work.gif";

export default function Contact() {
  return (
    <div
      id="contact"
      className="flex justify-center items-center bg-bg text-white/90 pt-20 pb-25"
    >
      <div className="font-mono text-lg w-[40vw] px-5">
        <h1 className="text-2xl pb-5">Contact Me!</h1>
        <p className="pb-3">
          I’m open to collaborations, research discussions, and meaningful
          projects.
        </p>
        <div className="flex gap-5 items-center">
          <a
            href="https://github.com/GoTouchGra55"
            target="_blank"
            className="hover:scale-120 hover:text-white/70 transition-all duration-300 ease-in-out"
          >
            <FaGithub size={37} />
          </a>
          <a
            href="https://www.instagram.com/gotouchgra55"
            target="_blank"
            className="hover:scale-120 hover:text-white/70 transition-all duration-300 ease-in-out"
          >
            <FaInstagram size={40} />
          </a>
          <a
            href="mailto:shauryatamang.dev@gmail.com"
            target="_blank"
            className="hover:scale-120 hover:text-white/70 transition-all duration-300 ease-in-out"
          >
            <CgMail size={48} />
          </a>
        </div>
      </div>
      <img src={Work} alt="Work GIF" />
    </div>
  );
}
