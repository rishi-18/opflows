import { Store, MapPin, Clock, TrendingUp, Package, Star } from "lucide-react";
import { DataCard } from "../shared/DataCard";
import { StatusBadge } from "../shared/StatusBadge";
import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const stores = [
  { 
    id: 1, 
    name: "Downtown Kitchen", 
    location: "MG Road, Bangalore", 
    status: "Active", 
    orders: 284, 
    rating: 4.8,
    revenue: "₹142,000",
    activeOrders: 12
  },
  { 
    id: 2, 
    name: "Express Groceries", 
    location: "Indiranagar, Bangalore", 
    status: "Active", 
    orders: 456, 
    rating: 4.6,
    revenue: "₹228,000",
    activeOrders: 23
  },
  { 
    id: 3, 
    name: "Fresh Mart", 
    location: "Koramangala, Bangalore", 
    status: "Busy", 
    orders: 392, 
    rating: 4.7,
    revenue: "₹196,000",
    activeOrders: 31
  },
  { 
    id: 4, 
    name: "Quick Bites", 
    location: "Whitefield, Bangalore", 
    status: "Active", 
    orders: 218, 
    rating: 4.5,
    revenue: "₹109,000",
    activeOrders: 8
  },
  { 
    id: 5, 
    name: "Pharmacy Plus", 
    location: "HSR Layout, Bangalore", 
    status: "Closed", 
    orders: 164, 
    rating: 4.9,
    revenue: "₹82,000",
    activeOrders: 0
  },
];

const storePerformance = [
  { day: "Mon", orders: 45 },
  { day: "Tue", orders: 52 },
  { day: "Wed", orders: 48 },
  { day: "Thu", orders: 61 },
  { day: "Fri", orders: 58 },
  { day: "Sat", orders: 72 },
  { day: "Sun", orders: 68 },
];

export function StoresScreen() {
  const [selectedStore, setSelectedStore] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-foreground mb-2">Stores Management</h1>
          <p className="text-muted-foreground">Monitor and manage partner stores</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30">
          <Store className="w-4 h-4" />
          Add Store
        </button>
      </div>

      {/* Stores Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {stores.map((store) => (
          <DataCard key={store.id}>
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                    <Store className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-foreground">{store.name}</h3>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{store.location}</span>
                    </div>
                  </div>
                </div>
                <StatusBadge
                  status={store.status}
                  variant={
                    store.status === "Active" ? "success" :
                    store.status === "Busy" ? "warning" : "error"
                  }
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-secondary/50 rounded-lg">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Package className="w-4 h-4" />
                    <span>Total Orders</span>
                  </div>
                  <p className="text-foreground">{store.orders}</p>
                </div>
                <div className="p-3 bg-secondary/50 rounded-lg">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <TrendingUp className="w-4 h-4" />
                    <span>Revenue</span>
                  </div>
                  <p className="text-foreground">{store.revenue}</p>
                </div>
                <div className="p-3 bg-secondary/50 rounded-lg">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Clock className="w-4 h-4" />
                    <span>Active Orders</span>
                  </div>
                  <p className="text-foreground">{store.activeOrders}</p>
                </div>
                <div className="p-3 bg-secondary/50 rounded-lg">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Star className="w-4 h-4" />
                    <span>Rating</span>
                  </div>
                  <p className="text-foreground">{store.rating}/5</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedStore(store.id)}
                className="w-full px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-lg hover:bg-primary/20 transition-colors"
              >
                View Details
              </button>
            </div>
          </DataCard>
        ))}
      </div>

      {/* Store Detail View */}
      {selectedStore && (
        <DataCard
          title={`${stores.find(s => s.id === selectedStore)?.name} - Performance Details`}
          description="Weekly order trends and insights"
          action={
            <button
              onClick={() => setSelectedStore(null)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Close
            </button>
          }
        >
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={storePerformance}>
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
        </DataCard>
      )}
    </div>
  );
}