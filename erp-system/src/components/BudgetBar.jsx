function BudgetBar({ total, spent }) {
  const percentage = ((spent / total) * 100).toFixed(0);

  let color = "bg-emerald-500";
  if (percentage > 80) color = "bg-red-500";
  else if (percentage > 50) color = "bg-amber-500";

  return (
    <div>
      <div className="flex justify-between text-xs mb-1 text-gray-500">
        <span>Used</span>
        <span>{percentage}%</span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className={`${color} h-3 rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default BudgetBar;