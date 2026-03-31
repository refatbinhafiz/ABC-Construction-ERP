import { useSelector } from "react-redux";

function TasksTeams() {
  const projects = useSelector((state) => state.company.company.projects);

  const allTasks = projects.flatMap((project) =>
    project.tasks.map((task) => ({
      ...task,
      projectName: project.name,
    })),
  );

  const completedTasks = allTasks.filter((task) => task.progress === 100);
  const inProgressTasks = allTasks.filter((task) => task.progress < 100);

  const TaskGroup = ({ title, tasks }) => (
    <div className="bg-white p-4 sm:p-6 rounded shadow mb-4 sm:mb-6">
      <h2 className="text-lg sm:text-xl font-semibold mb-4">{title}</h2>

      {tasks.length === 0 && (
        <p className="text-gray-500">No tasks available.</p>
      )}

      {tasks.map((task) => (
        <div key={task.taskId} className="mb-4 border-b pb-4">
          <div className="flex flex-col sm:flex-row justify-between">
            <h3 className="font-medium">{task.title}</h3>
            <span className="text-sm text-gray-500">
              {task.progress}% Complete
            </span>
          </div>

          <p className="text-sm text-gray-600">Project: {task.projectName}</p>

          <p className="text-sm text-gray-600">
            Assigned Team: {task.assignedTeam}
          </p>

          <p className="text-sm text-gray-600">Priority: {task.priority}</p>

          <div className="w-full bg-gray-200 rounded h-3 mt-2">
            <div
              className="bg-blue-600 h-3 rounded"
              style={{ width: `${task.progress}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
        Tasks & Teams
      </h1>

      <TaskGroup title="In Progress Tasks" tasks={inProgressTasks} />
      <TaskGroup title="Completed Tasks" tasks={completedTasks} />
    </div>
  );
}

export default TasksTeams;
