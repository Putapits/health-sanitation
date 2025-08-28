import { LayoutDashboard, Settings, Users, FileText } from 'lucide-react'

const sidebarItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    id: "HCS",
    label: "Health Center Services",
    icon: LayoutDashboard,
    subItems: [
      {
        id: "Appointment",
        label: "Appointment",
        path: "/HCS/appointment"
      },
      {
        id: "HealthCenter",
        label: "Health Center",
        path: "/HCS/healthcenter"
      }
    ]
  },
  {
    id: "SPI",
    label: "Sanitation Permit & Inspection",
    icon: LayoutDashboard,
    subItems: [
      {
        id: "sanitationpermit",
        label: "Sanitation Permit",
        path: "/SPI/sanitation"
      }
    ]
  },
  {
    id: "INT",
    label: "Immunization & Nutrittion Tracker",
    icon: LayoutDashboard,
    subItems: [
      {
        id: "overview",
        label: "Overview",
        path: "/INT/overview"
      },
      {
        id: "vaccination",
        label: "Vaccination Program",
        path: "/INT/vaccination"
      },
      {
        id: "nutrition",
        label: "Nutrition Program",
        path: "/INT/nutrition"
      }
    ]
  },
  {
    id: "WSS",
    label: "Wastewater & Septict Services",
    icon: LayoutDashboard,
    subItems: [
      {
        id: "WSSoverview",
        label: "Overview",
        path: "/WSS/overview"
      },
      {
        id: "TreatmentFacilities",
        label: "Treatment Facilities",
        path: "/WSS/facilities"
      },
      {
        id: "SepticServices",
        label: "Septic Services",
        path: "/WSS/services"
      }
    ]
  },
  {
    id: "HSS",
    label: "Health Surveillance System",
    icon: LayoutDashboard,
    subItems: [
      {
        id: "AlertsSystem",
        label: "Alerts",
        path: "/HSS/alert"
      },
      {
        id: "Surveillance",
        label: "Surveillance",
        path: "/HSS/surveillance"
      }
    ]
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    subItems: [
      {
        id: "general-settings",
        label: "General",
        path: "/settings/general"
      },
      {
        id: "security-settings",
        label: "Security",
        path: "/settings/security"
      }
    ]
  }
]

export default sidebarItems