import { useSelector } from "react-redux";
import SummaryCard from "../components/SummaryCard";
import BudgetBar from "../components/BudgetBar";

function Dashboard() {
  const company = useSelector((state) => state.company.company);

  const projects = company.projects;

  const totalProjects = projects.length;

  const totalBudget = projects.reduce(
    (sum, project) => sum + project.budget.total,
    0,
  );

  const totalSpent = projects.reduce(
    (sum, project) => sum + project.budget.spent,
    0,
  );

  const totalTasks = projects.reduce(
    (sum, project) => sum + project.tasks.length,
    0,
  );

  const pendingApprovals = projects.reduce((sum, project) => {
    const pending = project.payments.filter(
      (payment) => payment.approvalFlow.status !== "Approved",
    ).length;
    return sum + pending;
  }, 0);

  return (
    <div>
      {/* Company Name */}
      <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
        {company.name}
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <SummaryCard title="Total Projects" value={totalProjects} />
        <SummaryCard title="Total Tasks" value={totalTasks} />
        <SummaryCard
          title="Total Budget (BDT)"
          value={`৳ ${totalBudget.toLocaleString()}`}
        />
        <SummaryCard title="Pending Approvals" value={pendingApprovals} />
      </div>

      {/* Budget Overview */}
      <div className="bg-white p-4 sm:p-6 rounded shadow">
        <h2 className="text-lg sm:text-xl font-semibold mb-4">
          Overall Budget Utilization
        </h2>
        <BudgetBar total={totalBudget} spent={totalSpent} />
        <p className="mt-3 text-gray-600">
          Spent: ৳ {totalSpent.toLocaleString()} / ৳{" "}
          {totalBudget.toLocaleString()}
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
