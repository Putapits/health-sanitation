
import React, { useState } from "react";
import { Apple, Eye, Edit } from "lucide-react";

// Enhanced UI Components
const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-300 ${className}`}>
    {children}
  </div>
);

const CardContent = ({ children, className = "" }) => (
  <div className={`p-6 pt-0 ${className}`}>{children}</div>
);

const Button = ({ children, className = "", variant = "primary", size = "md", onClick }) => {
  const base = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const sizes = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-2.5 text-sm",
  };
  
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-sm",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-500",
  };
  
  return (
    <button 
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

const Badge = ({ children, variant = "default", className = "" }) => {
  const variants = {
    success: "bg-green-100 text-green-800",
  };
  
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};

const Progress = ({ value, className = "" }) => (
  <div className={`w-full ${className}`}>
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div
        className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500"
        style={{ width: `${Math.min(value, 100)}%` }}
      />
    </div>
  </div>
);

const NutritionComponent = ({ onNotification }) => {
  const [nutritionPrograms] = useState([
    {
      id: 5,
      name: "School Nutrition Enhancement",
      participants: 12500,
      targetPopulation: "School Children",
      status: "active",
      coverage: 92,
      lastUpdate: "2024-08-15",
      type: "nutrition",
      coordinator: "Maria Santos",
      budget: 85000,
    },
    {
      id: 6,
      name: "Maternal Nutrition Support",
      participants: 2800,
      targetPopulation: "Pregnant Women",
      status: "active",
      coverage: 87,
      lastUpdate: "2024-08-10",
      type: "nutrition",
      coordinator: "Dr. Patricia Lee",
      budget: 45000,
    },
    {
      id: 7,
      name: "Senior Nutrition Program",
      participants: 4200,
      targetPopulation: "65+ years",
      status: "active",
      coverage: 78,
      lastUpdate: "2024-08-12",
      type: "nutrition",
      coordinator: "Robert Johnson",
      budget: 65000,
    },
  ]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {nutritionPrograms.map((program) => (
          <Card key={program.id} className="hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-orange-100 rounded-xl">
                  <Apple className="w-6 h-6 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{program.name}</h3>
                  <p className="text-sm text-gray-600">{program.targetPopulation}</p>
                  <Badge variant="success" className="mt-2">Active</Badge>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Participants:</span>
                    <p className="font-semibold text-gray-900">{program.participants.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Coordinator:</span>
                    <p className="font-semibold text-gray-900">{program.coordinator}</p>
                  </div>
                </div>
                
                <div>
                  <Progress value={program.coverage} />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>Coverage: {program.coverage}%</span>
                    <span>Budget: ₱{program.budget.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="text-xs text-gray-500">
                  Last updated: {program.lastUpdate}
                </div>
              </div>
              
              <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200">
                <Button size="sm" className="flex-1" onClick={() => onNotification?.(`Viewing ${program.name}`, "info")}>
                  <Eye className="w-4 h-4 mr-2" />
                  View
                </Button>
                <Button variant="outline" size="sm" className="flex-1" onClick={() => onNotification?.(`Editing ${program.name}`, "info")}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default NutritionComponent;