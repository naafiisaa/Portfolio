import { useParams, Link } from "react-router-dom";
import projectList from "../data/projectList";

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projectList.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="text-center text-white mt-20">
        <h2 className="text-3xl text-blue-500">Project Not Found</h2>
        <Link to="/" className="text-blue-400 underline mt-4 inline-block">
          Go Back
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen text-white py-20 px-6 overflow-x-hidden">
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <h2 className="text-4xl font-bold text-blue-400 mb-6">{project.name}</h2>
        <hr className="border-blue-500 mb-8 opacity-50" />

        {/* Images */}
        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {project.img && <img src={project.img} alt="screenshot 1" className="rounded-lg shadow-lg" />}
          {project.img2 && <img src={project.img2} alt="screenshot 2" className="rounded-lg shadow-lg" />}
          {project.img3 && <img src={project.img3} alt="screenshot 3" className="rounded-lg shadow-lg" />}
        </div>

        {/* Overview */}
        <section className="space-y-4 mb-8">
          <h3 className="text-2xl font-semibold text-blue-300">Overview</h3>
          <p className="text-gray-300 leading-relaxed">{project.description}</p>
        </section>

        {/* Details */}
        <section className="space-y-2 mb-10">
          <p><strong className="text-blue-400">Tech Stack:</strong> {project.techStack.join(", ")}</p>
          {project.challenges && (
            <p><strong className="text-blue-400">Challenges:</strong> {project.challenges}</p>
          )}
          {project.improvements && (
            <p><strong className="text-blue-400">Improvements:</strong> {project.improvements}</p>
          )}
        </section>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md"
            >
              Live Site
            </a>
          )}
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-md"
            >
              GitHub
            </a>
          )}
        </div>

        <Link to="/" className="mt-10 inline-block text-blue-300 hover:underline">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

export default ProjectDetails;

