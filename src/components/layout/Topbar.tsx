import { Search, Bell, User, ChevronDown } from "lucide-react";
import { useState } from "react";

export function Topbar() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="fixed top-0 right-0 left-64 h-16 bg-card border-b border-border z-40">
      <div className="h-full flex items-center justify-between px-6">
        {/* Search Bar */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search orders, stores, drivers..."
              className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4 ml-6">
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-lg hover:bg-secondary transition-colors"
            >
              <Bell className="w-5 h-5 text-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-lg shadow-xl overflow-hidden">
                <div className="p-4 border-b border-border">
                  <h3 className="text-foreground">Notifications</h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {[
                    { id: 1, title: "New order received", time: "2 min ago", type: "info" },
                    { id: 2, title: "Driver completed delivery", time: "5 min ago", type: "success" },
                    { id: 3, title: "Store inventory low", time: "10 min ago", type: "warning" },
                  ].map((notification) => (
                    <div
                      key={notification.id}
                      className="p-4 border-b border-border hover:bg-secondary/50 transition-colors cursor-pointer"
                    >
                      <p className="text-foreground">{notification.title}</p>
                      <p className="text-muted-foreground">{notification.time}</p>
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t border-border text-center">
                  <button className="text-primary hover:text-primary/80 transition-colors">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Profile */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-card border border-border rounded-lg shadow-xl overflow-hidden">
                <div className="p-4 border-b border-border">
                  <p className="text-foreground">Admin User</p>
                  <p className="text-muted-foreground">admin@opflows.io</p>
                </div>
                <div className="py-2">
                  <button className="w-full px-4 py-2 text-left text-foreground hover:bg-secondary transition-colors">
                    Profile Settings
                  </button>
                  <button className="w-full px-4 py-2 text-left text-foreground hover:bg-secondary transition-colors">
                    Preferences
                  </button>
                  <button className="w-full px-4 py-2 text-left text-destructive hover:bg-secondary transition-colors">
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}