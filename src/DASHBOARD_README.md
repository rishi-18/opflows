# Quick Commerce Admin Dashboard

A modern, dark-themed admin dashboard for managing multi-platform quick commerce operations.

## Design System

The dashboard follows a consistent design system defined in `/design-system.json`:

### Colors
- **Primary**: Blue (#0ea5e9) - Main actions and highlights
- **Accent**: Purple (#d946ef) - Secondary highlights
- **Background**: Dark theme (#0a0a0f, #12121a, #1a1a24)
- **Surface**: Card backgrounds (#1e1e2e, #252538, #2d2d44)
- **Muted**: Text and borders (#475569, #94a3b8)

### Typography
- Font Family: Inter
- Sizes: xs (0.75rem) to 5xl (3rem)
- Weights: normal (400) to bold (700)

### Spacing & Radius
- Spacing: 0.25rem to 6rem scale
- Border Radius: sm (0.25rem) to xl (1.5rem)

## Project Structure

```
/App.tsx                          # Main application entry
/design-system.json               # Design tokens
/styles/globals.css               # Global styles with design system

/components/
  /layout/
    DashboardLayout.tsx           # Main layout wrapper
    Sidebar.tsx                   # Collapsible navigation sidebar
    Topbar.tsx                    # Search, notifications, user menu
  
  /shared/                        # Reusable UI Components
    KPICard.tsx                   # Metric display cards
    StatusBadge.tsx               # Status indicators
    DataCard.tsx                  # Generic card container
    ChartContainer.tsx            # Chart wrapper component
  
  /screens/                       # Main application screens
    DashboardScreen.tsx           # Overview with KPIs and charts
    OrdersScreen.tsx              # Order management table
    AnalyticsScreen.tsx           # Analytics and charts
    StoresScreen.tsx              # Store management
    DriversScreen.tsx             # Driver tracking
    SettingsScreen.tsx            # Platform settings
```

## Features

### 1. Dashboard Screen
- **KPI Widgets**: Total Orders, Active Riders, Live Deliveries, Revenue
- **3D Hero Section**: Placeholder for future Spline embed
- **Charts**: Revenue trends (area), weekly orders (bar)
- **Recent Orders**: Real-time order list with status

### 2. Orders Management
- **Full-width table** with sorting and filtering
- **Filters**: Platform, status, date, search
- **Actions**: View, complete, cancel orders
- **Pagination**: Navigate through order pages
- **Status badges**: Visual order states

### 3. Analytics Dashboard
- **KPI Cards**: AOV, fulfillment rate, delivery time, ratings
- **Platform Comparison**: Multi-series composed chart
- **Category Distribution**: Pie chart
- **Hourly Trends**: Dual area chart
- **Performance Metrics**: Weekly bar chart comparison

### 4. Stores Screen
- **Store Cards**: Grid layout with metrics
- **Store Details**: Performance charts on selection
- **Metrics**: Orders, revenue, rating, active orders
- **Status Indicators**: Active, busy, closed states

### 5. Drivers Screen
- **Driver Cards**: Profile cards with real-time status
- **Driver Profile**: Detailed performance view
- **Metrics**: Deliveries, ratings, current location
- **Status Tracking**: Active, offline, break states

### 6. Settings
- **Appearance**: Dark mode, theme colors, layout
- **Notifications**: Email, push, alerts, reports
- **Integrations**: Platform connections (Swiggy, Zomato, etc.)
- **Team Access**: Member management and roles

## Component Library

### Atoms
- **StatusBadge**: Color-coded status indicators
- **Toggle Switches**: Custom styled switches

### Molecules
- **KPICard**: Metric display with icon and trends
- **DataCard**: Generic card with header and content
- **ChartContainer**: Standardized chart wrapper

### Organisms
- **Sidebar**: Navigation with collapsible state
- **Topbar**: Search, notifications, user menu
- **OrdersTable**: Full-featured data table
- **StoreCard**: Store information display
- **DriverCard**: Driver profile card

## Usage

Navigate between screens using the sidebar menu:
- Overview (Dashboard)
- Orders
- Analytics
- Stores
- Drivers
- Integrations (coming soon)
- Settings

All components use the design system tokens for consistent styling.

## Responsive Design

- Mobile-first approach
- Collapsible sidebar for smaller screens
- Responsive grid layouts
- Touch-friendly UI elements

## Technology Stack

- React with TypeScript
- Recharts for data visualization
- Lucide React for icons
- Tailwind CSS for styling
- Custom design tokens
