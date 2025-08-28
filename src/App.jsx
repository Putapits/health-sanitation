import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Sidebar from './components/sidebar/sidebar'
import Dashboard from './pages/Dashboard'
import GeneralSettings from './pages/settings/General'
import SecuritySettings from './pages/settings/Security'
import Header from './components/header/Header'
import sidebarItems from './components/sidebar/sidebarItems'
import Appointment from './pages/HCS/appointment'
import HealthCenter from './pages/HCS/healthcenter'
import Permits from './pages/SPI/sanitationpermit'
import OverviewComponent from './pages/INT/overview'
import VaccinationComponent from './pages/INT/vaccination'
import NutritionComponent from './pages/INT/nutrition'
import WSSoverview from './pages/WSS/overview'
import TreatmentFacilities from './pages/WSS/facilities'
import SepticServices from './pages/WSS/services'
import AlertsSystem from './pages/HSS/alert'
import Surveillance from './pages/HSS/surveillance'




function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const location = useLocation()

  // Helper to find breadcrumb path from sidebarItems
  function getBreadcrumb() {
    for (const item of sidebarItems) {
      if (item.path === location.pathname) return [item.label]
      if (item.subItems) {
        const sub = item.subItems.find(sub => sub.path === location.pathname)
        if (sub) return [item.label, sub.label]
      }
    }
    return ['Dashboard']
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-800 dark:via-slate-800 dark:to-slate-800 transition-colors duration-200">
      <div className='flex h-screen overflow-hidden'>
        <Sidebar collapsed={sidebarCollapsed} />
        <div className='flex-1 flex flex-col'>
          <Header
            sidebarCollapsed={sidebarCollapsed}
            onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
            breadcrumb={getBreadcrumb()}
          />
          <main className="flex-1 overflow-auto p-8 dark:bg-slate-800">
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/HCS/appointment" element={<Appointment />} />
              <Route path="/HCS/healthcenter" element={<HealthCenter />} />
              <Route path="/SPI/sanitation" element={<Permits />} />
              <Route path="/INT/overview" element={<OverviewComponent />} />
              <Route path="/INT/vaccination" element={<VaccinationComponent />} />
              <Route path="/INT/nutrition" element={<NutritionComponent />} />
              <Route path="/WSS/overview" element={<WSSoverview />} />
              <Route path="/WSS/facilities" element={<TreatmentFacilities />} />
              <Route path="/WSS/services" element={<SepticServices />} />
              <Route path="/HSS/alert" element={<AlertsSystem />} />
              <Route path="/HSS/surveillance" element={<Surveillance />} />
              <Route path="/settings/general" element={<GeneralSettings />} />
              <Route path="/settings/security" element={<SecuritySettings />} />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  )
}

export default App