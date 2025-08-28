import React, { useState } from "react";
import {
  Shield,
  Search,
  Users,
  MapPin,
  Clock,
  Settings,
  Eye,
  Edit,
  FileText,
  RefreshCw,
} from "lucide-react";

// Enhanced UI Components
const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-300 ${className}`}>
    {children}
  </div>
);

const CardContent = ({ children, className = "" }) => (
  <div className={`p-6 pt-0 ${className}`}>{children}</div>
);

const Button = ({ children, className = "", variant = "primary", size = "md", onClick, disabled = false, loading = false }) => {
  const base = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const sizes = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
  };
  
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-sm",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-500",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-500",
  };
  
  return (
    <button 
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading && <RefreshCw className="w-4 h-4 mr-2 animate-spin" />}
      {children}
    </button>
  );
};

const Input = ({ className = "", error = false, ...props }) => (
  <input
    className={`w-full rounded-lg border px-3 py-2.5 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
      error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'
    } ${className}`}
    {...props}
  />
);

const Badge = ({ children, variant = "default", className = "" }) => {
  const variants = {
    default: "bg-gray-100 text-gray-800",
    success: "bg-green-100 text-green-800",
    warning: "bg-yellow-100 text-yellow-800",
    danger: "bg-red-100 text-red-800",
    info: "bg-blue-100 text-blue-800",
  };
  
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};

const Progress = ({ value, className = "", showLabel = true }) => (
  <div className={`w-full ${className}`}>
    <div className="flex justify-between items-center mb-1">
      {showLabel && <span className="text-sm text-gray-600">Progress</span>}
      {showLabel && <span className="text-sm font-medium text-gray-900">{value}%</span>}
    </div>
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div
        className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500"
        style={{ width: `${Math.min(value, 100)}%` }}
      />
    </div>
  </div>
);

const VaccinationComponent = ({ onNotification }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(false);

  const [programs] = useState([
    {
      id: 1,
      name: "COVID-19 Vaccination Drive",
      totalTargeted: 50000,
      completed: 47500,
      ageGroup: "All ages",
      status: "active",
      priority: "high",
      nextCampaign: "2024-12-01",
      type: "vaccination",
      location: "Citywide",
      coordinator: "Dr. Sarah Johnson",
      budget: 250000,
      completionRate: 95,
    },
    {
      id: 2,
      name: "Annual Flu Vaccination",
      totalTargeted: 35000,
      completed: 29750,
      ageGroup: "6+ months",
      status: "active",
      priority: "medium",
      nextCampaign: "2024-11-15",
      type: "vaccination",
      location: "Health Centers",
      coordinator: "Dr. Michael Chen",
      budget: 180000,
      completionRate: 85,
    },
    {
      id: 3,
      name: "Childhood Immunization Program",
      totalTargeted: 8500,
      completed: 7650,
      ageGroup: "0-18 years",
      status: "ongoing",
      priority: "high",
      nextCampaign: "Continuous",
      type: "vaccination",
      location: "Schools & Clinics",
      coordinator: "Dr. Lisa Rodriguez",
      budget: 120000,
      completionRate: 90,
    },
    {
      id: 4,
      name: "HPV Prevention Campaign",
      totalTargeted: 5200,
      completed: 3640,
      ageGroup: "11-26 years",
      status: "active",
      priority: "medium",
      nextCampaign: "2024-10-30",
      type: "vaccination",
      location: "High Schools",
      coordinator: "Dr. James Wilson",
      budget: 95000,
      completionRate: 70,
    },
  ]);

  const getStatusBadge = (status) => {
    const statusMap = {
      active: { variant: "success", label: "Active" },
      ongoing: { variant: "info", label: "Ongoing" },
      completed: { variant: "default", label: "Completed" },
      paused: { variant: "warning", label: "Paused" },
    };
    const config = statusMap[status] || statusMap.active;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const getPriorityBadge = (priority) => {
    const priorityMap = {
      high: { variant: "danger", label: "High Priority" },
      medium: { variant: "warning", label: "Medium Priority" },
      low: { variant: "default", label: "Low Priority" },
    };
    const config = priorityMap[priority] || priorityMap.medium;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const filteredPrograms = programs.filter(program => {
    const matchesSearch = program.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         program.coordinator.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === "all" || 
      (selectedFilter === "children" && program.ageGroup.includes("0-18")) ||
      (selectedFilter === "adults" && (program.ageGroup.includes("All ages") || program.ageGroup.includes("18+"))) ||
      (selectedFilter === "seniors" && program.ageGroup.includes("65+"));
    return matchesSearch && matchesFilter;
  });

  const handleRefresh = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    onNotification?.("Data refreshed successfully", "success");
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
              <Input 
                placeholder="Search programs or coordinators..." 
                className="pl-9" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select 
              className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[160px]"
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
            >
              <option value="all">All Age Groups</option>
              <option value="children">Children (0-18)</option>
              <option value="adults">Adults</option>
              <option value="seniors">Seniors (65+)</option>
            </select>
            <Button variant="outline" onClick={handleRefresh} loading={isLoading}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Program List */}
      <div className="space-y-4">
        {filteredPrograms.map((program) => (
          <Card key={program.id} className="hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{program.name}</h3>
                      <div className="flex items-center gap-2 mb-3">
                        {getStatusBadge(program.status)}
                        {getPriorityBadge(program.priority)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>{program.ageGroup}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{program.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>Next: {program.nextCampaign}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Settings className="w-4 h-4" />
                      <span>{program.coordinator}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium text-gray-900">
                        {program.completed.toLocaleString()} / {program.totalTargeted.toLocaleString()}
                      </span>
                    </div>
                    <Progress value={program.completionRate} showLabel={false} />
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>{program.completionRate}% Complete</span>
                      <span>Budget: ₱{program.budget.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 lg:w-auto w-full min-w-[140px]">
                  <Button size="sm" onClick={() => onNotification?.(`Viewing ₱{program.name}`, "info")}>
                    <Eye className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => onNotification?.(`Editing ₱{program.name}`, "info")}>
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => onNotification?.("Report generated", "success")}>
                    <FileText className="w-4 h-4 mr-2" />
                    Report
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default VaccinationComponent;
