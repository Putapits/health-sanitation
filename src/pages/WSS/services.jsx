import React, { useState } from "react";
import {
  Calendar,
  Search,
  Filter,
  Plus,
  MapPin,
  User,
  FileText,
  Clock,
  CheckCircle,
  AlertTriangle,
  X,
  Edit,
  Phone,
  Mail,
  Save,
  Download,
  Eye
} from "lucide-react";

const SepticServices = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [serviceTypeFilter, setServiceTypeFilter] = useState("All");
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [newService, setNewService] = useState({
    property: "",
    serviceType: "",
    date: "",
    inspector: "",
    priority: "Medium",
    notes: ""
  });
  const [updateData, setUpdateData] = useState({});

  const [services, setServices] = useState([
    {
      id: "SS-2024-001",
      property: "123 Maple Street",
      serviceType: "Routine Inspection",
      status: "Scheduled",
      date: "2024-09-15",
      inspector: "John Smith",
      findings: "Pending",
      priority: "Medium",
      customerName: "Robert Johnson",
      customerPhone: "+1-555-0101",
      customerEmail: "robert.j@email.com",
      notes: "Annual inspection required",
      completionDate: null,
      cost: "$150"
    },
    {
      id: "SS-2024-002",
      property: "456 Oak Avenue",
      serviceType: "Pumping Service",
      status: "Completed",
      date: "2024-08-18",
      inspector: "Sarah Johnson",
      findings: "Good Condition - System functioning normally",
      priority: "Low",
      customerName: "Mary Wilson",
      customerPhone: "+1-555-0102",
      customerEmail: "mary.w@email.com",
      notes: "Tank was 75% full",
      completionDate: "2024-08-18",
      cost: "$250"
    },
    {
      id: "SS-2024-003",
      property: "789 Pine Road",
      serviceType: "Repair Required",
      status: "In Progress",
      date: "2024-08-22",
      inspector: "Mike Davis",
      findings: "Leakage Detected - Outlet pipe needs replacement",
      priority: "High",
      customerName: "David Brown",
      customerPhone: "+1-555-0103",
      customerEmail: "david.b@email.com",
      notes: "Emergency repair needed",
      completionDate: null,
      cost: "$450"
    },
    {
      id: "SS-2024-004",
      property: "321 Elm Street",
      serviceType: "Installation",
      status: "Scheduled",
      date: "2024-09-25",
      inspector: "Lisa Anderson",
      findings: "Pending",
      priority: "High",
      customerName: "Jennifer Davis",
      customerPhone: "+1-555-0104",
      customerEmail: "jennifer.d@email.com",
      notes: "New construction - 3 bedroom house",
      completionDate: null,
      cost: "$2,500"
    }
  ]);

  const serviceTypes = [
    "Routine Inspection",
    "Pumping Service",
    "Repair Required",
    "Installation",
    "Emergency Service",
    "Maintenance",
    "System Upgrade"
  ];

  const inspectors = [
    "John Smith",
    "Sarah Johnson",
    "Mike Davis",
    "Lisa Anderson",
    "Tom Wilson",
    "Rachel Brown"
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "In Progress":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Scheduled":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      case "On Hold":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "text-red-600 bg-red-100";
      case "Medium":
        return "text-yellow-600 bg-yellow-100";
      case "Low":
        return "text-green-600 bg-green-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const filteredServices = services.filter(service => {
    const matchesSearch = 
      service.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.serviceType.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "All" || service.status === statusFilter;
    const matchesServiceType = serviceTypeFilter === "All" || service.serviceType === serviceTypeFilter;
    
    return matchesSearch && matchesStatus && matchesServiceType;
  });

  const handleScheduleService = () => {
    if (newService.property && newService.serviceType && newService.date && newService.inspector) {
      const service = {
        ...newService,
        id: `SS-2024-${String(services.length + 1).padStart(3, '0')}`,
        status: "Scheduled",
        findings: "Pending",
        customerName: "New Customer",
        customerPhone: "N/A",
        customerEmail: "N/A",
        completionDate: null,
        cost: "TBD"
      };
      
      setServices([...services, service]);
      setNewService({
        property: "",
        serviceType: "",
        date: "",
        inspector: "",
        priority: "Medium",
        notes: ""
      });
      setShowScheduleModal(false);
      alert("Service scheduled successfully!");
    } else {
      alert("Please fill in all required fields");
    }
  };

  const handleUpdateService = () => {
    if (selectedService && updateData) {
      setServices(services.map(service =>
        service.id === selectedService.id ? { ...service, ...updateData } : service
      ));
      setShowUpdateModal(false);
      setSelectedService(null);
      setUpdateData({});
      alert("Service updated successfully!");
    }
  };

  const handleCompleteService = (serviceId) => {
    setServices(services.map(service =>
      service.id === serviceId 
        ? { ...service, status: "Completed", completionDate: new Date().toISOString().split('T')[0] }
        : service
    ));
    alert("Service marked as completed!");
  };

  const handleCancelService = (serviceId) => {
    if (window.confirm("Are you sure you want to cancel this service?")) {
      setServices(services.map(service =>
        service.id === serviceId ? { ...service, status: "Cancelled" } : service
      ));
      alert("Service cancelled!");
    }
  };

  const handleViewReport = (service) => {
    setSelectedService(service);
    setShowReportModal(true);
  };

  const handleEditService = (service) => {
    setSelectedService(service);
    setUpdateData({
      status: service.status,
      findings: service.findings,
      notes: service.notes,
      priority: service.priority
    });
    setShowUpdateModal(true);
  };

  const handleDownloadReport = (service) => {
    alert(`Downloading report for ${service.id}`);
  };

  const handleContactCustomer = (service, method) => {
    if (method === "phone") {
      alert(`Calling customer: ${service.customerPhone}`);
    } else {
      alert(`Sending email to: ${service.customerEmail}`);
    }
  };

  return (
    <div className="space-y-6 p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Septic Services</h1>
          <p className="text-gray-600">Manage septic system inspections, maintenance, and repairs</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => alert("Exporting services data...")}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Download className="w-4 h-4" />
            Export Data
          </button>
          <button 
            onClick={() => setShowScheduleModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Plus className="w-4 h-4" />
            Schedule Service
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg p-6 shadow">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
            <input 
              placeholder="Search by property, customer, ID, or service type..." 
              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="All">All Statuses</option>
              <option value="Scheduled">Scheduled</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
              <option value="On Hold">On Hold</option>
            </select>
            <select 
              value={serviceTypeFilter} 
              onChange={(e) => setServiceTypeFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="All">All Service Types</option>
              {serviceTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-600">Total Services</div>
            <Calendar className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{services.length}</div>
          <p className="text-xs text-gray-500">This month</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-600">Completed</div>
            <CheckCircle className="w-4 h-4 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {services.filter(s => s.status === "Completed").length}
          </div>
          <p className="text-xs text-gray-500">
            {Math.round((services.filter(s => s.status === "Completed").length / services.length) * 100)}% completion rate
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-600">In Progress</div>
            <Clock className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {services.filter(s => s.status === "In Progress").length}
          </div>
          <p className="text-xs text-gray-500">Active services</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-600">High Priority</div>
            <AlertTriangle className="w-4 h-4 text-red-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {services.filter(s => s.priority === "High").length}
          </div>
          <p className="text-xs text-gray-500">Urgent services</p>
        </div>
      </div>

      {/* Services List */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Services Overview</h2>
          <p className="text-gray-600">Showing {filteredServices.length} of {services.length} services</p>
        </div>
        <div className="p-6 space-y-4">
          {filteredServices.map((service) => (
                      <div 
              key={service.id} 
              className="border rounded-lg p-4 hover:shadow-md transition bg-gray-50"
            >
              {/* Service Header */}
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900">{service.property}</h3>
                  <p className="text-sm text-gray-600">{service.customerName}</p>
                </div>
                <span
                  className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(service.status)}`}
                >
                  {service.status}
                </span>
              </div>

              {/* Service Info */}
              <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-700">
                <p><strong>Service ID:</strong> {service.id}</p>
                <p><strong>Service Type:</strong> {service.serviceType}</p>
                <p><strong>Date:</strong> {service.date}</p>
                <p><strong>Inspector:</strong> {service.inspector}</p>
                <p><strong>Priority:</strong> 
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs ${getPriorityColor(service.priority)}`}>
                    {service.priority}
                  </span>
                </p>
                <p><strong>Cost:</strong> {service.cost}</p>
              </div>

              {/* Notes / Findings */}
              <div className="mt-3 text-sm">
                <p><strong>Findings:</strong> {service.findings}</p>
                <p><strong>Notes:</strong> {service.notes}</p>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  onClick={() => handleEditService(service)}
                  className="flex items-center gap-1 px-3 py-1 border rounded-md text-sm hover:bg-gray-100"
                >
                  <Edit className="w-4 h-4" /> Edit
                </button>
                {service.status !== "Completed" && (
                  <button
                    onClick={() => handleCompleteService(service.id)}
                    className="flex items-center gap-1 px-3 py-1 bg-green-600 text-white rounded-md text-sm hover:bg-green-700"
                  >
                    <CheckCircle className="w-4 h-4" /> Complete
                  </button>
                )}
                {service.status !== "Cancelled" && (
                  <button
                    onClick={() => handleCancelService(service.id)}
                    className="flex items-center gap-1 px-3 py-1 bg-red-600 text-white rounded-md text-sm hover:bg-red-700"
                  >
                    <X className="w-4 h-4" /> Cancel
                  </button>
                )}
                <button
                  onClick={() => handleViewReport(service)}
                  className="flex items-center gap-1 px-3 py-1 border rounded-md text-sm hover:bg-gray-100"
                >
                  <FileText className="w-4 h-4" /> View Report
                </button>
                <button
                  onClick={() => handleDownloadReport(service)}
                  className="flex items-center gap-1 px-3 py-1 border rounded-md text-sm hover:bg-gray-100"
                >
                  <Download className="w-4 h-4" /> Download
                </button>
                <button
                  onClick={() => handleContactCustomer(service, "phone")}
                  className="flex items-center gap-1 px-3 py-1 border rounded-md text-sm hover:bg-gray-100"
                >
                  <Phone className="w-4 h-4" /> Call
                </button>
                <button
                  onClick={() => handleContactCustomer(service, "email")}
                  className="flex items-center gap-1 px-3 py-1 border rounded-md text-sm hover:bg-gray-100"
                >
                  <Mail className="w-4 h-4" /> Email
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================== MODALS ================== */}

      {/* Schedule Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Schedule New Service</h2>
              <button onClick={() => setShowScheduleModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3">
              <input
                placeholder="Property"
                className="w-full border rounded px-3 py-2"
                value={newService.property}
                onChange={(e) => setNewService({ ...newService, property: e.target.value })}
              />
              <select
                className="w-full border rounded px-3 py-2"
                value={newService.serviceType}
                onChange={(e) => setNewService({ ...newService, serviceType: e.target.value })}
              >
                <option value="">Select Service Type</option>
                {serviceTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <input
                type="date"
                className="w-full border rounded px-3 py-2"
                value={newService.date}
                onChange={(e) => setNewService({ ...newService, date: e.target.value })}
              />
              <select
                className="w-full border rounded px-3 py-2"
                value={newService.inspector}
                onChange={(e) => setNewService({ ...newService, inspector: e.target.value })}
              >
                <option value="">Select Inspector</option>
                {inspectors.map(i => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </select>
              <textarea
                placeholder="Notes"
                className="w-full border rounded px-3 py-2"
                value={newService.notes}
                onChange={(e) => setNewService({ ...newService, notes: e.target.value })}
              />
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={() => setShowScheduleModal(false)}
                className="px-4 py-2 border rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={handleScheduleService}
                className="px-4 py-2 bg-blue-600 text-white rounded-md"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Update Modal */}
      {showUpdateModal && selectedService && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Update Service</h2>
              <button onClick={() => setShowUpdateModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3">
              <select
                className="w-full border rounded px-3 py-2"
                value={updateData.status}
                onChange={(e) => setUpdateData({ ...updateData, status: e.target.value })}
              >
                <option value="Scheduled">Scheduled</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
                <option value="On Hold">On Hold</option>
              </select>
              <textarea
                className="w-full border rounded px-3 py-2"
                value={updateData.findings}
                onChange={(e) => setUpdateData({ ...updateData, findings: e.target.value })}
                placeholder="Findings"
              />
              <textarea
                className="w-full border rounded px-3 py-2"
                value={updateData.notes}
                onChange={(e) => setUpdateData({ ...updateData, notes: e.target.value })}
                placeholder="Notes"
              />
              <select
                className="w-full border rounded px-3 py-2"
                value={updateData.priority}
                onChange={(e) => setUpdateData({ ...updateData, priority: e.target.value })}
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={() => setShowUpdateModal(false)}
                className="px-4 py-2 border rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateService}
                className="px-4 py-2 bg-blue-600 text-white rounded-md"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {showReportModal && selectedService && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Service Report</h2>
              <button onClick={() => setShowReportModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <p><strong>Service ID:</strong> {selectedService.id}</p>
              <p><strong>Property:</strong> {selectedService.property}</p>
              <p><strong>Customer:</strong> {selectedService.customerName}</p>
              <p><strong>Inspector:</strong> {selectedService.inspector}</p>
              <p><strong>Date:</strong> {selectedService.date}</p>
              <p><strong>Status:</strong> {selectedService.status}</p>
              <p><strong>Findings:</strong> {selectedService.findings}</p>
              <p><strong>Notes:</strong> {selectedService.notes}</p>
              <p><strong>Cost:</strong> {selectedService.cost}</p>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setShowReportModal(false)}
                className="px-4 py-2 border rounded-md"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SepticServices;
