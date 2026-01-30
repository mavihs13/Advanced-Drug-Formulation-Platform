import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from '@/app/components/pages/LandingPage';
import LoginPage from '@/app/components/pages/LoginPage';
import DashboardLayout from '@/app/components/layouts/DashboardLayout';
import Dashboard from '@/app/components/pages/Dashboard';
import MolecularModeling from '@/app/components/pages/MolecularModeling';
import PropertySimulation from '@/app/components/pages/PropertySimulation';
import PermeabilityPrediction from '@/app/components/pages/PermeabilityPrediction';
import Validation from '@/app/components/pages/Validation';
import Reports from '@/app/components/pages/Reports';
import Settings from '@/app/components/pages/Settings';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="molecular-modeling" element={<MolecularModeling />} />
          <Route path="property-simulation" element={<PropertySimulation />} />
          <Route path="permeability" element={<PermeabilityPrediction />} />
          <Route path="validation" element={<Validation />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
