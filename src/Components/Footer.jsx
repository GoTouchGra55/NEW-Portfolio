import { CgMail } from "react-icons/cg";
import { FaGithub, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <div className="bg-bg text-white/40 font-mono w-screen">
      {/* Small border */}
      <div className="h-px w-full bg-border mb-px" />
      <div className="grid grid-cols-2 px-5 py-3 items-center">
        <p>© 2026 Shaurya Tamang</p>
        <div className="flex gap-5 items-center justify-end mr-5">
          <a href="https://github.com/GoTouchGra55" target="_blank">
            <FaGithub size={23} />
          </a>
          <a href="https://www.instagram.com/gotouchgra55" target="_blank">
            <FaInstagram size={25} />
          </a>
          <a href="mailto:shauryatamang.dev@gmail.com" target="_blank">
            <CgMail size={30} />
          </a>
        </div>
      </div>
    </div>
  );
}
