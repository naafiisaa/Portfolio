import { useEffect, useState } from "react";
import { FaEnvelope, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home", id: "home" },
    { label: "About", href: "#about", id: "about" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Projects", href: "#projects", id: "projects" },
  ];

  // Scroll-based active link
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 20); // Add blur effect after scrolling a bit

      const sections = navLinks.map((link) =>
        document.querySelector(link.href)
      );

      for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        if (section) {
          const top = section.offsetTop - 100;
          const bottom = top + section.offsetHeight;
          if (scrollY >= top && scrollY < bottom) {
            setActiveSection(navLinks[i].id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/50 backdrop-blur-md shadow-[0_0_25px_#3b82f6]"
          : "bg-black"
      } text-white`}
    >
      <div className="lg:w-11/12 mx-auto px-4 py-4 flex justify-between items-center">
{/* <img
  src="/Screenshot 2025-08-13 005928.png" // place your image in the public folder
  alt="Nafisa Chowdhury Logo"
  className="w-10 h-10 md:w-12 md:h-12 lg:h-16 lg:w-16 rounded-full object-cover border-2 border-blue-500"
/> */}
<div
  className="text-blue-300 font-extrabold text-2xl md:text-3xl lg:text-3xl tracking-wider cursor-default select-none
    text-shadow-lg transition-shadow duration-300 hover:text-shadow-xl"

>
  Naf<span   className="text-blue-50">isa</span>
</div>



        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-8 text-sm md:text-base font-medium">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`transition duration-300 ${
                  activeSection === link.id
                    ? "text-blue-400"
                    : "hover:text-blue-400"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Contact Button (Desktop) */}
        <div className="hidden md:flex ml-4">
          <a
            href="#contact"
            className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-xl flex items-center gap-2 text-sm md:text-base transition duration-300"
          >
            <FaEnvelope className="text-sm" />
            <span>Contact</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-blue-400 text-xl focus:outline-none"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0d0d0d] text-center text-sm text-white shadow-[0_0_20px_#3b82f6]">
          <ul className="space-y-4 py-6">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => {
                    setIsOpen(false);
                    setActiveSection(link.id);
                  }}
                  className={`block transition duration-300 ${
                    activeSection === link.id
                      ? "text-blue-400"
                      : "hover:text-blue-400"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="inline-block mt-4 bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-xl transition"
              >
                <FaEnvelope className="inline mr-2" />
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;




