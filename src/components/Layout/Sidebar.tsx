import React from 'react';
import { 
  Home, 
  Ticket, 
  Users, 
  BarChart3, 
  Settings, 
  Bell,
  Menu,
  X
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  currentView: string;
  onViewChange: (view: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'tickets', label: 'Atendimentos', icon: Ticket },
  { id: 'customers', label: 'Clientes', icon: Users },
  { id: 'reports', label: 'Relatórios', icon: BarChart3 },
  { id: 'notifications', label: 'Notificações', icon: Bell },
  { id: 'settings', label: 'Configurações', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  onToggle, 
  currentView, 
  onViewChange 
}) => {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed left-0 top-0 h-full bg-gray-900 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out border-r border-gray-700
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:shadow-none
        w-72 flex flex-col
      `}>
        {/* Header */}
        <div className="p-6 border-b border-gray-700 flex items-center justify-between">
          <h1 className="text-xl font-bold text-white">
            AtendPro
          </h1>
          <button
            onClick={onToggle}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-800 transition-all duration-200"
          >
            <X size={20} className="text-gray-300" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-6 space-y-3">
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`
                  w-full flex items-center space-x-4 p-4 rounded-xl transition-all duration-200 group
                  ${isActive 
                    ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-600/30 transform scale-105' 
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white hover:transform hover:scale-102'
                  }
                `}
              >
                <Icon size={22} className={isActive ? 'text-white' : 'text-gray-400 group-hover:text-red-400'} />
                <span className="font-semibold text-base">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-6 border-t border-gray-700">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-red-700 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-base">A</span>
            </div>
            <div>
              <p className="text-base font-semibold text-white">Admin</p>
              <p className="text-sm text-gray-400">admin@empresa.com</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};