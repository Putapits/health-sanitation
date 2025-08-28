import React, { useState } from 'react';
import {
  Activity,
  Search,
  Filter,
  Plus,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Eye,
  Bell,
  MapPin,
  Calendar,
  Users,
  BarChart3
} from 'lucide-react';

// UI Components
const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-lg border border-gray-200 shadow-sm ${className}`}>
    {children}
  </div>
);

const CardHeader = ({ children }) => (
  <div className="px-6 py-4 border-b border-gray-200">
    {children}
  </div>
);

const CardTitle = ({ children, className = '' }) => (
  <h3 className={`text-lg font-semibold text-gray-900 ${className}`}>
    {children}
  </h3>
);

const CardDescription = ({ children }) => (
  <p className="text-sm text-gray-600 mt-1">
    {children}
  </p>
);

const CardContent = ({ children, className = '' }) => (
  <div className={`px-6 py-4 ${className}`}>
    {children}
  </div>
);

const Button = ({ 
  children, 
  variant = 'default', 
  size = 'default', 
  className = '',
  onClick
}) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
  
  const variants = {
    default: 'bg-blue-600 text-white hover:bg-blue-700',
    outline: 'border border-gray-300 bg-white hover:bg-gray-50',
    destructive: 'bg-red-600 text-white hover:bg-red-700'
  };
  
  const sizes = {
    default: 'h-10 py-2 px-4',
    sm: 'h-8 px-3 text-sm'
  };
  
  return (
    <button 
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

const Input = ({ placeholder, className = '' }) => (
  <input
    type="text"
    placeholder={placeholder}
    className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
  />
);

const Badge = ({ children, className = '' }) => (
  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}>
    {children}
  </span>
);

const Progress = ({ value, className = '' }) => (
  <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${className}`}>
    <div 
      className="h-full bg-blue-600 transition-all duration-300 ease-in-out"
      style={{ width: `${value}%` }}
    />
  </div>
);

const Surveillance = () => {
  const healthAlerts = [
    {
      id: 'HA-2024-001',
      type: 'Disease Outbreak',
      disease: 'Influenza A',
      location: 'Downtown District',
      severity: 'High',
      cases: 47,
      status: 'Active',
      reportedDate: '2024-08-20',
      lastUpdate: '2024-08-22'
    },
    {
      id: 'HA-2024-002',
      type: 'Food Poisoning',
      disease: 'Salmonella',
      location: 'West Side Restaurant',
      severity: 'Medium',
      cases: 12,
      status: 'Under Investigation',
      reportedDate: '2024-08-18',
      lastUpdate: '2024-08-21'
    },
    {
      id: 'HA-2024-003',
      type: 'Water Contamination',
      disease: 'E. coli',
      location: 'North Residential',
      severity: 'High',
      cases: 23,
      status: 'Contained',
      reportedDate: '2024-08-15',
      lastUpdate: '2024-08-20'
    }
  ];

  const surveillanceMetrics = [
    {
      category: 'Respiratory Diseases',
      thisWeek: 156,
      lastWeek: 142,
      trend: 'up',
      percentage: 10
    },
    {
      category: 'Gastrointestinal',
      thisWeek: 89,
      lastWeek: 103,
      trend: 'down',
      percentage: 14
    },
    {
      category: 'Vector-borne',
      thisWeek: 23,
      lastWeek: 19,
      trend: 'up',
      percentage: 21
    },
    {
      category: 'Vaccine-preventable',
      thisWeek: 8,
      lastWeek: 12,
      trend: 'down',
      percentage: 33
    }
  ];

  const monitoringSites = [
    {
      name: 'Central Hospital',
      type: 'Hospital',
      reports: 45,
      lastReport: '2024-08-22',
      status: 'Active'
    },
    {
      name: 'Community Health Center',
      type: 'Clinic',
      reports: 23,
      lastReport: '2024-08-21',
      status: 'Active'
    },
    {
      name: 'School District Health Office',
      type: 'Educational',
      reports: 18,
      lastReport: '2024-08-20',
      status: 'Active'
    },
    {
      name: 'Environmental Lab',
      type: 'Laboratory',
      reports: 67,
      lastReport: '2024-08-22',
      status: 'Active'
    }
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-red-100 text-red-800';
      case 'Under Investigation':
        return 'bg-yellow-100 text-yellow-800';
      case 'Contained':
        return 'bg-green-100 text-green-800';
      case 'Resolved':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTrendIcon = (trend) => {
    return trend === 'up' ? TrendingUp : TrendingDown;
  };

  const getTrendColor = (trend) => {
    return trend === 'up' ? 'text-red-600' : 'text-green-600';
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Health Surveillance System</h1>
            <p className="text-gray-600">Monitor disease patterns and health threats</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Bell className="w-4 h-4 mr-2" />
              Create Alert
            </Button>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Report
            </Button>
          </div>
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                <Input placeholder="Search alerts, diseases, or locations..." className="pl-9" />
              </div>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filter by Severity
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
              <AlertTriangle className="w-4 h-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-gray-500">3 high severity</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Cases</CardTitle>
              <Users className="w-4 h-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">276</div>
              <p className="text-xs text-gray-500">This week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monitoring Sites</CardTitle>
              <Eye className="w-4 h-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-gray-500">All active</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Response Time</CardTitle>
              <Activity className="w-4 h-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4.2h</div>
              <p className="text-xs text-gray-500">Average response</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-red-600" />
              Active Health Alerts
            </CardTitle>
            <CardDescription>Current disease outbreaks and health incidents requiring attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {healthAlerts.map((alert) => (
                <div key={alert.id} className="border rounded-lg p-4">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                    <div className="lg:col-span-3">
                      <div className="space-y-1">
                        <h3 className="font-semibold text-gray-900">{alert.disease}</h3>
                        <p className="text-sm text-gray-600">{alert.type}</p>
                        <p className="text-xs text-gray-500 flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {alert.location}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-2">
                      <div className="space-y-2">
                        <Badge className={getSeverityColor(alert.severity)}>
                          {alert.severity}
                        </Badge>
                        <Badge className={getStatusColor(alert.status)}>
                          {alert.status}
                        </Badge>
                      </div>
                    </div>

                    <div className="lg:col-span-2">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">{alert.cases}</div>
                        <p className="text-sm text-gray-500">Cases</p>
                      </div>
                    </div>

                    <div className="lg:col-span-2">
                      <div className="space-y-1">
                        <p className="text-xs text-gray-500">
                          Reported: {alert.reportedDate}
                        </p>
                        <p className="text-xs text-gray-500">
                          Updated: {alert.lastUpdate}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-3">
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          View Details
                        </Button>
                        <Button size="sm" variant="outline">
                          Update Status
                        </Button>
                        <Button size="sm">
                          Respond
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-blue-600" />
              Disease Surveillance Trends
            </CardTitle>
            <CardDescription>Weekly comparison of reported cases by disease category</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {surveillanceMetrics.map((metric, index) => {
                const TrendIcon = getTrendIcon(metric.trend);
                return (
                  <div key={index} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-gray-900">{metric.category}</h4>
                      <TrendIcon className={`w-4 h-4 ${getTrendColor(metric.trend)}`} />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">This Week</span>
                        <span className="text-lg font-bold">{metric.thisWeek}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Last Week</span>
                        <span className="text-sm">{metric.lastWeek}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className={`text-sm font-medium ${getTrendColor(metric.trend)}`}>
                        {metric.trend === 'up' ? '+' : '-'}{metric.percentage}%
                      </span>
                      <span className="text-xs text-gray-500">
                        vs last week
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Eye className="w-5 h-5 mr-2 text-green-600" />
              Monitoring Sites
            </CardTitle>
            <CardDescription>Healthcare facilities and labs contributing surveillance data</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {monitoringSites.map((site, index) => (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-gray-900">{site.name}</h4>
                        <Badge className={getStatusColor(site.status)}>
                          {site.status}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <p className="text-sm text-gray-600">{site.type}</p>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-500">Reports</span>
                          <span className="text-sm font-medium">{site.reports}</span>
                        </div>
                        <p className="text-xs text-gray-500">
                          Last report: {site.lastReport}
                        </p>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          View Data
                        </Button>
                        <Button size="sm" className="flex-1">
                          Contact
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="w-5 h-5 mr-2 text-yellow-600" />
                Early Warning Indicators
              </CardTitle>
              <CardDescription>Threshold monitoring for potential outbreaks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">Fever Cases (Hospital)</span>
                    <span className="text-sm font-medium">78%</span>
                  </div>
                  <Progress value={78} className="h-2" />
                  <p className="text-xs text-gray-500">Threshold: 80%</p>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">Respiratory Symptoms</span>
                    <span className="text-sm font-medium">65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                  <p className="text-xs text-gray-500">Threshold: 75%</p>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">School Absenteeism</span>
                    <span className="text-sm font-medium">92%</span>
                  </div>
                  <Progress value={92} className="h-2" />
                  <p className="text-xs text-red-600">Threshold exceeded!</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-blue-600" />
                Response Activities
              </CardTitle>
              <CardDescription>Recent surveillance and response actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Emergency response team deployed</p>
                    <p className="text-xs text-gray-500">Downtown flu outbreak - 2 hours ago</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-yellow-600 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Contact tracing initiated</p>
                    <p className="text-xs text-gray-500">Food poisoning investigation - 4 hours ago</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Water contamination resolved</p>
                    <p className="text-xs text-gray-500">North residential area - 1 day ago</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Surveillance alert issued</p>
                    <p className="text-xs text-gray-500">Vector activity increase - 2 days ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Surveillance;