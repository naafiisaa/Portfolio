import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaCode,
  FaUserFriends,
  FaFire,
  FaLaptopCode,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiFigma,
  SiVercel,
  SiFirebase,
 
  SiNetlify,
} from "react-icons/si";
import { BsDatabaseCheck } from "react-icons/bs";
import { PiKeyBold } from "react-icons/pi";
import {
  MdOutlineLightbulb,
  MdGroups,
  MdOutlineAccessTime,
  MdOutlineEmojiObjects,
} from "react-icons/md";
import { GiTeamIdea } from "react-icons/gi";
import { IoMdTime } from "react-icons/io";
import { FaHandshake } from "react-icons/fa6";

const Skills = () => {
  const categories = {
    Frontend: [
      { name: "HTML5", icon: <FaHtml5 /> },
      { name: "CSS3", icon: <FaCss3Alt /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "React.js", icon: <FaReact /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
    ],
    Backend: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express.js", icon: <SiExpress /> },
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "RESTful APIs", icon: <BsDatabaseCheck /> },
      { name: "Firebase Auth", icon: <FaFire /> },
      { name: "JWT Auth", icon: <PiKeyBold /> },
    ],
    Tools: [
      { name: "Git & GitHub", icon: <FaGithub /> },
      { name: "VS Code", icon:  <FaLaptopCode /> },
      { name: "Figma", icon: <SiFigma /> },
      { name: "Vercel", icon: <SiVercel /> },
      { name: "Firebase", icon: <SiFirebase /> },
      { name: "Netlify", icon: <SiNetlify /> },
    ],
    // "Soft Skills": [
    //   { name: "Problem Solving", icon: <MdOutlineLightbulb /> },
    //   { name: "Teamwork", icon: <MdGroups /> },
    //   { name: "", icon: <GiTeamIdea /> },
    //   { name: "Time Management", icon: <MdOutlineAccessTime /> },
    //   { name: "Adaptability", icon: <FaHandshake /> },
    //   { name: "Communication", icon: <FaUserFriends /> },
    // ],
  };

  // Custom card colors by category
  const cardColors = {
    Frontend: "shadow-[0_0_25px_#f97316]",
    Backend: "shadow-[0_0_25px_#f97316]",
    Tools: "shadow-[0_0_25px_#f97316]",
    // "Soft Skills": "shadow-[0_0_25px_#f97316]",
  };

  const categoryIcons = {
    Frontend: <FaReact className="text-blue-400" />,
    Backend: <FaNodeJs className="text-green-400" />,
    Tools: <FaCode className="text-yellow-400" />,
    // "Soft Skills": <FaUserFriends className="text-indigo-400" />,
  };

  return (
    <section id="skills" className="py-20 bg-black text-white">
      <div className="lg:w-11/12 mx-auto px-4">
        <h3 className="text-4xl font-bold text-center text-orange-500 mb-12">
          My Skills
        </h3>

        <div className="grid md:grid-cols-3 gap-10">
          {Object.entries(categories).map(([category, skills], idx) => (
            <div
              key={idx}
              className={`bg-[#0d0d0d] rounded-xl p-8 ${cardColors[category]} transition-transform hover:scale-[1.02]`}
            >
              <h4 className="text-2xl font-semibold mb-6 flex items-center gap-2 text-orange-400">
                {categoryIcons[category]}
                <span>{category}</span>
              </h4>

              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-[#1a1a1a] hover:bg-[#292929] p-3 rounded-md transition-colors"
                  >
                    <span className="text-orange-400 text-xl">
                      {skill.icon}
                    </span>
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;




