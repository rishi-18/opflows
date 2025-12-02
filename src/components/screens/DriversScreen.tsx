import { Truck, MapPin, Star, Package, Clock, TrendingUp, Phone } from "lucide-react";
import { DataCard } from "../shared/DataCard";
import { StatusBadge } from "../shared/StatusBadge";
import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const drivers = [
  {
    id: 42,
    name: "Rajesh Kumar",
    status: "Active",
    currentOrder: "ORD-8471",
    completedToday: 24,
    rating: 4.8,
    totalDeliveries: 1847,
    location: "MG Road"
  },
  {
    id: 23,
    name: "Amit Sharma",
    status: "Active",
    currentOrder: "ORD-8470",
    completedToday: 19,
    rating: 4.9,
    totalDeliveries: 2103,
    location: "Indiranagar"
  },
  {
    id: 67,
    name: "Suresh Patel",
    status: "Offline",
    currentOrder: null,
    completedToday: 28,
    rating: 4.7,
    totalDeliveries: 1654,
    location: "Koramangala"
  },
  {
    id: 15,
    name: "Vijay Singh",
    status: "Active",
    currentOrder: "ORD-8467",
    completedToday: 21,
    rating: 4.6,
    totalDeliveries: 1432,
    location: "Whitefield"
  },
  {
    id: 89,
    name: "Prakash Reddy",
    status: "Active",
    currentOrder: "ORD-8466",
    completedToday: 16,
    rating: 4.9,
    totalDeliveries: 2345,
    location: "HSR Layout"
  },
  {
    id: 34,
    name: "Ravi Verma",
    status: "Break",
    currentOrder: null,
    completedToday: 22,
    rating: 4.5,
    totalDeliveries: 1289,
    location: "BTM Layout"
  },
];

const driverPerformance = [
  { time: "9 AM", deliveries: 3 },
  { time: "11 AM", deliveries: 5 },
  { time: "1 PM", deliveries: 8 },
  { time: "3 PM", deliveries: 6 },
  { time: "5 PM", deliveries: 7 },
  { time: "7 PM", deliveries: 4 },
];

export function DriversScreen() {
  const [selectedDriver, setSelectedDriver] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-foreground mb-2">Drivers Management</h1>
          <p className="text-muted-foreground">Track and manage delivery riders</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-foreground">
              {drivers.filter(d => d.status === "Active").length} Active Riders
            </span>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30">
            <Truck className="w-4 h-4" />
            Add Driver
          </button>
        </div>
      </div>

      {/* Drivers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {drivers.map((driver) => (
          <DataCard key={driver.id}>
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                    <span className="text-white">#{driver.id}</span>
                  </div>
                  <div>
                    <h4 className="text-foreground">{driver.name}</h4>
                    <div className="flex items-center gap-1.5">
                      <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                      <span className="text-muted-foreground">{driver.rating}</span>
                    </div>
                  </div>
                </div>
                <StatusBadge
                  status={driver.status}
                  variant={
                    driver.status === "Active" ? "success" :
                    driver.status === "Break" ? "warning" : "error"
                  }
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 bg-secondary/50 rounded-lg">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>Location</span>
                  </div>
                  <span className="text-foreground">{driver.location}</span>
                </div>

                <div className="flex items-center justify-between p-2 bg-secondary/50 rounded-lg">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Package className="w-4 h-4" />
                    <span>Current Order</span>
                  </div>
                  <span className="text-foreground">
                    {driver.currentOrder || "None"}
                  </span>
                </div>

                <div className="flex items-center justify-between p-2 bg-secondary/50 rounded-lg">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>Today</span>
                  </div>
                  <span className="text-foreground">{driver.completedToday} orders</span>
                </div>

                <div className="flex items-center justify-between p-2 bg-secondary/50 rounded-lg">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <TrendingUp className="w-4 h-4" />
                    <span>Total</span>
                  </div>
                  <span className="text-foreground">{driver.totalDeliveries}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedDriver(driver.id)}
                  className="flex-1 px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-lg hover:bg-primary/20 transition-colors"
                >
                  View Profile
                </button>
                <button className="p-2 bg-secondary border border-border rounded-lg hover:bg-secondary/80 transition-colors">
                  <Phone className="w-4 h-4 text-foreground" />
                </button>
              </div>
            </div>
          </DataCard>
        ))}
      </div>

      {/* Driver Profile Detail */}
      {selectedDriver && (
        <DataCard
          title={`Driver #${selectedDriver} - ${drivers.find(d => d.id === selectedDriver)?.name}`}
          description="Performance analytics and recent activity"
          action={
            <button
              onClick={() => setSelectedDriver(null)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Close
            </button>
          }
        >
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-secondary/50 rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Package className="w-4 h-4" />
                  <span>Completed Today</span>
                </div>
                <p className="text-foreground">
                  {drivers.find(d => d.id === selectedDriver)?.completedToday} orders
                </p>
              </div>
              <div className="p-4 bg-secondary/50 rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Star className="w-4 h-4" />
                  <span>Average Rating</span>
                </div>
                <p className="text-foreground">
                  {drivers.find(d => d.id === selectedDriver)?.rating}/5
                </p>
              </div>
              <div className="p-4 bg-secondary/50 rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <TrendingUp className="w-4 h-4" />
                  <span>Total Deliveries</span>
                </div>
                <p className="text-foreground">
                  {drivers.find(d => d.id === selectedDriver)?.totalDeliveries}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-foreground mb-4">Today's Performance</h4>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={driverPerformance}>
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
                  <Line type="monotone" dataKey="deliveries" stroke="#00d9b4" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </DataCard>
      )}
    </div>
  );
}