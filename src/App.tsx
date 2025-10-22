import React, { useState } from 'react';
import { Sidebar } from './components/Layout/Sidebar';
import { Header } from './components/Layout/Header';
import { Dashboard } from './components/Dashboard/Dashboard';
import { TicketList } from './components/Tickets/TicketList';
import { CustomerList } from './components/Customers/CustomerList';
import { Reports } from './components/Reports/Reports';

const viewTitles = {
  dashboard: 'Dashboard',
  tickets: 'Atendimentos',
  customers: 'Clientes',
  reports: 'Relatórios',
  notifications: 'Notificações',
  settings: 'Configurações',
};

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [ticketFilter, setTicketFilter] = useState<string>('all');

  const handleViewChange = (view: string) => {
    setCurrentView(view);
    setSidebarOpen(false);
    // Reset filter when changing views
    if (view !== 'tickets') {
      setTicketFilter('all');
    }
  };

  const handleDashboardCardClick = (status: string) => {
    setTicketFilter(status);
    setCurrentView('tickets');
    setSidebarOpen(false);
  };

  // All views are now fullwidth
  const isFullwidthView = true;

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onCardClick={handleDashboardCardClick} />;
      case 'tickets':
        try {
          return <TicketList initialFilter={ticketFilter} />;
        } catch (error) {
          console.error('Erro ao renderizar TicketList:', error);
          return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-red-600 mb-4">Erro ao carregar atendimentos</h2>
              <p className="text-gray-600">Ocorreu um erro ao carregar a lista de atendimentos.</p>
              <p className="text-sm text-gray-500 mt-2">Verifique o console para mais detalhes.</p>
            </div>
          );
        }
      case 'customers':
        return <CustomerList />;
      case 'reports':
        return <Reports />;
      case 'notifications':
        return (
          <div className="bg-gray-900 rounded-xl shadow-sm border border-gray-700 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Notificações</h2>
            <p className="text-gray-300">Central de notificações em desenvolvimento...</p>
          </div>
        );
      case 'settings':
        return (
          <div className="bg-gray-900 rounded-xl shadow-sm border border-gray-700 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Configurações</h2>
            <p className="text-gray-300">Configurações do sistema em desenvolvimento...</p>
          </div>
        );
      default:
        return <Dashboard onCardClick={handleDashboardCardClick} />;
    }
  };

  return (
    <div className="min-h-screen bg-black flex">
      {!isFullwidthView && (
        <Sidebar
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
          currentView={currentView}
          onViewChange={handleViewChange}
        />
      )}
      
      <div className={`flex-1 flex flex-col ${!isFullwidthView ? 'lg:ml-72' : ''}`}>
        <Header
          onSidebarToggle={() => setSidebarOpen(!sidebarOpen)}
          title={viewTitles[currentView as keyof typeof viewTitles]}
          showSidebar={!isFullwidthView}
          onViewChange={handleViewChange}
          currentView={currentView}
        />
        
        <main className="flex-1 p-6 bg-gray-50">
          {renderContent()}
        </main>
      </div>

      {/* Mobile sidebar overlay for fullwidth views */}
      {isFullwidthView && (
        <>
          {sidebarOpen && (
            <div 
              className="fixed inset-0 bg-black bg-opacity-75 z-40"
              onClick={() => setSidebarOpen(false)}
            />
          )}
          <div className={`
            fixed left-0 top-0 h-full bg-gray-900 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out border-r border-gray-700
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            w-72 flex flex-col
          `}>
            <Sidebar
              isOpen={sidebarOpen}
              onToggle={() => setSidebarOpen(!sidebarOpen)}
              currentView={currentView}
              onViewChange={handleViewChange}
            />
          </div>
        </>
      )}
    </div>
  );
}

export default App;