import React from 'react';
import {
  Building2,
  FileText,
  Shield,
  Droplets,
  Activity,
  Users,
  TrendingUp,
  AlertTriangle
} from "lucide-react";

// Mock Link component for demonstration
const Link = ({ to, children, className = "" }) => (
  <div className={`cursor-pointer ${className}`} onClick={() => console.log(`Navigate to: ${to}`)}>
    {children}
  </div>
);

// UI Components
const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-lg border border-gray-200 shadow-sm ${className}`}>
    {children}
  </div>
);

const CardHeader = ({ children, className = "" }) => (
  <div className={`p-6 pb-4 ${className}`}>
    {children}
  </div>
);

const CardTitle = ({ children, className = "" }) => (
  <h3 className={`text-lg font-semibold leading-none tracking-tight ${className}`}>
    {children}
  </h3>
);

const CardDescription = ({ children, className = "" }) => (
  <p className={`text-sm text-gray-600 mt-1 ${className}`}>
    {children}
  </p>
);

const CardContent = ({ children, className = "" }) => (
  <div className={`p-6 pt-0 ${className}`}>
    {children}
  </div>
);

const Button = ({ children, className = "", variant = "default", ...props }) => {
  const baseStyles = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background px-4 py-2";
  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    outline: "border border-gray-300 bg-white hover:bg-gray-50 hover:text-gray-900"
  };
  
  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

const Progress = ({ value, className = "" }) => (
  <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${className}`}>
    <div 
      className="bg-blue-600 h-full transition-all duration-300 ease-in-out"
      style={{ width: `${value}%` }}
    />
  </div>
);

const Dashboard = () => {
  const moduleStats = [
    {
      name: "Health Centers",
      count: "12",
      subtitle: "Active Centers",
      icon: Building2,
      href: "/health-centers",
      color: "text-blue-600"
    },
    {
      name: "Active Permits",
      count: "248",
      subtitle: "Valid Permits",
      icon: FileText,
      href: "/permits",
      color: "text-green-600"
    },
    {
      name: "Immunizations",
      count: "1,547",
      subtitle: "This Month",
      icon: Shield,
      href: "/immunization",
      color: "text-emerald-600"
    },
    {
      name: "Wastewater Sites",
      count: "89",
      subtitle: "Monitored Sites",
      icon: Droplets,
      href: "/wastewater",
      color: "text-blue-600"
    }
  ];

  const recentActivities = [
    {
      title: "New Health Center Registration",
      description: "Sunrise Medical Center completed registration",
      time: "2 hours ago",
      icon: Building2,
      color: "text-blue-600"
    },
    {
      title: "Permit Inspection Completed",
      description: "Restaurant permit inspection at Main Street Diner",
      time: "4 hours ago",
      icon: FileText,
      color: "text-green-600"
    },
    {
      title: "Vaccination Campaign Update",
      description: "Flu vaccination campaign reached 85% target",
      time: "6 hours ago",
      icon: Shield,
      color: "text-emerald-600"
    },
    {
      title: "Water Quality Alert",
      description: "Elevated bacteria levels in District 5",
      time: "8 hours ago",
      icon: AlertTriangle,
      color: "text-yellow-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Health & Sanitation Dashboard</h1>
            <p className="text-gray-600">Monitor and manage all health services from one place</p>
          </div>
          <Button className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
            <TrendingUp className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {moduleStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Link key={stat.name} to={stat.href}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.count}</div>
                    <p className="text-xs text-gray-600">{stat.subtitle}</p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* System Health Overview */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Activity className="w-5 h-5 mr-2 text-blue-600" />
                  System Health Overview
                </CardTitle>
                <CardDescription>Current status of all health services</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Health Centers Operational</span>
                    <span className="text-sm text-gray-600">98%</span>
                  </div>
                  <Progress value={98} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Permit Compliance Rate</span>
                    <span className="text-sm text-gray-600">94%</span>
                  </div>
                  <Progress value={94} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Immunization Coverage</span>
                    <span className="text-sm text-gray-600">89%</span>
                  </div>
                  <Progress value={89} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Water Quality Standards</span>
                    <span className="text-sm text-gray-600">92%</span>
                  </div>
                  <Progress value={92} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activities</CardTitle>
              <CardDescription>Latest updates across all modules</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => {
                  const Icon = activity.icon;
                  return (
                    <div key={index} className="flex items-start space-x-3">
                      <Icon className={`w-4 h-4 mt-1 ${activity.color}`} />
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium">{activity.title}</p>
                        <p className="text-xs text-gray-600">{activity.description}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used functions across all modules</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <Link to="/healthcenter">
                <Button variant="outline" className="w-full justify-start">
                  <Building2 className="w-4 h-4 mr-2" />
                  Add Health Center
                </Button>
              </Link>
              <Link to="/permits">
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="w-4 h-4 mr-2" />
                  Issue Permit
                </Button>
              </Link>
              <Link to="/immunization">
                <Button variant="outline" className="w-full justify-start">
                  <Shield className="w-4 h-4 mr-2" />
                  Record Vaccination
                </Button>
              </Link>
              <Link to="/wastewater">
                <Button variant="outline" className="w-full justify-start">
                  <Droplets className="w-4 h-4 mr-2" />
                  Schedule Inspection
                </Button>
              </Link>
              <Link to="/surveillance">
                <Button variant="outline" className="w-full justify-start">
                  <Activity className="w-4 h-4 mr-2" />
                  Create Alert
                </Button>
              </Link>
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-4 h-4 mr-2" />
                Manage Users
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;