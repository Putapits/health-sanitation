import React, { useState, useMemo } from 'react';
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Users,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Search,
  Filter,
  Plus,
  Edit3,
  Eye,
  BarChart3,
  TrendingUp,
  Calendar,
  Settings,
  Download,
  RefreshCw,
  Stethoscope,
  Heart,
  Baby,
  Shield,
  Zap,
  UserCheck,
  Building,
  Target,
  Award,
  AlertCircle,
  XCircle
} from 'lucide-react';

const initialCenters = [
  {
    id: 1,
    name: "Central Medical Center",
    type: "Primary Care",
    status: "Active",
    address: "123 Main Street, Downtown",
    phone: "(555) 123-4567",
    email: "info@centralmedical.com",
    capacity: { current: 423, total: 500 },
    services: ["Emergency", "Outpatient", "Pediatrics", "Cardiology"],
    staff: { doctors: 45, nurses: 120, support: 85 },
    rating: 4.8,
    established: "1995",
    lastInspection: "2024-12-15",
    certifications: ["Joint Commission", "HIPAA Compliant", "ISO 9001"],
    operatingHours: "24/7",
    emergencyServices: true,
    coordinates: { lat: 40.7128, lng: -74.0060 }
  },
  {
    id: 2,
    name: "Westside Community Health",
    type: "Community Health",
    status: "Active",
    address: "456 Oak Avenue, Westside",
    phone: "(555) 234-5678",
    email: "contact@westsidehealth.com",
    capacity: { current: 278, total: 300 },
    services: ["Primary Care", "Vaccination", "Maternal Health"],
    staff: { doctors: 25, nurses: 60, support: 40 },
    rating: 4.6,
    established: "2008",
    lastInspection: "2024-11-20",
    certifications: ["HIPAA Compliant", "Community Health Accredited"],
    operatingHours: "6:00 AM - 10:00 PM",
    emergencyServices: false,
    coordinates: { lat: 40.7589, lng: -73.9851 }
  },
  {
    id: 3,
    name: "Eastside Clinic",
    type: "Specialty Clinic",
    status: "Under Maintenance",
    address: "789 Pine Road, Eastside",
    phone: "(555) 345-6789",
    email: "admin@eastsideclinic.com",
    capacity: { current: 0, total: 150 },
    services: ["Dermatology", "ENT", "Orthopedics"],
    staff: { doctors: 15, nurses: 25, support: 20 },
    rating: 4.4,
    established: "2012",
    lastInspection: "2024-10-05",
    certifications: ["Specialty Care Certified"],
    operatingHours: "8:00 AM - 6:00 PM",
    emergencyServices: false,
    coordinates: { lat: 40.6892, lng: -74.0445 }
  },
  {
    id: 4,
    name: "Northside Emergency Center",
    type: "Emergency Care",
    status: "Active",
    address: "321 Elm Street, Northside",
    phone: "(555) 456-7890",
    email: "emergency@northsidecare.com",
    capacity: { current: 89, total: 100 },
    services: ["Emergency", "Trauma", "Critical Care"],
    staff: { doctors: 20, nurses: 45, support: 30 },
    rating: 4.9,
    established: "2001",
    lastInspection: "2024-12-01",
    certifications: ["Trauma Center Level II", "Emergency Care Certified"],
    operatingHours: "24/7",
    emergencyServices: true,
    coordinates: { lat: 40.7831, lng: -73.9712 }
  },
  {
    id: 5,
    name: "Southside Pediatric Center",
    type: "Pediatric Care",
    status: "Active",
    address: "654 Maple Drive, Southside",
    phone: "(555) 567-8901",
    email: "info@southsidepediatrics.com",
    capacity: { current: 156, total: 200 },
    services: ["Pediatrics", "Vaccination", "Child Development"],
    staff: { doctors: 18, nurses: 35, support: 25 },
    rating: 4.7,
    established: "2010",
    lastInspection: "2024-11-10",
    certifications: ["Pediatric Care Certified", "Child-Friendly Hospital"],
    operatingHours: "7:00 AM - 9:00 PM",
    emergencyServices: false,
    coordinates: { lat: 40.6782, lng: -73.9442 }
  },
  {
    id: 6,
    name: "Metro Rehabilitation Center",
    type: "Rehabilitation",
    status: "Inactive",
    address: "987 Cedar Lane, Metro District",
    phone: "(555) 678-9012",
    email: "contact@metrorehab.com",
    capacity: { current: 0, total: 80 },
    services: ["Physical Therapy", "Occupational Therapy", "Speech Therapy"],
    staff: { doctors: 8, nurses: 15, support: 12 },
    rating: 4.3,
    established: "2015",
    lastInspection: "2024-09-15",
    certifications: ["Rehabilitation Accredited"],
    operatingHours: "Closed",
    emergencyServices: false,
    coordinates: { lat: 40.7282, lng: -73.7949 }
  }
];

const statusConfig = {
  Active: { 
    color: 'bg-green-100 text-green-800 border-green-200', 
    icon: CheckCircle,
    bgColor: 'bg-green-50'
  },
  'Under Maintenance': { 
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200', 
    icon: AlertTriangle,
    bgColor: 'bg-yellow-50'
  },
  Inactive: { 
    color: 'bg-red-100 text-red-800 border-red-200', 
    icon: XCircle,
    bgColor: 'bg-red-50'
  }
};

const serviceIcons = {
  Emergency: Zap,
  Outpatient: UserCheck,
  Pediatrics: Baby,
  Cardiology: Heart,
  'Primary Care': Stethoscope,
  Vaccination: Shield,
  'Maternal Health': Heart,
  Dermatology: Activity,
  ENT: Activity,
  Orthopedics: Activity,
  Trauma: AlertTriangle,
  'Critical Care': Activity,
  'Child Development': Baby,
  'Physical Therapy': Activity,
  'Occupational Therapy': Activity,
  'Speech Therapy': Activity
};

function StatsCard({ icon: Icon, title, value, subtitle, color, trend }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className={`p-2 rounded-lg ${color}`}>
              <Icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
            </div>
          </div>
          {subtitle && (
            <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>
          )}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
            trend.direction === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            <TrendingUp className={`w-3 h-3 ${trend.direction === 'down' ? 'rotate-180' : ''}`} />
            {trend.value}
          </div>
        )}
      </div>
    </div>
  );
}

function CenterCard({ center, onView, onEdit }) {
  const StatusIcon = statusConfig[center.status]?.icon || CheckCircle;
  const utilizationRate = Math.round((center.capacity.current / center.capacity.total) * 100);
  
  const getUtilizationColor = (rate) => {
    if (rate >= 90) return 'bg-red-500';
    if (rate >= 75) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 hover:shadow-lg transition-all duration-200 overflow-hidden">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
              {center.name}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{center.type}</p>
          </div>
          <div className="flex items-center gap-2">
            {center.emergencyServices && (
              <div className="p-1 bg-red-100 rounded-full" title="Emergency Services">
                <Zap className="w-4 h-4 text-red-600" />
              </div>
            )}
            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${statusConfig[center.status]?.color}`}>
              <StatusIcon className="w-3 h-3" />
              {center.status}
            </span>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Award key={i} className={`w-4 h-4 ${i < Math.floor(center.rating) ? 'text-yellow-400' : 'text-gray-300'}`} />
            ))}
          </div>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{center.rating}</span>
          <span className="text-xs text-gray-500">({Math.floor(Math.random() * 200 + 50)} reviews)</span>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 pb-4 space-y-4">
        {/* Contact Info */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">{center.address}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Phone className="w-4 h-4 flex-shrink-0" />
            <span>{center.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Clock className="w-4 h-4 flex-shrink-0" />
            <span>{center.operatingHours}</span>
          </div>
        </div>

        {/* Capacity */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Capacity</span>
            <span className="font-medium text-gray-900 dark:text-white">
              {center.capacity.current}/{center.capacity.total} ({utilizationRate}%)
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-300 ${getUtilizationColor(utilizationRate)}`}
              style={{ width: `${utilizationRate}%` }}
            />
          </div>
        </div>

        {/* Staff */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="text-lg font-bold text-blue-600 dark:text-blue-400">{center.staff.doctors}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Doctors</p>
          </div>
          <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <p className="text-lg font-bold text-green-600 dark:text-green-400">{center.staff.nurses}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Nurses</p>
          </div>
          <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <p className="text-lg font-bold text-purple-600 dark:text-purple-400">{center.staff.support}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Support</p>
          </div>
        </div>

        {/* Services */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Services</p>
          <div className="flex flex-wrap gap-1">
            {center.services.slice(0, 4).map((service, i) => {
              const ServiceIcon = serviceIcons[service] || Activity;
              return (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 dark:bg-slate-700 text-xs rounded-full text-gray-700 dark:text-gray-300"
                >
                  <ServiceIcon className="w-3 h-3" />
                  {service}
                </span>
              );
            })}
            {center.services.length > 4 && (
              <span className="px-2 py-1 bg-gray-100 dark:bg-slate-700 text-xs rounded-full text-gray-500">
                +{center.services.length - 4} more
              </span>
            )}
          </div>
        </div>

        {/* Certifications */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Certifications</p>
          <div className="flex flex-wrap gap-1">
            {center.certifications.slice(0, 2).map((cert, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-xs rounded-full text-blue-700 dark:text-blue-300"
              >
                <Shield className="w-3 h-3" />
                {cert}
              </span>
            ))}
            {center.certifications.length > 2 && (
              <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-xs rounded-full text-blue-600">
                +{center.certifications.length - 2}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="px-6 py-4 bg-gray-50 dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700">
        <div className="flex gap-2">
          <button
            onClick={() => onView(center)}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            <Eye className="w-4 h-4" />
            View Details
          </button>
          <button
            onClick={() => onEdit(center)}
            className="flex items-center justify-center gap-2 px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors text-sm font-medium"
          >
            <Edit3 className="w-4 h-4" />
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}

function CenterDetailsModal({ center, isOpen, onClose }) {
  if (!isOpen || !center) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{center.name}</h2>
              <p className="text-gray-600 dark:text-gray-400">{center.type} • Established {center.established}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            >
              <XCircle className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-blue-600">{center.capacity.current}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Current Patients</p>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <Building className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-green-600">{center.capacity.total}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Capacity</p>
            </div>
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <Target className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-purple-600">{Math.round((center.capacity.current / center.capacity.total) * 100)}%</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Utilization</p>
            </div>
            <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <Award className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-yellow-600">{center.rating}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Rating</p>
            </div>
          </div>

          {/* Detailed Information */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300">{center.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300">{center.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300">{center.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300">{center.operatingHours}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Staff Overview</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Doctors</span>
                  <span className="font-medium text-gray-900 dark:text-white">{center.staff.doctors}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Nurses</span>
                  <span className="font-medium text-gray-900 dark:text-white">{center.staff.nurses}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Support Staff</span>
                  <span className="font-medium text-gray-900 dark:text-white">{center.staff.support}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-gray-200 dark:border-slate-700">
                  <span className="font-medium text-gray-900 dark:text-white">Total Staff</span>
                  <span className="font-bold text-gray-900 dark:text-white">
                    {center.staff.doctors + center.staff.nurses + center.staff.support}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Services Offered</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {center.services.map((service, i) => {
                const ServiceIcon = serviceIcons[service] || Activity;
                return (
                  <div key={i} className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-slate-700 rounded-lg">
                    <ServiceIcon className="w-5 h-5 text-blue-600" />
                    <span className="text-gray-700 dark:text-gray-300">{service}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Certifications & Accreditations</h3>
            <div className="flex flex-wrap gap-2">
              {center.certifications.map((cert, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-2 px-3 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg"
                >
                  <Shield className="w-4 h-4" />
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Additional Info */}
          <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-gray-200 dark:border-slate-700">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">Last Inspection</h4>
              <p className="text-gray-600 dark:text-gray-400">{center.lastInspection}</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">Emergency Services</h4>
              <p className="text-gray-600 dark:text-gray-400">
                {center.emergencyServices ? 'Available 24/7' : 'Not Available'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HealthCenterDashboard() {
  const [centers] = useState(initialCenters);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedCenter, setSelectedCenter] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingCenter, setEditingCenter] = useState(null);

  // Filter centers based on search and filters
  const filteredCenters = useMemo(() => {
    return centers.filter(center => {
      const matchesSearch = center.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           center.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           center.services.some(service => service.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesStatus = statusFilter === 'all' || center.status === statusFilter;
      const matchesType = typeFilter === 'all' || center.type === typeFilter;
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [centers, searchTerm, statusFilter, typeFilter]);

  // Calculate statistics
  const stats = useMemo(() => {
    const totalCenters = centers.length;
    const activeCenters = centers.filter(c => c.status === 'Active').length;
    const totalCapacity = centers.reduce((sum, c) => sum + c.capacity.total, 0);
    const currentOccupancy = centers.reduce((sum, c) => sum + c.capacity.current, 0);
    const utilizationRate = totalCapacity > 0 ? Math.round((currentOccupancy / totalCapacity) * 100) : 0;
    const totalStaff = centers.reduce((sum, c) => sum + c.staff.doctors + c.staff.nurses + c.staff.support, 0);
    const averageRating = centers.reduce((sum, c) => sum + c.rating, 0) / centers.length;

    return {
      totalCenters,
      activeCenters,
      totalCapacity,
      currentOccupancy,
      utilizationRate,
      totalStaff,
      averageRating: averageRating.toFixed(1)
    };
  }, [centers]);

  const handleViewCenter = (center) => {
    setSelectedCenter(center);
    setShowDetailsModal(true);
  };

  const handleEditCenter = (center) => {
    // Implementation for editing center
    console.log('Edit center:', center);
  };

  const exportData = () => {
    const csvContent = [
      ['Name', 'Type', 'Status', 'Address', 'Phone', 'Capacity', 'Utilization', 'Rating'].join(','),
      ...filteredCenters.map(center => [
        center.name,
        center.type,
        center.status,
        center.address,
        center.phone,
        `${center.capacity.current}/${center.capacity.total}`,
        `${Math.round((center.capacity.current / center.capacity.total) * 100)}%`,
        center.rating
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'health-centers.csv';
    a.click();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Health Center Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Monitor and manage healthcare facilities across the network
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={exportData}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                Export
              </button>
              <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                <Plus className="w-4 h-4" />
                Add Center
              </button>
            </div>
          </div>
        </div>

        {/* Statistics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            icon={Building2}
            title="Total Centers"
            value={stats.totalCenters}
            subtitle={`${stats.activeCenters} active`}
            color="bg-blue-500"
            trend={{ direction: 'up', value: '+2 this month' }}
          />
          <StatsCard
            icon={Users}
            title="Total Capacity"
            value={stats.totalCapacity.toLocaleString()}
            subtitle={`${stats.currentOccupancy.toLocaleString()} occupied`}
            color="bg-green-500"
            trend={{ direction: 'up', value: `${stats.utilizationRate}% utilized` }}
          />
          <StatsCard
            icon={Activity}
            title="Staff Members"
            value={stats.totalStaff.toLocaleString()}
            subtitle="Across all centers"
            color="bg-purple-500"
          />
          <StatsCard
            icon={Award}
            title="Average Rating"
            value={stats.averageRating}
            subtitle="Patient satisfaction"
            color="bg-yellow-500"
            trend={{ direction: 'up', value: '+0.2 this quarter' }}
          />
        </div>

        {/* Filters and Search */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <div className="flex flex-1 gap-4 items-center w-full lg:w-auto">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search centers, services, or locations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                />
              </div>
              
              <div className="flex items-center gap-2">
                <Filter className="text-gray-400 w-4 h-4" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-gray-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                >
                  <option value="all">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Under Maintenance">Under Maintenance</option>
                  <option value="Inactive">Inactive</option>
                </select>
                
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="border border-gray-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                >
                  <option value="all">All Types</option>
                  <option value="Primary Care">Primary Care</option>
                  <option value="Community Health">Community Health</option>
                  <option value="Specialty Clinic">Specialty Clinic</option>
                  <option value="Emergency Care">Emergency Care</option>
                  <option value="Pediatric Care">Pediatric Care</option>
                  <option value="Rehabilitation">Rehabilitation</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <span>Showing {filteredCenters.length} of {centers.length} centers</span>
              <button className="p-1 hover:bg-gray-100 dark:hover:bg-slate-700 rounded">
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Centers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCenters.map((center) => (
            <CenterCard
              key={center.id}
              center={center}
              onView={handleViewCenter}
              onEdit={handleEditCenter}
            />
          ))}
        </div>

        {filteredCenters.length === 0 && (
          <div className="text-center py-12">
            <Building2 className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No centers found</h3>
            <p className="text-gray-500 dark:text-gray-400">
              {searchTerm || statusFilter !== 'all' || typeFilter !== 'all'
                ? 'Try adjusting your search criteria or filters'
                : 'Get started by adding your first health center'}
            </p>
          </div>
        )}

        {/* Center Details Modal */}
        <CenterDetailsModal
          center={selectedCenter}
          isOpen={showDetailsModal}
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedCenter(null);
          }}
        />
      </div>
    </div>
  );
}