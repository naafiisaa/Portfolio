// import {
//   FaCode,
//   FaBookOpen,
//   FaPalette,
//   FaUserAstronaut,
// } from "react-icons/fa";

// const About = () => {
//   return (
//     <section
//       id="about"
//       className="bg-[#0f172a] text-white px-6 py-20 md:px-20"
//     >
//       <div className="max-w-6xl mx-auto">
//         <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
//           <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-400">
//             About Me
//           </span>
//         </h2>

//         {/* Flex container with items stretched */}
//         <div className="flex flex-col md:flex-row gap-10 items-stretch">
//           {/* Left: Icons (1/3 width) */}
//           <div className="md:w-1/3 h-full">
//             <div className="grid grid-cols-1 gap-6 h-full">
//               {[
//                 {
//                   icon: (
//                     <FaCode className="text-4xl text-orange-500 animate-bounce mb-2" />
//                   ),
//                   label: "Problem Solver",
//                 },
//                 {
//                   icon: (
//                     <FaBookOpen className="text-4xl text-orange-400 animate-pulse mb-2" />
//                   ),
//                   label: "Lifelong Learner",
//                 },
//                 {
//                   icon: (
//                     <FaPalette className="text-4xl text-orange-300 animate-spin-slow mb-2" />
//                   ),
//                   label: "Creative Mind",
//                 },
//                 {
//                   icon: (
//                     <FaUserAstronaut className="text-4xl text-orange-200 animate-bounce mb-2" />
//                   ),
//                   label: "Adaptable Explorer",
//                 },
//               ].map((item, index) => (
//                 <div
//                   key={index}
//                   className="flex flex-col items-center justify-center bg-[#1e293b] p-6 rounded-lg shadow-md hover:scale-105 transition h-full"
//                 >
//                   {item.icon}
//                   <p className="text-center font-semibold">{item.label}</p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Right: Text (2/3 width) */}
//           <div className="md:w-2/3 h-full flex">
//             <div className="space-y-6 text-lg leading-relaxed text-gray-300">
//               <p>
//                 Hi, I'm{" "}
//                 <span className="text-orange-400 font-semibold">
//                   Nafisa Chowdhury
//                 </span>
//                 , a passionate and adaptable web developer dedicated to
//                 creating meaningful digital experiences. I work across both
//                 frontend and backend technologies to build responsive,
//                 user-friendly web applications.
//               </p>
//               <p>
//                 I began my programming journey in{" "}
//                 <span className="text-orange-400 font-semibold">2024</span>,
//                 and since then, coding has become more than just a skill —
//                 it’s my creative outlet. I thrive in solving real-world
//                 problems through thoughtful design and clean code.
//               </p>
//               <p>
//                 I embrace challenges as opportunities to grow and expand my
//                 skill set, and I stay persistent — even when debugging gets
//                 tough. My goal is to evolve into a well-rounded full-stack
//                 developer capable of delivering impactful, scalable solutions.
//               </p>
//               <p>
//                 Outside of tech, I'm an avid reader who’s been in love with
//                 books since the age of 6. Whether it’s novels, comics, or
//                 science-based thrillers, I find inspiration in stories. I also
//                 enjoy painting and dress design — creative hobbies that fuel my
//                 vision for user-centered design and aesthetic functionality.
//               </p>
//               <p>
//                 Above all, I’m driven by curiosity, passion, and a deep
//                 commitment to crafting accessible, high-quality digital
//                 experiences.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;



import {
  FaCode,
  FaBookOpen,
  FaPalette,
  FaUserAstronaut,
} from "react-icons/fa";

const About = () => {
  const traits = [
    {
      icon: <FaCode className="text-3xl text-orange-400 animate-bounce" />,
      label: "Problem Solver",
    },
    {
      icon: <FaBookOpen className="text-3xl text-orange-300 animate-pulse" />,
      label: "Lifelong Learner",
    },
    {
      icon: (
        <FaPalette className="text-3xl text-orange-200 animate-spin-slow" />
      ),
      label: "Creative Mind",
    },
    {
      icon: (
        <FaUserAstronaut className="text-3xl text-orange-100 animate-bounce" />
      ),
      label: "Adaptable Explorer",
    },
  ];

  return (
    <section id="about" className="py-20 bg-black text-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-12">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-400">
            About Me
          </span>
        </h2>

        <div className="flex flex-col md:flex-row gap-10">
          {/* Left: Traits */}
          <div className="md:w-1/3 grid grid-cols-1 gap-6">
            {traits.map((trait, index) => (
              <div
                key={index}
                className="bg-[#0d0d0d] p-6 rounded-xl shadow-[0_0_25px_#f97316] hover:scale-[1.03] transition-transform flex flex-col items-center text-center"
              >
                {trait.icon}
                <p className="mt-3 text-lg font-semibold text-orange-300">
                  {trait.label}
                </p>
              </div>
            ))}
          </div>

          {/* Right: Text */}
          <div className="md:w-2/3 text-gray-300 space-y-6 text-lg leading-relaxed">
            <p>
              Hi, I'm{" "}
              <span className="text-orange-400 font-semibold">
                Nafisa Chowdhury
              </span>
              , a passionate and adaptable web developer dedicated to creating
              meaningful digital experiences. I work across both frontend and
              backend technologies to build responsive, user-friendly web
              applications.
            </p>
            <p>
              I began my programming journey in{" "}
              <span className="text-orange-400 font-semibold">2024</span>, and
              since then, coding has become more than just a skill — it’s my
              creative outlet. I thrive in solving real-world problems through
              thoughtful design and clean code.
            </p>
            <p>
              I embrace challenges as opportunities to grow and expand my skill
              set, and I stay persistent — even when debugging gets tough. My
              goal is to evolve into a well-rounded full-stack developer
              capable of delivering impactful, scalable solutions.
            </p>
            <p>
              Outside of tech, I'm an avid reader who’s been in love with books
              since the age of 6. Whether it’s novels, comics, or science-based
              thrillers, I find inspiration in stories. I also enjoy painting
              and dress design — creative hobbies that fuel my vision for
              user-centered design and aesthetic functionality.
            </p>
            <p>
              Above all, I’m driven by curiosity, passion, and a deep commitment
              to crafting accessible, high-quality digital experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

