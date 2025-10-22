import React from 'react';
import { Menu, Bell, Search, Home, Ticket, Users, BarChart3, Settings } from 'lucide-react';

interface HeaderProps {
  onSidebarToggle: () => void;
  title: string;
  showSidebar?: boolean;
  onViewChange?: (view: string) => void;
  currentView?: string;
}

const quickNavItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'tickets', label: 'Atendimentos', icon: Ticket },
  { id: 'customers', label: 'Clientes', icon: Users },
  { id: 'reports', label: 'Relatórios', icon: BarChart3 },
  { id: 'notifications', label: 'Notificações', icon: Bell },
  { id: 'settings', label: 'Configurações', icon: Settings },
];

export const Header: React.FC<HeaderProps> = ({ 
  onSidebarToggle, 
  title, 
  showSidebar = true,
  onViewChange,
  currentView 
}) => {
  return (
    <header className="bg-white shadow-lg border-b border-gray-200 h-20 flex items-center justify-between px-8 backdrop-blur-sm">
      <div className="flex items-center space-x-4">
        <button
          onClick={onSidebarToggle}
          className={`${showSidebar ? 'lg:hidden' : ''} p-3 rounded-xl hover:bg-gray-100 transition-all duration-200`}
        >
          <Menu size={22} className="text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
        
        {/* Quick Navigation - always show for fullwidth layout */}
        {onViewChange && (
          <div className="hidden md:flex items-center space-x-2 ml-8">
            {quickNavItems.map(item => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`
                    flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200
                    ${isActive 
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/30' 
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                    }
                  `}
                >
                  <Icon size={18} />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex items-center space-x-6">
        {/* Search Bar */}
        <div className="relative hidden md:block">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
          <input
            type="text"
            placeholder="Buscar atendimentos..."
            className="pl-12 pr-6 py-3 border border-gray-300 bg-white text-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80 placeholder-gray-500 transition-all duration-200 focus:shadow-lg focus:shadow-blue-500/20"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-3 rounded-xl hover:bg-gray-100 transition-all duration-200 group">
          <Bell size={22} className="text-gray-600 group-hover:text-blue-600" />
          <span className="absolute -top-1 -right-1 w-6 h-6 bg-blue-500 text-white rounded-full text-xs flex items-center justify-center font-semibold shadow-lg">
            3
          </span>
        </button>
      </div>
    </header>
  );
};