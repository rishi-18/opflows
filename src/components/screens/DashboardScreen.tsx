import { ShoppingBag, Truck, Package, DollarSign, TrendingUp, Clock } from "lucide-react";
import { KPICard } from "../shared/KPICard";
import { DataCard } from "../shared/DataCard";
import { ChartContainer } from "../shared/ChartContainer";
import { StatusBadge } from "../shared/StatusBadge";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

const revenueData = [
  { time: "00:00", value: 4000 },
  { time: "04:00", value: 3000 },
  { time: "08:00", value: 5000 },
  { time: "12:00", value: 8000 },
  { time: "16:00", value: 6000 },
  { time: "20:00", value: 7000 },
  { time: "23:59", value: 5500 },
];

const ordersData = [
  { day: "Mon", orders: 145 },
  { day: "Tue", orders: 180 },
  { day: "Wed", orders: 165 },
  { day: "Thu", orders: 220 },
  { day: "Fri", orders: 250 },
  { day: "Sat", orders: 310 },
  { day: "Sun", orders: 280 },
];

const recentOrders = [
  { id: "ORD-8471", platform: "Swiggy", customer: "John Doe", status: "In Transit", eta: "15 min", rider: "Rider #42" },
  { id: "ORD-8470", platform: "Zomato", customer: "Jane Smith", status: "Preparing", eta: "25 min", rider: "Rider #23" },
  { id: "ORD-8469", platform: "Blinkit", customer: "Bob Wilson", status: "Delivered", eta: "Completed", rider: "Rider #67" },
  { id: "ORD-8468", platform: "Swiggy", customer: "Alice Brown", status: "Pending", eta: "30 min", rider: "Unassigned" },
  { id: "ORD-8467", platform: "Zepto", customer: "Charlie Davis", status: "In Transit", eta: "12 min", rider: "Rider #15" },
];

export function DashboardScreen() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-foreground mb-2">Operations Control Center</h1>
        <p className="text-muted-foreground">Real-time insights across all platforms</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Orders"
          value="2,847"
          change="+12.5% from yesterday"
          changeType="positive"
          icon={ShoppingBag}
          iconColor="from-primary to-primary"
        />
        <KPICard
          title="Active Riders"
          value="156"
          change="89% availability"
          changeType="positive"
          icon={Truck}
          iconColor="from-accent to-accent"
        />
        <KPICard
          title="Live Deliveries"
          value="43"
          change="Average 18 min ETA"
          changeType="neutral"
          icon={Package}
          iconColor="from-primary to-accent"
        />
        <KPICard
          title="Revenue"
          value="₹1.2M"
          change="+8.2% from yesterday"
          changeType="positive"
          icon={DollarSign}
          iconColor="from-primary to-primary"
        />
      </div>

      {/* Hero Section - 3D Placeholder */}
      <DataCard className="bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 border-primary/20">
        <div className="flex items-center justify-center min-h-[300px] rounded-lg bg-card/50 backdrop-blur-sm border border-border">
          <div className="text-center space-y-3">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-2xl shadow-primary/30">
              <Package className="w-10 h-10 text-background" />
            </div>
            <h3 className="text-foreground">Real-Time Control Center</h3>
            <p className="text-muted-foreground max-w-md">
              Track orders, delivery routes, inventory health, and platform analytics all in one place
            </p>
          </div>
        </div>
      </DataCard>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartContainer 
          title="Revenue Trend (24h)"
          action={
            <button className="text-primary hover:text-primary/80 transition-colors flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              View Details
            </button>
          }
        >
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d9b4" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00d9b4" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
              <XAxis 
                dataKey="time" 
                stroke="#94a3b8"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="#94a3b8"
                style={{ fontSize: '12px' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e1e2e",
                  border: "1px solid rgba(148, 163, 184, 0.1)",
                  borderRadius: "0.5rem",
                  color: "#f8fafc"
                }}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#00d9b4" 
                strokeWidth={2}
                fill="url(#colorRevenue)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>

        <ChartContainer 
          title="Orders This Week"
          action={
            <select className="bg-secondary border border-border rounded-lg px-3 py-1.5 text-foreground">
              <option>This Week</option>
              <option>Last Week</option>
              <option>This Month</option>
            </select>
          }
        >
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={ordersData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
              <XAxis 
                dataKey="day" 
                stroke="#94a3b8"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="#94a3b8"
                style={{ fontSize: '12px' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e1e2e",
                  border: "1px solid rgba(148, 163, 184, 0.1)",
                  borderRadius: "0.5rem",
                  color: "#f8fafc"
                }}
              />
              <Bar dataKey="orders" fill="#00d9b4" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>

      {/* Recent Orders */}
      <DataCard 
        title="Recent Orders"
        description="Latest order updates across all platforms"
        action={
          <button className="text-primary hover:text-primary/80 transition-colors">
            View All
          </button>
        }
      >
        <div className="space-y-3">
          {recentOrders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors"
            >
              <div className="flex items-center gap-4 flex-1">
                <div>
                  <p className="text-foreground">{order.id}</p>
                  <p className="text-muted-foreground">{order.customer}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <StatusBadge 
                  status={order.platform}
                  variant="primary"
                />
                <StatusBadge 
                  status={order.status}
                  variant={
                    order.status === "Delivered" ? "success" :
                    order.status === "In Transit" ? "info" :
                    order.status === "Preparing" ? "warning" : "default"
                  }
                />
                <div className="flex items-center gap-1 text-muted-foreground min-w-[80px]">
                  <Clock className="w-4 h-4" />
                  <span>{order.eta}</span>
                </div>
                <span className="text-foreground min-w-[100px]">{order.rider}</span>
              </div>
            </div>
          ))}
        </div>
      </DataCard>
    </div>
  );
}