import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import projectList from "../data/projectList";

const Projects = () => {
  useEffect(() => {
    AOS.init({ once: true, duration: 800 });
  }, []);

  return (
    <section id="projects" className="py-20 px-6 bg-black text-white overflow-x-hidden">
      <div className="lg:w-11/12 mx-auto">
        {/* Header */}
        <div className="text-left mb-16">
          <h3 className="text-4xl font-bold text-blue-500 mb-4">Projects</h3>
          <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
            Explore some of my favorite projects — complete with live previews,
            GitHub links, and the technologies used to bring them to life.
          </p>
        </div>

        {/* Project List */}
        <div className="space-y-12">
          {projectList.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ project, index }) => {
  const images = [project.img, project.img2, project.img3].filter(Boolean);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div
      className="bg-[#0f172a] p-6 md:p-10 rounded-2xl 
      shadow-[0_4px_15px_rgba(0,0,0,0.3),0_2px_4px_rgba(59,130,246,0.4)]
      hover:shadow-[0_8px_30px_rgba(0,0,0,0.4),0_4px_10px_rgba(59,130,246,0.6)]
      transition-all duration-300 hover:-translate-y-2
      flex flex-col md:flex-row items-center gap-8"
      data-aos="fade-up"
      data-aos-delay={index * 100}
    >
      {/* Image */}
      <div className="w-full md:w-1/2 rounded-xl overflow-hidden">
        <img
          src={images[currentImage]}
          alt={project.name}
          className="w-full h-64 object-cover rounded-xl transition-all duration-500"
        />
      </div>

      {/* Content */}
      <div className="w-full md:w-1/2 text-left space-y-4 max-w-xl">
        <h4 className="text-2xl md:text-3xl font-bold text-blue-500">
          {project.name}
        </h4>

        <p className="text-gray-300 leading-relaxed">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mt-3">
          {project.techStack.map((tech, index) => (
            <span
              key={index}
              className="bg-blue-500 text-black px-3 py-1 text-sm font-semibold rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Button */}
        <div className="mt-6">
          <Link to={`/project/${project.id}`}>
            <button className="bg-blue-500 hover:bg-blue-600 text-black px-6 py-2 rounded-md font-semibold transition-transform hover:scale-105">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Projects;






// import { useState } from "react";

// const projectList = [
//   {
//     name: "Carvia – Car Rental Web App",
//      img :"https://i.ibb.co.com/7dqgXkp3/Screenshot-2025-08-08-210401.png",
//   img2 :"https://i.ibb.co.com/M5RzfVbD/Screenshot-2025-08-08-210457.png" ,
//   img3:"https://i.ibb.co.com/Kc80F0Jg/Screenshot-2025-08-09-042003.png",
//     techStack: ["React", "Express", "MongoDB", /* ... */],
//     description: "Full-stack rental platform with auth, dynamic bookings, dashboards, etc.",
//     liveLink: "https://food-hub-e45cc.web.app",
//     githubLink: "https://github.com/naafiisaa/carvia-client",
//     challenges: "Managing real-time availability and role-based auth.",
//     improvements: "Implement payment gateway, optimize filtering, add owner analytics.",
//   },
//   // Add two more project objects similarly...
// ];

// const Projects = () => {
//   const [selected, setSelected] = useState(null);

//   return (
//     <section id="projects" className="py-20 bg-[#0d0d0d] text-white">
//       <div className="lg:w-11/12 mx-auto px-4">
//         <h3 className="text-4xl font-bold text-center text-blue-500 mb-12">
//           Projects
//         </h3>

//         <div className="grid md:grid-cols-3 gap-8">
//           {projectList.map((p, i) => (
//             <div
//               key={i}
//               className="bg-[#1a1a1a] rounded-xl overflow-hidden shadow-[0_0_20px_#3b82f6] hover:scale-105 transition-transform duration-300"
//             >
//               <img src={p.image} alt={p.name} className="w-full h-48 object-cover" />
//               <div className="p-6">
//                 <h4 className="text-2xl font-semibold text-blue-400">{p.name}</h4>
//                 <button
//                   onClick={() => setSelected(p)}
//                   className="mt-4 inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition"
//                 >
//                   View More
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Details Modal */}
//       {selected && (
//         <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//           <div className="bg-[#0d0d0d] rounded-xl p-8 w-full max-w-2xl relative">
//             <button
//               onClick={() => setSelected(null)}
//               className="absolute top-4 right-4 text-gray-400 hover:text-blue-400 text-2xl"
//             >
//               ×
//             </button>
//             <h2 className="text-3xl font-bold text-blue-400 mb-4">{selected.name}</h2>
//             <p className="mb-2"><strong>Tech Stack:</strong> {selected.techStack.join(", ")}</p>
//             <p className="mb-4">{selected.description}</p>
//             <p><a href={selected.liveLink} target="_blank" className="text-blue-300 hover:underline">Live Demo</a></p>
//             <p><a href={selected.githubLink} target="_blank" className="text-blue-300 hover:underline">GitHub (Client)</a></p>
//             <div className="mt-4">
//               <p><strong>Challenges Faced:</strong> {selected.challenges}</p>
//               <p className="mt-2"><strong>Improvements & Future Plans:</strong> {selected.improvements}</p>
//             </div>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// };

// export default Projects;
