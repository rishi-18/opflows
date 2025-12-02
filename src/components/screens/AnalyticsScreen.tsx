import { Calendar, TrendingUp, PieChart as PieChartIcon } from "lucide-react";
import { KPICard } from "../shared/KPICard";
import { ChartContainer } from "../shared/ChartContainer";
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
  ComposedChart
} from "recharts";

const platformData = [
  { name: "Swiggy", orders: 850, revenue: 425000 },
  { name: "Zomato", orders: 720, revenue: 360000 },
  { name: "Blinkit", orders: 640, revenue: 320000 },
  { name: "Zepto", orders: 480, revenue: 240000 },
  { name: "Dunzo", orders: 320, revenue: 160000 },
];

const hourlyData = [
  { hour: "00", orders: 45, revenue: 22500 },
  { hour: "03", orders: 25, revenue: 12500 },
  { hour: "06", orders: 65, revenue: 32500 },
  { hour: "09", orders: 120, revenue: 60000 },
  { hour: "12", orders: 250, revenue: 125000 },
  { hour: "15", orders: 180, revenue: 90000 },
  { hour: "18", orders: 310, revenue: 155000 },
  { hour: "21", orders: 280, revenue: 140000 },
];

const categoryData = [
  { name: "Food", value: 45, color: "#00d9b4" },
  { name: "Groceries", value: 30, color: "#00e6bd" },
  { name: "Medicine", value: 15, color: "#10b981" },
  { name: "Other", value: 10, color: "#f59e0b" },
];

const performanceData = [
  { metric: "Mon", fulfillment: 92, cancellation: 8, avgTime: 25 },
  { metric: "Tue", fulfillment: 94, cancellation: 6, avgTime: 23 },
  { metric: "Wed", fulfillment: 89, cancellation: 11, avgTime: 28 },
  { metric: "Thu", fulfillment: 96, cancellation: 4, avgTime: 22 },
  { metric: "Fri", fulfillment: 93, cancellation: 7, avgTime: 24 },
  { metric: "Sat", fulfillment: 95, cancellation: 5, avgTime: 21 },
  { metric: "Sun", fulfillment: 97, cancellation: 3, avgTime: 20 },
];

export function AnalyticsScreen() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-foreground mb-2">Analytics Dashboard</h1>
          <p className="text-muted-foreground">Performance metrics and insights</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="px-4 py-2 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Last 90 Days</option>
            <option>Custom Range</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2 bg-secondary border border-border rounded-lg text-foreground hover:bg-secondary/80 transition-colors">
            <Calendar className="w-4 h-4" />
            Date Range
          </button>
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Average Order Value"
          value="₹842"
          change="+5.2% from last week"
          changeType="positive"
          icon={TrendingUp}
          iconColor="from-primary to-primary"
        />
        <KPICard
          title="Fulfillment Rate"
          value="94.2%"
          change="+2.1% from last week"
          changeType="positive"
          icon={PieChartIcon}
          iconColor="from-primary to-accent"
        />
        <KPICard
          title="Avg Delivery Time"
          value="23 min"
          change="-3 min improvement"
          changeType="positive"
          icon={TrendingUp}
          iconColor="from-accent to-accent"
        />
        <KPICard
          title="Customer Rating"
          value="4.6/5"
          change="+0.2 from last week"
          changeType="positive"
          icon={TrendingUp}
          iconColor="from-primary to-primary"
        />
      </div>

      {/* Platform Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartContainer title="Platform Performance">
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={platformData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
              <XAxis 
                dataKey="name" 
                stroke="#94a3b8"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                yAxisId="left"
                stroke="#94a3b8"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                yAxisId="right"
                orientation="right"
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
              <Legend />
              <Bar yAxisId="left" dataKey="orders" fill="#00d9b4" radius={[8, 8, 0, 0]} name="Orders" />
              <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#00e6bd" strokeWidth={2} name="Revenue (₹)" />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartContainer>

        <ChartContainer title="Order Categories">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e1e2e",
                  border: "1px solid rgba(148, 163, 184, 0.1)",
                  borderRadius: "0.5rem",
                  color: "#f8fafc"
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>

      {/* Hourly Trends */}
      <ChartContainer title="Hourly Order & Revenue Trends">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={hourlyData}>
            <defs>
              <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#d946ef" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#d946ef" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
            <XAxis 
              dataKey="hour" 
              stroke="#94a3b8"
              style={{ fontSize: '12px' }}
              label={{ value: 'Hour of Day', position: 'insideBottom', offset: -5, fill: '#94a3b8' }}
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
            <Legend />
            <Area type="monotone" dataKey="orders" stroke="#00d9b4" fillOpacity={1} fill="url(#colorOrders)" name="Orders" />
            <Area type="monotone" dataKey="revenue" stroke="#00e6bd" fillOpacity={1} fill="url(#colorRevenue)" name="Revenue (₹)" />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>

      {/* Performance Metrics */}
      <ChartContainer title="Weekly Performance Metrics">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
            <XAxis 
              dataKey="metric" 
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
            <Legend />
            <Bar dataKey="fulfillment" fill="#10b981" radius={[8, 8, 0, 0]} name="Fulfillment Rate (%)" />
            <Bar dataKey="cancellation" fill="#ef4444" radius={[8, 8, 0, 0]} name="Cancellation Rate (%)" />
            <Bar dataKey="avgTime" fill="#0ea5e9" radius={[8, 8, 0, 0]} name="Avg Time (min)" />
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
}