import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import BudgetBar from "../components/BudgetBar";

function ProjectList() {
  const projects = useSelector((state) => state.company.company.projects);

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
        Project List
      </h1>

      <div className="grid gap-4 sm:gap-6">
        {projects.map((project) => (
          <div
            key={project.projectId}
            className="bg-white p-4 sm:p-6 rounded shadow"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
              <h2 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-0">
                {project.name}
              </h2>
              <StatusBadge status={project.status} />
            </div>

            <p className="text-gray-600 mb-2">
              Project Manager: {project.manager.name}
            </p>

            <div className="mb-4">
              <BudgetBar
                total={project.budget.total}
                spent={project.budget.spent}
              />
            </div>

            <Link
              to={`/projects/${project.projectId}`}
              className="text-blue-600 font-medium hover:underline"
            >
              View Details →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProjectList;
