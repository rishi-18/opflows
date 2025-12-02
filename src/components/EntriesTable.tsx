import { MoreVertical, ArrowUpDown } from "lucide-react";
import { useState } from "react";

const entries = [
  {
    id: 1,
    project: "Website Redesign",
    client: "Acme Corp",
    status: "In Progress",
    priority: "High",
    dueDate: "2025-11-30",
    budget: "$15,000",
  },
  {
    id: 2,
    project: "Mobile App Development",
    client: "TechStart Inc",
    status: "In Progress",
    priority: "High",
    dueDate: "2025-12-15",
    budget: "$45,000",
  },
  {
    id: 3,
    project: "Brand Identity",
    client: "Creative Studios",
    status: "Completed",
    priority: "Medium",
    dueDate: "2025-11-20",
    budget: "$8,500",
  },
  {
    id: 4,
    project: "E-commerce Platform",
    client: "ShopHub",
    status: "In Progress",
    priority: "High",
    dueDate: "2025-12-30",
    budget: "$32,000",
  },
  {
    id: 5,
    project: "SEO Optimization",
    client: "Marketing Pro",
    status: "On Hold",
    priority: "Low",
    dueDate: "2025-12-05",
    budget: "$5,000",
  },
  {
    id: 6,
    project: "Dashboard Analytics",
    client: "DataViz Co",
    status: "In Progress",
    priority: "Medium",
    dueDate: "2025-11-28",
    budget: "$18,500",
  },
  {
    id: 7,
    project: "Social Media Campaign",
    client: "Influencer Hub",
    status: "Completed",
    priority: "Medium",
    dueDate: "2025-11-15",
    budget: "$6,200",
  },
  {
    id: 8,
    project: "Cloud Migration",
    client: "Enterprise Solutions",
    status: "In Progress",
    priority: "High",
    dueDate: "2026-01-15",
    budget: "$65,000",
  },
];

export function EntriesTable() {
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  const toggleRow = (id: number) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    setSelectedRows((prev) =>
      prev.length === entries.length ? [] : entries.map((entry) => entry.id)
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700";
      case "In Progress":
        return "bg-blue-100 text-blue-700";
      case "On Hold":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-700";
      case "Medium":
        return "bg-orange-100 text-orange-700";
      case "Low":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-gray-900 mb-1">Recent Projects</h2>
            <p className="text-gray-600">Manage and track all your projects</p>
          </div>
          <button className="text-blue-600 hover:text-blue-700 flex items-center gap-2">
            View All
            <ArrowUpDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left">
                <input
                  type="checkbox"
                  checked={selectedRows.length === entries.length}
                  onChange={toggleAll}
                  className="rounded border-gray-300"
                />
              </th>
              <th className="px-6 py-3 text-left text-gray-600">Project</th>
              <th className="px-6 py-3 text-left text-gray-600">Client</th>
              <th className="px-6 py-3 text-left text-gray-600">Status</th>
              <th className="px-6 py-3 text-left text-gray-600">Priority</th>
              <th className="px-6 py-3 text-left text-gray-600">Due Date</th>
              <th className="px-6 py-3 text-left text-gray-600">Budget</th>
              <th className="px-6 py-3 text-left text-gray-600"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {entries.map((entry) => (
              <tr
                key={entry.id}
                className={`hover:bg-gray-50 transition-colors ${
                  selectedRows.includes(entry.id) ? "bg-blue-50" : ""
                }`}
              >
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(entry.id)}
                    onChange={() => toggleRow(entry.id)}
                    className="rounded border-gray-300"
                  />
                </td>
                <td className="px-6 py-4">
                  <p className="text-gray-900">{entry.project}</p>
                </td>
                <td className="px-6 py-4">
                  <p className="text-gray-600">{entry.client}</p>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex px-2 py-1 rounded-full ${getStatusColor(entry.status)}`}>
                    {entry.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex px-2 py-1 rounded-full ${getPriorityColor(entry.priority)}`}>
                    {entry.priority}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <p className="text-gray-600">{entry.dueDate}</p>
                </td>
                <td className="px-6 py-4">
                  <p className="text-gray-900">{entry.budget}</p>
                </td>
                <td className="px-6 py-4">
                  <button className="text-gray-400 hover:text-gray-600 transition-colors">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
