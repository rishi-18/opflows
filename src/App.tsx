import React, { useState } from "react";
import Landing from "./components/Landing"; // ⬅️ your landing component

import { DashboardLayout } from "./components/layout/DashboardLayout";
import { DashboardScreen } from "./components/screens/DashboardScreen";
import { OrdersScreen } from "./components/screens/OrdersScreen";
import { AnalyticsScreen } from "./components/screens/AnalyticsScreen";
import { StoresScreen } from "./components/screens/StoresScreen";
import { DriversScreen } from "./components/screens/DriversScreen";
import { SettingsScreen } from "./components/screens/SettingsScreen";

export default function App() {
  // Default screen = landing page
  const [currentScreen, setCurrentScreen] = useState<string>("landing");

  const renderScreen = () => {
    switch (currentScreen) {
      case "landing":
        return (
          <Landing
            onExplore={() => setCurrentScreen("dashboard")}
          />
        );

      case "dashboard":
        return <DashboardScreen />;

      case "orders":
        return <OrdersScreen />;

      case "analytics":
        return <AnalyticsScreen />;

      case "stores":
        return <StoresScreen />;

      case "drivers":
        return <DriversScreen />;

      case "settings":
        return <SettingsScreen />;

      default:
        return <DashboardScreen />;
    }
  };

  // Landing screen should NOT use the dashboard layout
  if (currentScreen === "landing") {
    return renderScreen();
  }

  // Dashboard screens use the main layout
  return (
    <DashboardLayout
      currentScreen={currentScreen}
      onNavigate={setCurrentScreen}
    >
      {renderScreen()}
    </DashboardLayout>
  );
}
