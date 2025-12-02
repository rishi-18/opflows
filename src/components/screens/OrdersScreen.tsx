import { Filter, Download, Search, MoreVertical, Eye, CheckCircle, XCircle } from "lucide-react";
import { useState } from "react";
import { StatusBadge } from "../shared/StatusBadge";

const orders = [
  { id: "ORD-8471", platform: "Swiggy", customer: "John Doe", items: "2 items", status: "In Transit", eta: "15 min", rider: "Rider #42", amount: "₹850" },
  { id: "ORD-8470", platform: "Zomato", customer: "Jane Smith", items: "5 items", status: "Preparing", eta: "25 min", rider: "Rider #23", amount: "₹1,240" },
  { id: "ORD-8469", platform: "Blinkit", customer: "Bob Wilson", items: "8 items", status: "Delivered", eta: "Completed", rider: "Rider #67", amount: "₹2,100" },
  { id: "ORD-8468", platform: "Swiggy", customer: "Alice Brown", items: "3 items", status: "Pending", eta: "30 min", rider: "Unassigned", amount: "₹650" },
  { id: "ORD-8467", platform: "Zepto", customer: "Charlie Davis", items: "12 items", status: "In Transit", eta: "12 min", rider: "Rider #15", amount: "₹3,420" },
  { id: "ORD-8466", platform: "Zomato", customer: "Diana Evans", items: "4 items", status: "Preparing", eta: "20 min", rider: "Rider #89", amount: "₹980" },
  { id: "ORD-8465", platform: "Dunzo", customer: "Frank Miller", items: "1 item", status: "Cancelled", eta: "-", rider: "-", amount: "₹350" },
  { id: "ORD-8464", platform: "Swiggy", customer: "Grace Lee", items: "6 items", status: "Delivered", eta: "Completed", rider: "Rider #34", amount: "₹1,560" },
];

export function OrdersScreen() {
  const [selectedPlatform, setSelectedPlatform] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredOrders = orders.filter((order) => {
    const matchesPlatform = selectedPlatform === "all" || order.platform === selectedPlatform;
    const matchesStatus = selectedStatus === "all" || order.status.toLowerCase() === selectedStatus;
    const matchesSearch = searchQuery === "" || 
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesPlatform && matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-foreground mb-2">Orders Management</h1>
          <p className="text-muted-foreground">Track and manage all orders across platforms</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30">
          <Download className="w-4 h-4" />
          Export Orders
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-card border border-border rounded-xl p-4">
        <div className="flex flex-wrap items-center gap-4">
          {/* Search */}
          <div className="flex-1 min-w-[250px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by order ID or customer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          {/* Platform Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <select
              value={selectedPlatform}
              onChange={(e) => setSelectedPlatform(e.target.value)}
              className="px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="all">All Platforms</option>
              <option value="Swiggy">Swiggy</option>
              <option value="Zomato">Zomato</option>
              <option value="Blinkit">Blinkit</option>
              <option value="Zepto">Zepto</option>
              <option value="Dunzo">Dunzo</option>
            </select>
          </div>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="preparing">Preparing</option>
            <option value="in transit">In Transit</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>

          {/* Date Picker */}
          <input
            type="date"
            className="px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary border-b border-border">
              <tr>
                <th className="px-6 py-4 text-left text-muted-foreground">
                  <input type="checkbox" className="rounded border-border" />
                </th>
                <th className="px-6 py-4 text-left text-muted-foreground">Order ID</th>
                <th className="px-6 py-4 text-left text-muted-foreground">Platform</th>
                <th className="px-6 py-4 text-left text-muted-foreground">Customer</th>
                <th className="px-6 py-4 text-left text-muted-foreground">Items</th>
                <th className="px-6 py-4 text-left text-muted-foreground">Status</th>
                <th className="px-6 py-4 text-left text-muted-foreground">ETA</th>
                <th className="px-6 py-4 text-left text-muted-foreground">Assigned Rider</th>
                <th className="px-6 py-4 text-left text-muted-foreground">Amount</th>
                <th className="px-6 py-4 text-left text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-secondary/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <input type="checkbox" className="rounded border-border" />
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-primary font-mono">{order.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={order.platform} variant="primary" />
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-foreground">{order.customer}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-muted-foreground">{order.items}</span>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge
                      status={order.status}
                      variant={
                        order.status === "Delivered" ? "success" :
                        order.status === "In Transit" ? "info" :
                        order.status === "Preparing" ? "warning" :
                        order.status === "Cancelled" ? "error" : "default"
                      }
                    />
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-muted-foreground">{order.eta}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-foreground">{order.rider}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-foreground">{order.amount}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 rounded-lg hover:bg-secondary transition-colors" title="View Details">
                        <Eye className="w-4 h-4 text-primary" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-secondary transition-colors" title="Complete">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-secondary transition-colors" title="Cancel">
                        <XCircle className="w-4 h-4 text-red-500" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-secondary transition-colors">
                        <MoreVertical className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-border">
          <p className="text-muted-foreground">
            Showing {filteredOrders.length} of {orders.length} orders
          </p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 bg-secondary border border-border rounded-lg text-foreground hover:bg-secondary/80 transition-colors">
              Previous
            </button>
            <button className="px-3 py-1.5 bg-primary text-primary-foreground rounded-lg">
              1
            </button>
            <button className="px-3 py-1.5 bg-secondary border border-border rounded-lg text-foreground hover:bg-secondary/80 transition-colors">
              2
            </button>
            <button className="px-3 py-1.5 bg-secondary border border-border rounded-lg text-foreground hover:bg-secondary/80 transition-colors">
              3
            </button>
            <button className="px-3 py-1.5 bg-secondary border border-border rounded-lg text-foreground hover:bg-secondary/80 transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
