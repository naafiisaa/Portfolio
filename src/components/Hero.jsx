// import { FaGithub, FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";

// const Hero = () => {
//   return (
//     <section
//       id="home"
//       className="bg-[#0f172a] text-white pt-32 pb-16 md:pb-24 min-h-screen flex flex-col md:flex-row items-center justify-center px-6"
//     >
//       {/* Left Text Content */}
//       <div className="md:w-1/2 text-center md:text-left space-y-6">
//         <h2 className="text-4xl md:text-5xl font-semibold">
//           Hello<span className="text-orange-500">,</span>
//         </h2>
//         <p className="text-3xl md:text-5xl">
//           I’m <span className="font-medium">Nafisa Chowdhury</span>
//         </p>
//         <h1 className="md:text-2xl text-base font-bold text-gray-400">
//           Mern Stack Developer
//         </h1>

//         {/* ✅ Social Media Icons */}
//         <div className="flex justify-center md:justify-start gap-4 pt-2 text-orange-500 text-2xl">
//           <a href="https://github.com/naafiisaa" target="_blank" rel="noopener noreferrer">
//             <FaGithub className="hover:text-orange-400 transition" />
//           </a>
//           <a href="https://linkedin.com/in/nafisa7" target="_blank" rel="noopener noreferrer">
//             <FaLinkedin className="hover:text-orange-400 transition" />
//           </a>
         
//         </div>

//         {/* Buttons */}
//         <div className="flex justify-center md:justify-start gap-4 pt-6">
//           <a
//             href="#contact"
//             className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md shadow-md transition"
//           >
//             Got a project?
//           </a>
//           <a
//             href="/"
           
//             rel="noopener noreferrer"
//             className="border border-orange-500 text-white px-6 py-3 rounded-md hover:bg-orange-500 transition"
//           >
//             My resume
//           </a>
//         </div>
//       </div>

//       {/* Right Image Content */}
//       <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
//         <div className="relative w-60 h-60 md:w-72 md:h-72 rounded-full overflow-hidden border-8 border-orange-500 bg-orange-900/20 shadow-lg">
//           <img
//             src="/1000075245.png"
//             alt="Your Portrait"
//             className="object-cover w-full h-full"
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";

const Hero = () => {
  return (
    <section
      id="home"
      className="bg-black text-white pt-32 pb-20 min-h-screen flex items-center"
    >
      <div className="lg:w-11/12 mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-12">

          {/* Left: Text Content */}
          <div className="w-full md:w-[60%] text-center md:text-left space-y-5">
          

            {/* Animated Name */}
            <div className="text-3xl md:text-5xl font-bold text-orange-500 leading-tight">
              <span className="mr-2">I'm</span>
              <TypeAnimation
                sequence={["Nafisa Chowdhury", 3000, "", 500]}
                speed={80}
                repeat={Infinity}
                wrapper="span"
                cursor={true}
              />
            </div>

            {/* Job Title */}
            <p className="text-orange-400 font-medium text-lg md:text-xl tracking-wide">
              MERN Stack Developer
            </p>

            {/* Mini Intro */}
            <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-md md:max-w-full mx-auto md:mx-0">
              I build dynamic, responsive web applications using the MERN stack.
              With a passion for clean code and user-centered design, I aim to deliver seamless digital experiences.
            </p>

            {/* Social Media */}
            <div className="flex justify-center md:justify-start gap-5 pt-4 text-orange-500 text-2xl">
              <a
                href="https://github.com/naafiisaa"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-400 transition duration-300"
              >
                <FaGithub />
              </a>
              <a
                href="https://linkedin.com/in/nafisa7"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-400 transition duration-300"
              >
                <FaLinkedin />
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex justify-center md:justify-start gap-4 pt-6 flex-wrap">
              <a
                href="#contact"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md shadow-[0_0_20px_#f97316] transition duration-300"
              >
                Got a project?
              </a>
              <a
                href="/"
                
                className="border border-orange-500 text-white px-6 py-3 rounded-md hover:bg-orange-500 hover:text-white transition duration-300"
              >
                My Resume
              </a>
            </div>
          </div>

          {/* Right: Image */}
          <div className="w-full md:w-[40%] flex justify-center md:justify-end my-auto ">
            <div className="relative w-52 h-52 md:w-64 md:h-64 rounded-full overflow-hidden border-6 border-orange-500 bg-orange-900/20 shadow-lg animate-fade-in">
              <img
                src="/1000075245.png"
                alt="Nafisa Chowdhury"
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


