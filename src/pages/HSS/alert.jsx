import React, { useState } from "react";
import { Bell, BellOff, Megaphone, Plus, X } from "lucide-react";

export function AlertsSystem() {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      title: "Fire Alert",
      type: "Fire",
      priority: "High",
      isActive: true,
      message: "A fire has been reported in Zone A. All personnel should evacuate immediately and proceed to the designated assembly points.",
      affectedAreas: ["Zone A", "Zone B"],
      createdAt: Date.now() - 300000, // 5 minutes ago
    },
    {
      id: 2,
      title: "Security Breach",
      type: "Security",
      priority: "Medium",
      isActive: false,
      message: "Unauthorized access detected in the main entrance. Security team has been notified.",
      affectedAreas: ["Main Entrance", "Lobby"],
      createdAt: Date.now() - 900000, // 15 minutes ago
    },
  ]);
  const [selectedAlert, setSelectedAlert] = useState(null);

  const toggleAlert = (id) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === id ? { ...alert, isActive: !alert.isActive } : alert
      )
    );
  };

  const broadcastAlert = (id) => {
    console.log("Broadcasting alert:", id);
    alert(`Alert ${id} has been broadcasted successfully!`);
  };

  const getPriorityColorClasses = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-800 border-red-300";
      case "Medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "Low":
        return "bg-green-100 text-green-800 border-green-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getTypeColorClasses = (type) => {
    switch (type) {
      case "Fire":
        return "bg-red-100 text-red-800 border-red-300";
      case "Security":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "Weather":
        return "bg-cyan-100 text-cyan-800 border-cyan-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const Button = ({ children, onClick, className = "", variant = "default", size = "md", disabled = false }) => {
    const baseClasses = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
    
    const variants = {
      default: "bg-slate-900 text-slate-50 hover:bg-slate-800",
      destructive: "bg-red-600 text-white hover:bg-red-700",
      outline: "border border-slate-300 bg-white hover:bg-slate-100",
      secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200"
    };

    const sizes = {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-4",
      lg: "h-12 px-6"
    };

    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      >
        {children}
      </button>
    );
  };

  const Badge = ({ children, variant = "default", className = "" }) => {
    const variants = {
      default: "bg-slate-900 text-slate-50",
      destructive: "bg-red-600 text-white",
      outline: "border border-slate-300 text-slate-700",
      secondary: "bg-slate-100 text-slate-900"
    };

    return (
      <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${variants[variant]} ${className}`}>
        {children}
      </span>
    );
  };

  return (
    <div className="space-y-6 p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-slate-900">Emergency Alerts System</h1>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Alert
          </Button>
        </div>
        
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span>{alerts.filter(a => a.isActive).length} Active Alerts</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
            <span>{alerts.filter(a => !a.isActive).length} Inactive Alerts</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Alert Management</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-4 border rounded-lg space-y-3 transition-all ${
                  alert.isActive 
                    ? "bg-red-50 border-red-200 shadow-md" 
                    : "bg-gray-50 border-gray-200"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-3">
                    {alert.isActive ? (
                      <Bell className="h-5 w-5 text-red-600" />
                    ) : (
                      <BellOff className="h-5 w-5 text-gray-400" />
                    )}
                    <div>
                      <h3 className="font-semibold text-lg text-slate-900">{alert.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className={getTypeColorClasses(alert.type)}>
                          {alert.type}
                        </Badge>
                        <Badge className={getPriorityColorClasses(alert.priority)}>
                          {alert.priority} Priority
                        </Badge>
                        <Badge variant={alert.isActive ? "default" : "secondary"}>
                          {alert.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  
                  <Button
                    size="sm"
                    variant={alert.isActive ? "destructive" : "default"}
                    onClick={() => toggleAlert(alert.id)}
                  >
                    {alert.isActive ? "Deactivate" : "Activate"}
                  </Button>
                </div>

                <p className="text-sm text-gray-700 leading-relaxed pl-8">
                  {alert.message}
                </p>

                <div className="grid gap-4 md:grid-cols-2 text-sm pl-8">
                  <div>
                    <span className="font-medium text-gray-600">Affected Areas:</span>
                    <div className="mt-1">
                      {alert.affectedAreas.map((area, index) => (
                        <Badge key={index} variant="outline" className="mr-1 mb-1">
                          {area}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Created:</span>
                    <p className="mt-1 text-gray-700">
                      {new Date(alert.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex space-x-2 pl-8">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedAlert(alert)}
                  >
                    View Details
                  </Button>
                  <Button size="sm" variant="outline">
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant={alert.isActive ? "default" : "outline"}
                    onClick={() => broadcastAlert(alert.id)}
                    disabled={!alert.isActive}
                  >
                    <Megaphone className="mr-1 h-3 w-3" />
                    Broadcast
                  </Button>
                </div>
              </div>
            ))}
            
            {alerts.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <Bell className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                <p>No alerts configured</p>
                <p className="text-sm">Create your first alert to get started</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Alert Details Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Alert Details - {selectedAlert.title}
              </h2>
              <button
                onClick={() => setSelectedAlert(null)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-semibold mb-3 text-gray-800">Alert Information</h4>
                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="font-medium text-gray-600">Type:</span>
                      <Badge className={`ml-2 ${getTypeColorClasses(selectedAlert.type)}`}>
                        {selectedAlert.type}
                      </Badge>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600">Priority:</span>
                      <Badge className={`ml-2 ${getPriorityColorClasses(selectedAlert.priority)}`}>
                        {selectedAlert.priority}
                      </Badge>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600">Status:</span>
                      <Badge className="ml-2" variant={selectedAlert.isActive ? "default" : "secondary"}>
                        {selectedAlert.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-3 text-gray-800">Distribution</h4>
                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="font-medium text-gray-600">Created:</span>
                      <p className="mt-1">{new Date(selectedAlert.createdAt).toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600">Affected Areas:</span>
                      <div className="mt-2">
                        {selectedAlert.affectedAreas.map((area, index) => (
                          <Badge key={index} variant="outline" className="mr-1 mb-1">
                            {area}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-gray-800">Message</h4>
                <div className="bg-gray-50 p-4 rounded-lg border">
                  <p className="text-sm leading-relaxed">
                    {selectedAlert.message}
                  </p>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t">
                <Button variant="outline">Edit Alert</Button>
                <Button 
                  onClick={() => broadcastAlert(selectedAlert.id)}
                  disabled={!selectedAlert.isActive}
                  variant={selectedAlert.isActive ? "default" : "secondary"}
                >
                  <Megaphone className="mr-2 h-4 w-4" />
                  Broadcast Alert
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AlertsSystem;