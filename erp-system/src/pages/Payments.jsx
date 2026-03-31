import { useSelector } from "react-redux";
import StatusBadge from "../components/StatusBadge";

function Payments() {
  const projects = useSelector((state) => state.company.company.projects);

  // Flatten payments from all projects
  const allPayments = projects.flatMap((project) =>
    project.payments.map((payment) => ({
      ...payment,
      projectName: project.name,
    })),
  );

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
        Payments & Approvals
      </h1>

      {allPayments.length === 0 && (
        <p className="text-gray-500">No payment records available.</p>
      )}

      <div className="grid gap-4 sm:gap-6">
        {allPayments.map((payment) => (
          <div
            key={payment.paymentId}
            className="bg-white p-4 sm:p-6 rounded shadow"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3">
              <h2 className="text-base sm:text-lg font-semibold mb-2 sm:mb-0">
                Payment ID: {payment.paymentId}
              </h2>
              <StatusBadge status={payment.approvalFlow.status} />
            </div>

            <p className="text-gray-600 mb-1">
              <strong>Project:</strong> {payment.projectName}
            </p>

            <p className="text-gray-600 mb-1">
              <strong>Amount:</strong> ৳ {payment.amount.toLocaleString()}
            </p>

            <p className="text-gray-600 mb-1">
              <strong>Requested By:</strong> {payment.requestedBy}
            </p>

            <p className="text-gray-600 mb-1">
              <strong>Request Date:</strong> {payment.requestDate}
            </p>

            <p className="text-gray-600 mb-3">
              <strong>Approved By:</strong>{" "}
              {payment.approvalFlow.approvedBy || "Pending"}
            </p>

            {/* Invoices */}
            <div className="mt-3">
              <h3 className="font-medium mb-2">Invoices</h3>
              <ul className="list-disc ml-4 sm:ml-6 text-sm text-gray-600">
                {payment.invoices.map((invoice) => (
                  <li key={invoice.invoiceId}>
                    {invoice.vendor} — ৳ {invoice.amount.toLocaleString()}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Payments;
