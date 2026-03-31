import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import StatusBadge from "../components/StatusBadge";
import BudgetBar from "../components/BudgetBar";

function ProjectDetails() {
  const { id } = useParams();
  const projects = useSelector((state) => state.company.company.projects);

  const project = projects.find((p) => p.projectId === id);

  if (!project) {
    return <p className="text-red-500">Project not found</p>;
  }

  return (
    <div>
      {/* Project Header */}
      <div className="mb-4 sm:mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">{project.name}</h1>
        <StatusBadge status={project.status} />
      </div>

      {/* Project Info */}
      <div className="bg-white p-4 sm:p-6 rounded shadow mb-4 sm:mb-6">
        <h2 className="text-lg sm:text-xl font-semibold mb-4">
          Project Information
        </h2>
        <p>
          <strong>Start Date:</strong> {project.timeline.startDate}
        </p>
        <p>
          <strong>End Date:</strong> {project.timeline.endDate}
        </p>
        <p>
          <strong>Manager:</strong> {project.manager.name} (
          {project.manager.designation})
        </p>
        <p>
          <strong>Email:</strong> {project.manager.email}
        </p>
      </div>

      {/* Budget Breakdown */}
      <div className="bg-white p-4 sm:p-6 rounded shadow mb-4 sm:mb-6">
        <h2 className="text-lg sm:text-xl font-semibold mb-4">
          Budget Breakdown
        </h2>

        {project.budget.categories.map((category, index) => (
          <div key={index} className="mb-4">
            <h3 className="font-medium">{category.name}</h3>
            <BudgetBar total={category.allocated} spent={category.spent} />
            <p className="text-sm text-gray-600">
              ৳ {category.spent.toLocaleString()} / ৳{" "}
              {category.allocated.toLocaleString()}
            </p>

            {/* Sub Categories */}
            {category.subCategories && (
              <div className="ml-4 sm:ml-6 mt-2">
                {category.subCategories.map((sub, i) => (
                  <div key={i} className="mb-2">
                    <p className="text-sm font-medium">{sub.name}</p>
                    <BudgetBar total={sub.allocated} spent={sub.spent} />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Tasks */}
      <div className="bg-white p-4 sm:p-6 rounded shadow mb-4 sm:mb-6">
        <h2 className="text-lg sm:text-xl font-semibold mb-4">Tasks</h2>

        {project.tasks.map((task) => (
          <div key={task.taskId} className="mb-4 border-b pb-4">
            <div className="flex flex-col sm:flex-row justify-between">
              <h3 className="font-medium">{task.title}</h3>
              <span className="text-sm text-gray-500">
                Priority: {task.priority}
              </span>
            </div>

            <p className="text-sm text-gray-600">
              Assigned Team: {task.assignedTeam}
            </p>

            <div className="w-full bg-gray-200 rounded h-3 mt-2">
              <div
                className="bg-green-600 h-3 rounded"
                style={{ width: `${task.progress}%` }}
              ></div>
            </div>

            <p className="text-sm mt-1">{task.progress}% Completed</p>
          </div>
        ))}
      </div>

      {/* Teams */}
      <div className="bg-white p-4 sm:p-6 rounded shadow">
        <h2 className="text-lg sm:text-xl font-semibold mb-4">
          Assigned Teams
        </h2>

        {project.teams.length === 0 && (
          <p className="text-gray-500">No teams assigned yet.</p>
        )}

        {project.teams.map((team) => (
          <div key={team.teamId} className="mb-4">
            <h3 className="font-medium">{team.name}</h3>

            <ul className="ml-4 sm:ml-6 list-disc text-sm text-gray-600">
              {team.members.map((member, i) => (
                <li key={i}>
                  {member.name} — {member.role}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProjectDetails;
