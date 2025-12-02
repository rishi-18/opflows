import { Bell, Palette, Users, Plug, Save } from "lucide-react";
import { DataCard } from "../shared/DataCard";
import { useState } from "react";

export function SettingsScreen() {
  const [settings, setSettings] = useState({
    darkMode: true,
    emailNotifications: true,
    pushNotifications: true,
    orderAlerts: true,
    weeklyReports: false,
    monthlyReports: true,
  });

  const handleToggle = (key: string) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-foreground mb-2">Settings</h1>
          <p className="text-muted-foreground">Manage your platform preferences</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30">
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Appearance Settings */}
        <DataCard
          title="Appearance"
          description="Customize the look and feel"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Palette className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-foreground">Dark Mode</h4>
                  <p className="text-muted-foreground">Use dark theme across the platform</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.darkMode}
                  onChange={() => handleToggle("darkMode")}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-secondary border border-border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="space-y-2">
              <label className="text-foreground">Theme Color</label>
              <select className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50">
                <option>Teal (Default)</option>
                <option>Blue</option>
                <option>Purple</option>
                <option>Green</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-foreground">Sidebar Position</label>
              <select className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50">
                <option>Left</option>
                <option>Right</option>
              </select>
            </div>
          </div>
        </DataCard>

        {/* Notification Settings */}
        <DataCard
          title="Notifications"
          description="Manage notification preferences"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent to-purple-600 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-foreground">Email Notifications</h4>
                  <p className="text-muted-foreground">Receive updates via email</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.emailNotifications}
                  onChange={() => handleToggle("emailNotifications")}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-secondary border border-border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
              <div>
                <h4 className="text-foreground">Push Notifications</h4>
                <p className="text-muted-foreground">Receive browser notifications</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.pushNotifications}
                  onChange={() => handleToggle("pushNotifications")}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-secondary border border-border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
              <div>
                <h4 className="text-foreground">Order Alerts</h4>
                <p className="text-muted-foreground">Get notified on new orders</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.orderAlerts}
                  onChange={() => handleToggle("orderAlerts")}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-secondary border border-border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
              <div>
                <h4 className="text-foreground">Weekly Reports</h4>
                <p className="text-muted-foreground">Receive weekly summaries</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.weeklyReports}
                  onChange={() => handleToggle("weeklyReports")}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-secondary border border-border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
              <div>
                <h4 className="text-foreground">Monthly Reports</h4>
                <p className="text-muted-foreground">Receive monthly analytics</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.monthlyReports}
                  onChange={() => handleToggle("monthlyReports")}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-secondary border border-border peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </DataCard>

        {/* Integrations */}
        <DataCard
          title="Platform Integrations"
          description="Connect with delivery platforms"
        >
          <div className="space-y-3">
            {["Swiggy", "Zomato", "Blinkit", "Zepto", "Dunzo"].map((platform) => (
              <div key={platform} className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                    <Plug className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-foreground">{platform}</h4>
                    <p className="text-green-500">Connected</p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-lg hover:bg-primary/20 transition-colors">
                  Configure
                </button>
              </div>
            ))}
          </div>
        </DataCard>

        {/* Team Access */}
        <DataCard
          title="Team Access"
          description="Manage team members and permissions"
        >
          <div className="space-y-3">
            {[
              { name: "Admin User", email: "admin@quickops.io", role: "Owner" },
              { name: "Operations Manager", email: "ops@quickops.io", role: "Admin" },
              { name: "Support Agent", email: "support@quickops.io", role: "Viewer" },
            ].map((member) => (
              <div key={member.email} className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-foreground">{member.name}</h4>
                    <p className="text-muted-foreground">{member.email}</p>
                  </div>
                </div>
                <select className="px-3 py-1.5 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50">
                  <option selected={member.role === "Owner"}>Owner</option>
                  <option selected={member.role === "Admin"}>Admin</option>
                  <option selected={member.role === "Viewer"}>Viewer</option>
                </select>
              </div>
            ))}
            <button className="w-full px-4 py-3 bg-primary/10 text-primary border border-primary/20 rounded-lg hover:bg-primary/20 transition-colors">
              + Invite Team Member
            </button>
          </div>
        </DataCard>
      </div>
    </div>
  );
}