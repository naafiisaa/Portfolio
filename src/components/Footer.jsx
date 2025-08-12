import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white text-center py-10 border-t border-[#1a1a1a]">
      <div className="flex justify-center gap-5 text-xl text-orange-500 mb-4">
        <a
          href="mailto:nafisac45@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-orange-400 transition"
        >
          <FaEnvelope />
        </a>
        <a
          href="https://github.com/naafiisaa"
          target="_blank"
          rel="noreferrer"
          className="hover:text-orange-400 transition"
        >
          <FaGithub />
        </a>
        <a
          href="https://linkedin.com/in/nafisa7"
          target="_blank"
          rel="noreferrer"
          className="hover:text-orange-400 transition"
        >
          <FaLinkedin />
        </a>
      </div>
      <p className="text-sm text-gray-400">
        © {new Date().getFullYear()} Nafisa Chowdhury. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;


