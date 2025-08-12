import projectList from "../data/projectList";
import { Link } from "react-router-dom";

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-[#0d0d0d] text-white">
      <div className="lg:w-11/12 mx-auto px-4">
        <h3 className="text-4xl font-bold text-center text-orange-500 mb-12">
          Projects
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          {projectList.map((p, i) => (
            <div
              key={i}
              className="bg-black rounded-xl overflow-hidden shadow-[0_0_20px_#f97316] hover:scale-105 transition-transform duration-300"
            >
              <img src={p.img} alt={p.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h4 className="text-2xl font-semibold text-orange-400">{p.name}</h4>
                <Link to={`/project/${p.id}`}>
                  <button className="mt-4 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md transition">
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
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
//         <h3 className="text-4xl font-bold text-center text-orange-500 mb-12">
//           Projects
//         </h3>

//         <div className="grid md:grid-cols-3 gap-8">
//           {projectList.map((p, i) => (
//             <div
//               key={i}
//               className="bg-[#1a1a1a] rounded-xl overflow-hidden shadow-[0_0_20px_#f97316] hover:scale-105 transition-transform duration-300"
//             >
//               <img src={p.image} alt={p.name} className="w-full h-48 object-cover" />
//               <div className="p-6">
//                 <h4 className="text-2xl font-semibold text-orange-400">{p.name}</h4>
//                 <button
//                   onClick={() => setSelected(p)}
//                   className="mt-4 inline-block bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md transition"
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
//               className="absolute top-4 right-4 text-gray-400 hover:text-orange-400 text-2xl"
//             >
//               ×
//             </button>
//             <h2 className="text-3xl font-bold text-orange-400 mb-4">{selected.name}</h2>
//             <p className="mb-2"><strong>Tech Stack:</strong> {selected.techStack.join(", ")}</p>
//             <p className="mb-4">{selected.description}</p>
//             <p><a href={selected.liveLink} target="_blank" className="text-orange-300 hover:underline">Live Demo</a></p>
//             <p><a href={selected.githubLink} target="_blank" className="text-orange-300 hover:underline">GitHub (Client)</a></p>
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
