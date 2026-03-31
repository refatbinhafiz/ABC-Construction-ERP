function SummaryCard({ title, value }) {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border hover:shadow-md transition">
      <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">
        {title}
      </p>
      <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800">
        {value}
      </h2>
    </div>
  );
}

export default SummaryCard;
