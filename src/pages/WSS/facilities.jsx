import React, { useState } from "react";
import {
  Droplets,
  Search,
  Filter,
  Plus,
  MapPin,
  Calendar,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Eye,
  Edit,
  Settings,
  X,
  Save,
  Activity
} from "lucide-react";

const TreatmentFacilities = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [newFacility, setNewFacility] = useState({
    name: "",
    location: "",
    capacity: "",
    currentLoad: "",
    efficiency: "",
    status: "Operational"
  });

  const [facilities, setFacilities] = useState([
    {
      id: "WTP-001",
      name: "Central Treatment Plant",
      location: "Industrial District",
      capacity: "50M L/day",
      currentLoad: "42M L/day",
      efficiency: 96,
      status: "Operational",
      lastInspection: "2024-08-15",
      nextMaintenance: "2024-09-20",
      type: "Primary",
      commissionDate: "2015-03-15",
      operator: "John Smith",
      emergencyContact: "+1-555-0123"
    },
    {
      id: "WTP-002",
      name: "North Side Facility",
      location: "North Residential",
      capacity: "25M L/day",
      currentLoad: "19M L/day",
      efficiency: 94,
      status: "Operational",
      lastInspection: "2024-08-10",
      nextMaintenance: "2024-10-05",
      type: "Secondary",
      commissionDate: "2018-07-22",
      operator: "Sarah Johnson",
      emergencyContact: "+1-555-0124"
    },
    {
      id: "WTP-003",
      name: "East Treatment Center",
      location: "East Commercial",
      capacity: "30M L/day",
      currentLoad: "28M L/day",
      efficiency: 88,
      status: "Under Maintenance",
      lastInspection: "2024-08-20",
      nextMaintenance: "2024-08-25",
      type: "Primary",
      commissionDate: "2020-01-10",
      operator: "Mike Davis",
      emergencyContact: "+1-555-0125"
    }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Operational":
        return "bg-green-100 text-green-800 border-green-200";
      case "Under Maintenance":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Critical":
        return "bg-red-100 text-red-800 border-red-200";
      case "Offline":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getEfficiencyColor = (efficiency) => {
    if (efficiency >= 95) return "text-green-600";
    if (efficiency >= 90) return "text-yellow-600";
    return "text-red-600";
  };

  const getLoadPercentage = (current, capacity) => {
    const currentNum = parseFloat(current.replace('M L/day', ''));
    const capacityNum = parseFloat(capacity.replace('M L/day', ''));
    return Math.round((currentNum / capacityNum) * 100);
  };

  const filteredFacilities = facilities.filter(facility => 
    (statusFilter === "All" || facility.status === statusFilter) &&
    (facility.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
     facility.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
     facility.id.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleAddFacility = () => {
    if (newFacility.name && newFacility.location && newFacility.capacity) {
      const facility = {
        ...newFacility,
        id: `WTP-${String(facilities.length + 1).padStart(3, '0')}`,
        efficiency: parseInt(newFacility.efficiency) || 0,
        lastInspection: new Date().toISOString().split('T')[0],
        nextMaintenance: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        type: "Primary",
        commissionDate: new Date().toISOString().split('T')[0],
        operator: "Unassigned",
        emergencyContact: "N/A"
      };
      
      setFacilities([...facilities, facility]);
      setNewFacility({
        name: "",
        location: "",
        capacity: "",
        currentLoad: "",
        efficiency: "",
        status: "Operational"
      });
      setShowAddModal(false);
      alert("Facility added successfully!");
    } else {
      alert("Please fill in all required fields");
    }
  };

  const handleUpdateFacility = (id, updates) => {
    setFacilities(facilities.map(facility =>
      facility.id === id ? { ...facility, ...updates } : facility
    ));
    alert("Facility updated successfully!");
  };

  const handleDeleteFacility = (id) => {
    if (window.confirm("Are you sure you want to delete this facility?")) {
      setFacilities(facilities.filter(facility => facility.id !== id));
      alert("Facility deleted successfully!");
    }
  };

  const handleViewDetails = (facility) => {
    setSelectedFacility(facility);
    setShowDetailsModal(true);
  };

  const handleMonitoring = (facility) => {
    alert(`Opening real-time monitoring for ${facility.name}`);
  };

  const handleMaintenance = (facility) => {
    alert(`Scheduling maintenance for ${facility.name}`);
  };

  return (
    <div className="space-y-6 p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Treatment Facilities</h1>
          <p className="text-gray-600">Manage and monitor wastewater treatment facilities</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => alert("Exporting facilities data...")}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Settings className="w-4 h-4" />
            Export Data
          </button>
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Plus className="w-4 h-4" />
            Add Facility
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg p-6 shadow">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
            <input 
              placeholder="Search facilities by name, location, or ID..." 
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
              <option value="Operational">Operational</option>
              <option value="Under Maintenance">Under Maintenance</option>
              <option value="Critical">Critical</option>
              <option value="Offline">Offline</option>
            </select>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-600">Total Facilities</div>
            <Droplets className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{facilities.length}</div>
          <p className="text-xs text-gray-500">
            {facilities.filter(f => f.status === "Operational").length} operational
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-600">Total Capacity</div>
            <Activity className="w-4 h-4 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {facilities.reduce((sum, f) => sum + parseFloat(f.capacity.replace('M L/day', '')), 0)}M L
          </div>
          <p className="text-xs text-gray-500">Per day</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-600">Avg Efficiency</div>
            <TrendingUp className="w-4 h-4 text-yellow-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {Math.round(facilities.reduce((sum, f) => sum + f.efficiency, 0) / facilities.length)}%
          </div>
          <p className="text-xs text-gray-500">Across all facilities</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-gray-600">Maintenance Due</div>
            <AlertTriangle className="w-4 h-4 text-red-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {facilities.filter(f => new Date(f.nextMaintenance) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)).length}
          </div>
          <p className="text-xs text-gray-500">Next 7 days</p>
        </div>
      </div>

      {/* Facilities List */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Facilities Overview</h2>
          <p className="text-gray-600">Showing {filteredFacilities.length} of {facilities.length} facilities</p>
        </div>
        <div className="p-6 space-y-4">
          {filteredFacilities.map((facility) => (
            <div key={facility.id} className="border rounded-lg p-4 hover:bg-gray-50">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                {/* Basic Info */}
                <div className="lg:col-span-3">
                  <div className="flex items-center space-x-3">
                    <Droplets className="w-5 h-5 text-blue-600" />
                    <div>
                      <h3 className="font-semibold text-gray-900">{facility.name}</h3>
                      <p className="text-sm text-gray-500 flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        {facility.location}
                      </p>
                      <p className="text-xs text-gray-400">ID: {facility.id}</p>
                    </div>
                  </div>
                </div>

                {/* Status & Efficiency */}
                <div className="lg:col-span-2">
                  <div className="space-y-1">
                    <span className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(facility.status)}`}>
                      {facility.status}
                    </span>
                    <p className={`text-sm font-medium ${getEfficiencyColor(facility.efficiency)}`}>
                      {facility.efficiency}% efficiency
                    </p>
                  </div>
                </div>

                {/* Capacity */}
                <div className="lg:col-span-3">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Capacity</span>
                      <span className="text-sm text-gray-900">
                        {facility.currentLoad} / {facility.capacity}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{width: `${getLoadPercentage(facility.currentLoad, facility.capacity)}%`}}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500">
                      {getLoadPercentage(facility.currentLoad, facility.capacity)}% utilized
                    </p>
                  </div>
                </div>

                {/* Dates */}
                <div className="lg:col-span-2">
                  <div className="space-y-1">
                    <p className="text-xs text-gray-500">
                      Last Inspection: {facility.lastInspection}
                    </p>
                    <p className="text-xs text-gray-500">
                      Next Maintenance: {facility.nextMaintenance}
                    </p>
                    <p className="text-xs text-gray-500">
                      Operator: {facility.operator}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="lg:col-span-2">
                  <div className="flex flex-wrap gap-1">
                    <button 
                      onClick={() => handleViewDetails(facility)}
                      className="flex items-center gap-1 px-2 py-1 text-xs border border-gray-300 rounded hover:bg-gray-50">
                      <Eye className="w-3 h-3" />
                      Details
                    </button>
                    <button 
                      onClick={() => handleMonitoring(facility)}
                      className="flex items-center gap-1 px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700">
                      <Activity className="w-3 h-3" />
                      Monitor
                    </button>
                    <button 
                      onClick={() => handleMaintenance(facility)}
                      className="flex items-center gap-1 px-2 py-1 text-xs bg-yellow-600 text-white rounded hover:bg-yellow-700">
                      <Settings className="w-3 h-3" />
                      Maintain
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Facility Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Add New Treatment Facility</h3>
              <button onClick={() => setShowAddModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Facility Name *
                  </label>
                  <input 
                    type="text"
                    value={newFacility.name}
                    onChange={(e) => setNewFacility({...newFacility, name: e.target.value})}
                    placeholder="Enter facility name" 
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location *
                  </label>
                  <input 
                    type="text"
                    value={newFacility.location}
                    onChange={(e) => setNewFacility({...newFacility, location: e.target.value})}
                    placeholder="Enter location" 
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Capacity *
                  </label>
                  <input 
                    type="text"
                    value={newFacility.capacity}
                    onChange={(e) => setNewFacility({...newFacility, capacity: e.target.value})}
                    placeholder="e.g., 50M L/day" 
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Current Load *
                  </label>
                  <input 
                    type="text"
                    value={newFacility.currentLoad}
                    onChange={(e) => setNewFacility({...newFacility, currentLoad: e.target.value})}
                    placeholder="e.g., 42M L/day" 
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Efficiency %
                  </label>
                  <input 
                    type="number"
                    value={newFacility.efficiency}
                    onChange={(e) => setNewFacility({...newFacility, efficiency: e.target.value})}
                    placeholder="Enter efficiency percentage" 
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="0"
                    max="100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select 
                    value={newFacility.status}
                    onChange={(e) => setNewFacility({...newFacility, status: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="Operational">Operational</option>
                    <option value="Under Maintenance">Under Maintenance</option>
                    <option value="Critical">Critical</option>
                    <option value="Offline">Offline</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <button 
                onClick={() => setShowAddModal(false)} 
                className="flex-1 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50">
                Cancel
              </button>
              <button 
                onClick={handleAddFacility}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                <Save className="w-4 h-4 inline mr-2" />
                Add Facility
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Facility Details Modal */}
      {showDetailsModal && selectedFacility && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Facility Details</h3>
              <button onClick={() => setShowDetailsModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900 border-b pb-2">Basic Information</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Facility ID:</span>
                    <span className="font-medium">{selectedFacility.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Name:</span>
                    <span className="font-medium">{selectedFacility.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Location:</span>
                    <span className="font-medium">{selectedFacility.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className="font-medium">{selectedFacility.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Commission Date:</span>
                    <span className="font-medium">{selectedFacility.commissionDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(selectedFacility.status)}`}>
                      {selectedFacility.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Operational Data */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900 border-b pb-2">Operational Data</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Capacity:</span>
                    <span className="font-medium">{selectedFacility.capacity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Current Load:</span>
                    <span className="font-medium">{selectedFacility.currentLoad}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Utilization:</span>
                    <span className="font-medium">
                      {getLoadPercentage(selectedFacility.currentLoad, selectedFacility.capacity)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Efficiency:</span>
                    <span className={`font-medium ${getEfficiencyColor(selectedFacility.efficiency)}`}>
                      {selectedFacility.efficiency}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Last Inspection:</span>
                    <span className="font-medium">{selectedFacility.lastInspection}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Next Maintenance:</span>
                    <span className="font-medium">{selectedFacility.nextMaintenance}</span>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900 border-b pb-2">Contact Information</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Primary Operator:</span>
                    <span className="font-medium">{selectedFacility.operator}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Emergency Contact:</span>
                    <span className="font-medium">{selectedFacility.emergencyContact}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900 border-b pb-2">Actions</h4>
                <div className="space-y-2">
                  <button 
                    onClick={() => handleMonitoring(selectedFacility)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                    <Activity className="w-4 h-4" />
                    Start Real-time Monitoring
                  </button>
                  <button 
                    onClick={() => handleMaintenance(selectedFacility)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700">
                    <Settings className="w-4 h-4" />
                    Schedule Maintenance
                  </button>
                  <button 
                    onClick={() => handleUpdateFacility(selectedFacility.id, { status: "Under Inspection" })}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                    <CheckCircle className="w-4 h-4" />
                    Mark for Inspection
                  </button>
                  <button 
                    onClick={() => handleDeleteFacility(selectedFacility.id)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                    <X className="w-4 h-4" />
                    Delete Facility
                  </button>
                </div>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button 
                onClick={() => setShowDetailsModal(false)} 
                className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TreatmentFacilities;