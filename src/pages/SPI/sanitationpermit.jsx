import React, { useState, useMemo } from "react";
import {
  FileText,
  Search,
  Filter,
  Plus,
  Calendar,
  Building,
  CheckCircle,
  AlertCircle,
  Clock,
  XCircle,
  Eye,
  Download,
  Edit,
  Trash2,
  X,
  MapPin,
  Phone,
  Mail,
  Star,
} from "lucide-react";

// Simple UI Components with basic Tailwind classes
const Card = ({ children, className = "" }) => (
  <div className={`bg-white border border-gray-200 rounded-lg shadow-sm p-4 ${className}`}>
    {children}
  </div>
);

const Button = ({ children, className = "", variant = "default", size = "md", onClick, disabled = false }) => {
  let baseClasses = "inline-flex items-center justify-center rounded font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  if (disabled) {
    baseClasses += " opacity-50 cursor-not-allowed";
  }

  const sizeClasses = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  const variantClasses = {
    default: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-500",
    success: "bg-green-600 text-white hover:bg-green-700 focus:ring-green-500",
    danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
    ghost: "text-gray-600 hover:bg-gray-100 focus:ring-gray-500",
  };

  return (
    <button 
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

const Input = ({ className = "", ...props }) => (
  <input
    className={`w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${className}`}
    {...props}
  />
);

const Select = ({ children, className = "", ...props }) => (
  <select
    className={`w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${className}`}
    {...props}
  >
    {children}
  </select>
);

const Badge = ({ children, className = "" }) => (
  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${className}`}>
    {children}
  </span>
);

const Progress = ({ value, className = "" }) => (
  <div className={`w-full h-2 bg-gray-200 rounded overflow-hidden ${className}`}>
    <div
      className="h-full bg-blue-600 transition-all duration-300"
      style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
    />
  </div>
);

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-screen overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold text-gray-900">{title}</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
};

const Permits = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedPermit, setSelectedPermit] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isNewPermitModalOpen, setIsNewPermitModalOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [permits, setPermits] = useState([
    {
      id: "P-2024-001",
      business: "Main Street Restaurant",
      address: "123 Main St, Downtown",
      phone: "(555) 123-4567",
      email: "contact@mainstreetrest.com",
      type: "Food Service Permit",
      status: "Active",
      issueDate: "2024-01-15",
      expiryDate: "2024-12-15",
      lastInspection: "2024-08-10",
      nextInspection: "2024-11-10",
      compliance: 95,
      violations: 0,
      inspector: "John Martinez",
      notes: "Excellent compliance record. Well-maintained facility.",
    },
    {
      id: "P-2024-002",
      business: "Downtown Bakery",
      address: "456 Oak Ave, Central District",
      phone: "(555) 234-5678",
      email: "info@downtownbakery.com",
      type: "Food Handler Permit",
      status: "Renewal Required",
      issueDate: "2023-12-01",
      expiryDate: "2024-12-01",
      lastInspection: "2024-07-15",
      nextInspection: "2024-10-15",
      compliance: 88,
      violations: 2,
      inspector: "Sarah Chen",
      notes: "Minor temperature control issues. Follow-up required.",
    },
    {
      id: "P-2024-003",
      business: "City Mall Food Court",
      address: "789 Shopping Blvd, Mall Level 2",
      phone: "(555) 345-6789",
      email: "management@citymall.com",
      type: "Commercial Kitchen",
      status: "Under Review",
      issueDate: "2024-08-01",
      expiryDate: "2025-08-01",
      lastInspection: "2024-08-05",
      nextInspection: "2024-11-05",
      compliance: 92,
      violations: 1,
      inspector: "Mike Rodriguez",
      notes: "New establishment. Initial inspection pending final documentation.",
    },
    {
      id: "P-2024-004",
      business: "Sunset Diner",
      address: "321 Sunset Blvd, West Side",
      phone: "(555) 456-7890",
      email: "manager@sunsetdiner.com",
      type: "Food Service Permit",
      status: "Suspended",
      issueDate: "2024-03-10",
      expiryDate: "2025-03-10",
      lastInspection: "2024-08-20",
      nextInspection: "TBD",
      compliance: 65,
      violations: 5,
      inspector: "Lisa Thompson",
      notes: "Multiple critical violations. Reinspection required before reopening.",
    },
  ]);

  const [newPermit, setNewPermit] = useState({
    business: "",
    address: "",
    phone: "",
    email: "",
    type: "Food Service Permit",
  });

  const filteredPermits = useMemo(() => {
    return permits.filter(permit => {
      const matchesSearch = permit.business.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           permit.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "all" || permit.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [permits, searchTerm, statusFilter]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "Renewal Required":
        return "bg-yellow-100 text-yellow-800";
      case "Under Review":
        return "bg-blue-100 text-blue-800";
      case "Suspended":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getComplianceColor = (compliance) => {
    if (compliance >= 90) return "text-green-600";
    if (compliance >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  const handleViewDetails = (permit) => {
    setSelectedPermit(permit);
    setIsDetailModalOpen(true);
  };

  const handleScheduleInspection = (permit) => {
    setSelectedPermit(permit);
    setIsScheduleModalOpen(true);
  };

  const handleRenewPermit = (permitId) => {
    setPermits(prev => prev.map(permit => 
      permit.id === permitId 
        ? { ...permit, status: "Active", expiryDate: "2025-12-15" }
        : permit
    ));
    alert(`Permit ${permitId} renewed successfully!`);
  };

  const handleDeletePermit = (permitId) => {
    if (window.confirm("Are you sure you want to delete this permit?")) {
      setPermits(prev => prev.filter(permit => permit.id !== permitId));
      alert("Permit deleted successfully!");
    }
  };

  const handleCreatePermit = () => {
    if (!newPermit.business || !newPermit.address) {
      alert("Please fill in required fields (Business name and Address)");
      return;
    }

    const permit = {
      id: `P-2024-${String(permits.length + 1).padStart(3, '0')}`,
      ...newPermit,
      status: "Under Review",
      issueDate: new Date().toISOString().split('T')[0],
      expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      lastInspection: "Pending",
      nextInspection: "TBD",
      compliance: 0,
      violations: 0,
      inspector: "Pending Assignment",
      notes: "New permit application under review.",
    };

    setPermits(prev => [...prev, permit]);
    setNewPermit({ business: "", address: "", phone: "", email: "", type: "Food Service Permit" });
    setIsNewPermitModalOpen(false);
    alert("New permit created successfully!");
  };

  const handleScheduleInspectionSubmit = (date) => {
    setPermits(prev => prev.map(permit => 
      permit.id === selectedPermit.id 
        ? { ...permit, nextInspection: date }
        : permit
    ));
    setIsScheduleModalOpen(false);
    alert(`Inspection scheduled for ${selectedPermit.business} on ${date}`);
  };

  const inspectionStats = [
    { 
      label: "Scheduled", 
      count: filteredPermits.filter(p => p.nextInspection !== "TBD" && p.nextInspection !== "Pending").length, 
      icon: Calendar, 
      color: "text-blue-600" 
    },
    { 
      label: "Active Permits", 
      count: filteredPermits.filter(p => p.status === "Active").length, 
      icon: CheckCircle, 
      color: "text-green-600" 
    },
    { 
      label: "Need Renewal", 
      count: filteredPermits.filter(p => p.status === "Renewal Required").length, 
      icon: AlertCircle, 
      color: "text-yellow-600" 
    },
    { 
      label: "Suspended", 
      count: filteredPermits.filter(p => p.status === "Suspended").length, 
      icon: XCircle, 
      color: "text-red-600" 
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Sanitation Permits & Inspections</h1>
            <p className="text-gray-600 mt-1">Comprehensive permit management and inspection tracking system</p>
          </div>
          <Button size="lg" onClick={() => setIsNewPermitModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Issue New Permit
          </Button>
        </div>

        {/* Search and Filters */}
        <Card>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
              <Input 
                placeholder="Search permits by business name or permit ID..." 
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              className="md:w-48"
            >
              <option value="all">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Renewal Required">Renewal Required</option>
              <option value="Under Review">Under Review</option>
              <option value="Suspended">Suspended</option>
            </Select>
          </div>
        </Card>

        {/* Statistics Overview */}
        <Card>
          <div className="mb-4">
            <h2 className="text-xl font-bold text-gray-900">Dashboard Overview</h2>
            <p className="text-gray-600 text-sm mt-1">Real-time statistics for permit and inspection management</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {inspectionStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <Icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
                  <div className="text-2xl font-bold text-gray-900">{stat.count}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Results Summary */}
        <div className="flex items-center justify-between">
          <p className="text-gray-600">
            Showing {filteredPermits.length} of {permits.length} permits
          </p>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
        </div>

        {/* Permits List */}
        <div className="space-y-4">
          {filteredPermits.length === 0 ? (
            <Card>
              <div className="text-center py-12">
                <FileText className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No permits found</h3>
                <p className="text-gray-600">Try adjusting your search criteria or create a new permit.</p>
              </div>
            </Card>
          ) : (
            filteredPermits.map((permit) => (
              <Card key={permit.id} className="hover:shadow-md transition-shadow">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  {/* Business Info */}
                  <div className="lg:col-span-3">
                    <div className="flex items-start space-x-3">
                      <Building className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-bold text-gray-900">{permit.business}</h3>
                        <p className="text-sm text-gray-500">{permit.id}</p>
                        <div className="flex items-center mt-1 text-xs text-gray-500">
                          <MapPin className="w-3 h-3 mr-1" />
                          {permit.address}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Permit Type & Status */}
                  <div className="lg:col-span-2">
                    <p className="text-sm font-semibold text-gray-900 mb-1">{permit.type}</p>
                    <Badge className={getStatusColor(permit.status)}>
                      {permit.status}
                    </Badge>
                  </div>

                  {/* Important Dates */}
                  <div className="lg:col-span-2">
                    <div className="space-y-1">
                      <div className="flex items-center text-xs text-gray-600">
                        <Calendar className="w-3 h-3 mr-1" />
                        Expires: {permit.expiryDate}
                      </div>
                      <div className="flex items-center text-xs text-gray-600">
                        <Clock className="w-3 h-3 mr-1" />
                        Next: {permit.nextInspection}
                      </div>
                    </div>
                  </div>

                  {/* Compliance Score */}
                  <div className="lg:col-span-2">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-semibold text-gray-900">Compliance</span>
                        <span className={`text-sm font-bold ${getComplianceColor(permit.compliance)}`}>
                          {permit.compliance}%
                        </span>
                      </div>
                      <Progress value={permit.compliance} />
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">{permit.violations} violations</span>
                        <div className="flex">
                          {[1,2,3,4,5].map(star => (
                            <Star 
                              key={star} 
                              className={`w-3 h-3 ${permit.compliance >= star * 20 ? 'text-yellow-400' : 'text-gray-300'}`}
                              fill={permit.compliance >= star * 20 ? 'currentColor' : 'none'}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="lg:col-span-3 flex flex-wrap gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleViewDetails(permit)}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleScheduleInspection(permit)}
                      disabled={permit.status === "Suspended"}
                    >
                      <Calendar className="w-4 h-4 mr-1" />
                      Schedule
                    </Button>
                    {permit.status === "Renewal Required" && (
                      <Button 
                        size="sm" 
                        variant="success"
                        onClick={() => handleRenewPermit(permit.id)}
                      >
                        Renew
                      </Button>
                    )}
                    <Button 
                      size="sm" 
                      variant="danger"
                      onClick={() => handleDeletePermit(permit.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>

        {/* Permit Details Modal */}
        <Modal
          isOpen={isDetailModalOpen}
          onClose={() => setIsDetailModalOpen(false)}
          title={`Permit Details - ${selectedPermit?.business}`}
        >
          {selectedPermit && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Business Information</h3>
                  <div className="space-y-2 text-sm">
                    <div><strong>Business:</strong> {selectedPermit.business}</div>
                    <div><strong>Permit ID:</strong> {selectedPermit.id}</div>
                    <div><strong>Type:</strong> {selectedPermit.type}</div>
                    <div className="flex items-center">
                      <strong>Status:</strong> 
                      <Badge className={`ml-2 ${getStatusColor(selectedPermit.status)}`}>
                        {selectedPermit.status}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Contact Information</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                      {selectedPermit.address}
                    </div>
                    <div className="flex items-center">
                      <Phone className="w-4 h-4 mr-2 text-gray-400" />
                      {selectedPermit.phone}
                    </div>
                    <div className="flex items-center">
                      <Mail className="w-4 h-4 mr-2 text-gray-400" />
                      {selectedPermit.email}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Inspection & Compliance</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm space-y-2">
                      <div><strong>Issue Date:</strong> {selectedPermit.issueDate}</div>
                      <div><strong>Expiry Date:</strong> {selectedPermit.expiryDate}</div>
                      <div><strong>Last Inspection:</strong> {selectedPermit.lastInspection}</div>
                      <div><strong>Next Inspection:</strong> {selectedPermit.nextInspection}</div>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm space-y-2">
                      <div><strong>Inspector:</strong> {selectedPermit.inspector}</div>
                      <div>
                        <strong>Compliance Score:</strong> 
                        <span className={`font-bold ml-1 ${getComplianceColor(selectedPermit.compliance)}`}>
                          {selectedPermit.compliance}%
                        </span>
                      </div>
                      <div><strong>Violations:</strong> {selectedPermit.violations}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Inspector Notes</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-700">{selectedPermit.notes}</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t">
                <Button variant="outline" className="flex-1">
                  <Download className="w-4 h-4 mr-2" />
                  Download Report
                </Button>
                <Button variant="outline" className="flex-1">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Permit
                </Button>
              </div>
            </div>
          )}
        </Modal>

        {/* New Permit Modal */}
        <Modal
          isOpen={isNewPermitModalOpen}
          onClose={() => setIsNewPermitModalOpen(false)}
          title="Issue New Permit"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Business Name *</label>
              <Input
                value={newPermit.business}
                onChange={(e) => setNewPermit(prev => ({ ...prev, business: e.target.value }))}
                placeholder="Enter business name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Address *</label>
              <Input
                value={newPermit.address}
                onChange={(e) => setNewPermit(prev => ({ ...prev, address: e.target.value }))}
                placeholder="Enter business address"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Phone</label>
                <Input
                  value={newPermit.phone}
                  onChange={(e) => setNewPermit(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="+63 912 345 6789"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Email</label>
                <Input
                  type="email"
                  value={newPermit.email}
                  onChange={(e) => setNewPermit(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="contact@business.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Permit Type</label>
              <Select
                value={newPermit.type}
                onChange={(e) => setNewPermit(prev => ({ ...prev, type: e.target.value }))}
              >
                <option value="Food Service Permit">Food Service Permit</option>
                <option value="Food Handler Permit">Food Handler Permit</option>
                <option value="Commercial Kitchen">Commercial Kitchen</option>
                <option value="Catering Permit">Catering Permit</option>
                <option value="Mobile Food Vendor">Mobile Food Vendor</option>
              </Select>
            </div>

            <div className="flex gap-3 pt-6 border-t">
              <Button variant="outline" className="flex-1" onClick={() => setIsNewPermitModalOpen(false)}>
                Cancel
              </Button>
              <Button className="flex-1" onClick={handleCreatePermit}>
                <Plus className="w-4 h-4 mr-2" />
                Create Permit
              </Button>
            </div>
          </div>
        </Modal>

        {/* Schedule Inspection Modal */}
        <Modal
          isOpen={isScheduleModalOpen}
          onClose={() => setIsScheduleModalOpen(false)}
          title={`Schedule Inspection - ${selectedPermit?.business}`}
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Inspection Date</label>
              <Input
                type="date"
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => {
                  if (e.target.value) {
                    handleScheduleInspectionSubmit(e.target.value);
                  }
                }}
              />
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <div className="flex items-center mb-2">
                <AlertCircle className="w-5 h-5 text-blue-600 mr-2" />
                <span className="font-semibold text-blue-900">Inspection Guidelines</span>
              </div>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Inspections must be scheduled at least 48 hours in advance</li>
                <li>• Business will be notified via email and phone</li>
                <li>• Standard inspection takes 2-3 hours</li>
              </ul>
            </div>

            <div className="flex gap-3 pt-4">
              <Button variant="outline" className="flex-1" onClick={() => setIsScheduleModalOpen(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default Permits;