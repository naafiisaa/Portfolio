import { useParams, Link } from "react-router-dom";
import projectList from "../data/projectList";

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projectList.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="text-center text-white mt-20">
        <h2 className="text-3xl text-orange-500">Project Not Found</h2>
        <Link to="/" className="text-orange-400 underline mt-4 inline-block">Go Back</Link>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen text-white py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-orange-400 mb-6">{project.name}</h2>
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <img src={project.img} alt="screenshot 1" className="rounded-lg" />
          <img src={project.img2} alt="screenshot 2" className="rounded-lg" />
          <img src={project.img3} alt="screenshot 3" className="rounded-lg" />
        </div>
        <p className="mb-4">{project.description}</p>
        <p className="mb-2"><strong className="text-orange-400">Tech Stack:</strong> {project.techStack.join(", ")}</p>
        <p className="mb-2"><strong className="text-orange-400">Challenges:</strong> {project.challenges}</p>
        <p className="mb-6"><strong className="text-orange-400">Improvements:</strong> {project.improvements}</p>
        
        <div className="flex gap-4">
          <a href={project.liveLink} target="_blank" className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md">Live Site</a>
          <a href={project.githubLink} target="_blank" className="bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-md">GitHub</a>
        </div>

        <Link to="/" className="mt-8 inline-block text-orange-300 hover:underline">← Back to Home</Link>
      </div>
    </div>
  );
};

export default ProjectDetails;
