import React, { useState } from 'react';
import { User, Phone, Building, Plus, CreditCard as Edit, Trash2, Search } from 'lucide-react';
import { Customer } from '../../types';
import { CustomerModal } from './CustomerModal';
import { useCustomers } from '../../hooks/useCustomers';

export const CustomerList: React.FC = () => {
  const { customers, loading, addCustomer, updateCustomer, deleteCustomer } = useCustomers();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (customer.company && customer.company.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleCreateCustomer = () => {
    setSelectedCustomer(null);
    setIsModalOpen(true);
  };

  const handleEditCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsModalOpen(true);
  };

  const handleSaveCustomer = (customerData: Omit<Customer, 'id'>) => {
    console.log('CustomerList - handleSaveCustomer called with:', customerData);
    if (selectedCustomer) {
      return updateCustomer(selectedCustomer.id, customerData);
    } else {
      return addCustomer(customerData);
    }
  };

  const handleDeleteCustomer = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este cliente?')) {
      deleteCustomer(id);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Clientes</h2>
          <p className="text-lg text-gray-600">Gerencie todos os clientes cadastrados</p>
        </div>
        <button
          onClick={handleCreateCustomer}
          className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center space-x-3 shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 transform hover:scale-105"
        >
          <Plus size={22} />
          <span className="font-semibold">Novo Cliente</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        <div className="relative max-w-lg">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
          <input
            type="text"
            placeholder="Buscar clientes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12 pr-4 py-3 w-full border border-gray-300 bg-white text-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-500 transition-all duration-200"
          />
        </div>
      </div>

      {/* Customers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
        {filteredCustomers.map(customer => (
          <div key={customer.id} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl hover:shadow-blue-600/20 hover:border-blue-600/60 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center border border-blue-200">
                  <User size={24} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{customer.name}</h3>
                  {customer.company && (
                    <p className="text-sm text-gray-600">{customer.company}</p>
                  )}
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleEditCustomer(customer)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  title="Editar cliente"
                >
                  <Edit size={16} className="text-gray-500 hover:text-blue-600" />
                </button>
                <button
                  onClick={() => handleDeleteCustomer(customer.id)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  title="Excluir cliente"
                >
                  <Trash2 size={16} className="text-gray-500 hover:text-red-600" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-gray-700">
                <Phone size={16} className="text-gray-500" />
                <span>{customer.phone}</span>
              </div>
              {customer.company && (
                <div className="flex items-center space-x-2 text-sm text-gray-700">
                  <Building size={16} className="text-gray-500" />
                  <span className="truncate">{customer.company}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredCustomers.length === 0 && (
        <div className="text-center py-12">
          <User size={48} className="text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">
            {searchTerm ? 'Nenhum cliente encontrado' : 'Nenhum cliente cadastrado'}
          </p>
          <p className="text-gray-500 mt-2">
            {searchTerm 
              ? 'Tente ajustar o termo de busca' 
              : 'Comece criando seu primeiro cliente'
            }
          </p>
          {!searchTerm && (
            <button
              onClick={handleCreateCustomer}
              className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/25"
            >
              Criar Primeiro Cliente
            </button>
          )}
        </div>
      )}

      {/* Modal */}
      <CustomerModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        customer={selectedCustomer}
        onSave={handleSaveCustomer}
      />
    </div>
  );
};