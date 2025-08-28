import React, { useState } from "react";
import {
  Droplets,
  Search,
  Filter,
  Plus,
  Calendar,
  CheckCircle,
  TrendingUp,
  Waves,
  Settings,
  AlertTriangle,
  BarChart3
} from "lucide-react";

const WSSoverview = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedModule, setSelectedModule] = useState("overview");

  const keyMetrics = [
    {
      title: "Treatment Facilities",
      value: "12",
      subtitle: "3 under maintenance",
      icon: Droplets,
      color: "text-blue-600",
      change: "+1 new facility"
    },
    {
      title: "Daily Capacity",
      value: "150M L",
      subtitle: "89% currently utilized",
      icon: Waves,
      color: "text-blue-500",
      change: "+5% from last month"
    },
    {
      title: "Avg Efficiency",
      value: "93%",
      subtitle: "Across all facilities",
      icon: TrendingUp,
      color: "text-green-600",
      change: "+2% improvement"
    },
    {
      title: "Septic Services",
      value: "156",
      subtitle: "This month",
      icon: CheckCircle,
      color: "text-yellow-600",
      change: "24 pending"
    }
  ];

  const waterQualityMetrics = [
    { parameter: "pH Level", value: "7.2", standard: "6.5-8.5", status: "Normal" },
    { parameter: "BOD", value: "15 mg/L", standard: "<20 mg/L", status: "Normal" },
    { parameter: "COD", value: "45 mg/L", standard: "<60 mg/L", status: "Normal" },
    { parameter: "TSS", value: "12 mg/L", standard: "<30 mg/L", status: "Normal" },
    { parameter: "Nitrogen", value: "8 mg/L", standard: "<10 mg/L", status: "Normal" },
    { parameter: "Phosphorus", value: "1.2 mg/L", standard: "<2 mg/L", status: "Normal" }
  ];

  const recentAlerts = [
    {
      id: 1,
      type: "maintenance",
      facility: "East Treatment Center",
      message: "Scheduled maintenance due in 3 days",
      time: "2 hours ago",
      severity: "medium"
    },
    {
      id: 2,
      type: "quality",
      facility: "Central Treatment Plant",
      message: "pH levels approaching upper limit",
      time: "4 hours ago",
      severity: "low"
    },
    {
      id: 3,
      type: "service",
      facility: "Septic System",
      message: "Emergency service request - 789 Pine Road",
      time: "6 hours ago",
      severity: "high"
    }
  ];

  const upcomingTasks = [
    {
      id: 1,
      task: "Quarterly inspection - North Side Facility",
      due: "2024-09-15",
      priority: "High",
      assignee: "John Smith"
    },
    {
      id: 2,
      task: "Water quality report submission",
      due: "2024-09-20",
      priority: "Medium",
      assignee: "Sarah Johnson"
    },
    {
      id: 3,
      task: "Equipment calibration - Central Plant",
      due: "2024-09-25",
      priority: "Low",
      assignee: "Mike Davis"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Normal": return "bg-green-100 text-green-800 border-green-200";
      case "Warning": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Critical": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "high": return "border-l-red-500 bg-red-50";
      case "medium": return "border-l-yellow-500 bg-yellow-50";
      case "low": return "border-l-green-500 bg-green-50";
      default: return "border-l-gray-500 bg-gray-50";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High": return "text-red-600 bg-red-100";
      case "Medium": return "text-yellow-600 bg-yellow-100";
      case "Low": return "text-green-600 bg-green-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const handleQuickAction = (action) => {
    alert(`${action} functionality would be implemented here`);
  };

  const handleModuleNavigation = (module) => {
    setSelectedModule(module);
    alert(`Navigation to ${module} module would be implemented here`);
  };

  return (
    <div className="space-y-6 p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Wastewater Management System</h1>
          <p className="text-gray-600">Comprehensive monitoring and management dashboard</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => handleQuickAction("Generate Report")}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <BarChart3 className="w-4 h-4" />
            Generate Report
          </button>
        </div>
      </div>

      {/* Quick Navigation */}
      <div className="bg-white rounded-lg p-6 shadow">
        <h2 className="text-lg font-semibold mb-4">Quick Access</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={() => handleModuleNavigation("Treatment Facilities")}
            className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-left">
            <div className="flex items-center gap-3">
              <Droplets className="w-8 h-8 text-blue-600" />
              <div>
                <h3 className="font-medium">Treatment Facilities</h3>
                <p className="text-sm text-gray-600">Manage facilities and monitoring</p>
              </div>
            </div>
          </button>
          
          <button 
            onClick={() => handleModuleNavigation("Septic Services")}
            className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-yellow-500 hover:bg-yellow-50 transition-colors text-left">
            <div className="flex items-center gap-3">
              <Calendar className="w-8 h-8 text-yellow-600" />
              <div>
                <h3 className="font-medium">Septic Services</h3>
                <p className="text-sm text-gray-600">Schedule and track services</p>
              </div>
            </div>
          </button>
          
          <button 
            onClick={() => handleModuleNavigation("Water Quality")}
            className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors text-left">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-8 h-8 text-green-600" />
              <div>
                <h3 className="font-medium">Water Quality</h3>
                <p className="text-sm text-gray-600">Monitor quality parameters</p>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {keyMetrics.map((metric, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-medium text-gray-600">{metric.title}</div>
              <metric.icon className={`w-5 h-5 ${metric.color}`} />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</div>
            <p className="text-xs text-gray-500 mb-2">{metric.subtitle}</p>
            <p className="text-xs text-green-600 font-medium">{metric.change}</p>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Water Quality Overview */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <h2 className="text-lg font-semibold">Water Quality Status</h2>
              </div>
              <button 
                onClick={() => handleQuickAction("View Full Report")}
                className="text-sm text-blue-600 hover:text-blue-800">
                View Full Report
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {waterQualityMetrics.map((metric, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{metric.parameter}</h4>
                    <span className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(metric.status)}`}>
                      {metric.status}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">Current</span>
                      <span className="text-sm font-semibold">{metric.value}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">Standard</span>
                      <span className="text-sm">{metric.standard}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alerts & Notifications */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              <h2 className="text-lg font-semibold">Recent Alerts</h2>
            </div>
          </div>
          <div className="p-6 space-y-3">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className={`p-3 border-l-4 rounded-r ${getSeverityColor(alert.severity)}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{alert.facility}</p>
                    <p className="text-sm text-gray-600">{alert.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                  </div>
                  <button 
                    onClick={() => handleQuickAction(`Acknowledge Alert ${alert.id}`)}
                    className="text-xs text-blue-600 hover:text-blue-800 ml-2">
                    Acknowledge
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upcoming Tasks */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Upcoming Tasks</h2>
            <button 
              onClick={() => handleQuickAction("View All Tasks")}
              className="text-sm text-blue-600 hover:text-blue-800">
              View All
            </button>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-3">
            {upcomingTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{task.task}</p>
                  <div className="flex items-center gap-4 mt-1">
                    <p className="text-sm text-gray-500">Due: {task.due}</p>
                    <span className={`px-2 py-1 text-xs rounded ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                    <p className="text-sm text-gray-500">Assigned to: {task.assignee}</p>
                  </div>
                </div>
                <button 
                  onClick={() => handleQuickAction(`Complete Task ${task.id}`)}
                  className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700">
                  Mark Done
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button 
            onClick={() => handleQuickAction("Schedule Emergency Service")}
            className="flex flex-col items-center gap-2 p-4 border border-red-200 rounded-lg hover:bg-red-50 text-red-600">
            <AlertTriangle className="w-6 h-6" />
            <span className="text-sm font-medium">Emergency Service</span>
          </button>
          
          <button 
            onClick={() => handleQuickAction("Add New Facility")}
            className="flex flex-col items-center gap-2 p-4 border border-blue-200 rounded-lg hover:bg-blue-50 text-blue-600">
            <Plus className="w-6 h-6" />
            <span className="text-sm font-medium">Add Facility</span>
          </button>
          
          <button 
            onClick={() => handleQuickAction("Schedule Maintenance")}
            className="flex flex-col items-center gap-2 p-4 border border-yellow-200 rounded-lg hover:bg-yellow-50 text-yellow-600">
            <Calendar className="w-6 h-6" />
            <span className="text-sm font-medium">Schedule Maintenance</span>
          </button>
          
          <button 
            onClick={() => handleQuickAction("Export Data")}
            className="flex flex-col items-center gap-2 p-4 border border-green-200 rounded-lg hover:bg-green-50 text-green-600">
            <BarChart3 className="w-6 h-6" />
            <span className="text-sm font-medium">Export Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default WSSoverview;
