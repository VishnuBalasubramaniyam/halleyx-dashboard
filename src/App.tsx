import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import DashboardPage from './components/dashboard/DashboardPage';
import ConfigureDashboardPage from './components/dashboard/ConfigureDashboardPage';
import CustomerOrderPage from './components/orders/CustomerOrderPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen overflow-hidden bg-slate-50">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <TopBar />
          <main className="flex-1 overflow-hidden">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/configure" element={<ConfigureDashboardPage />} />
              <Route path="/orders" element={<CustomerOrderPage />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
