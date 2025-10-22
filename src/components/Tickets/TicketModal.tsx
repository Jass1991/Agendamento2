import React, { useState, useEffect } from 'react';
import { X, Save, Plus, Calendar } from 'lucide-react';
import { Ticket, Customer } from '../../types';
import { useCustomers } from '../../hooks/useCustomers';

interface TicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  ticket?: Ticket | null;
  onSave: (ticket: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt'>) => void;
  preselectedDate?: string | null;
}

export const TicketModal: React.FC<TicketModalProps> = ({ 
  isOpen, 
  onClose, 
  ticket, 
  onSave,
  preselectedDate
}) => {
  const { customers } = useCustomers();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    customerId: '',
    status: 'open' as const,
    priority: 'medium' as const,
    category: 'general' as const,
    serviceDate: '',
    assignedTo: '',
    tags: [] as string[],
  });

  const [tagInput, setTagInput] = useState('');
  const [showNewCustomerForm, setShowNewCustomerForm] = useState(false);
  const [newCustomer, setNewCustomer] = useState({
    name: '',
    phone: '',
    company: '',
  });

  useEffect(() => {
    if (ticket) {
      setFormData({
        title: ticket.title,
        description: ticket.description,
        customerId: ticket.customer.id,
        status: ticket.status,
        priority: ticket.priority,
        category: ticket.category,
        serviceDate: ticket.serviceDate.slice(0, 16), // Format for datetime-local input
        assignedTo: ticket.assignedTo || '',
        tags: ticket.tags,
      });
    } else {
      // Set default time to 09:00 for new tickets
      const defaultTime = preselectedDate ? `${preselectedDate}T09:00` : '';
      setFormData({
        title: '',
        description: '',
        customerId: '',
        status: 'open',
        priority: 'medium',
        category: 'general',
        serviceDate: defaultTime,
        assignedTo: '',
        tags: [],
      });
    }
    setShowNewCustomerForm(false);
    setNewCustomer({ name: '', phone: '', company: '' });
  }, [ticket, isOpen, preselectedDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('🔄 Submetendo formulário de atendimento...');
    
    let customer: Customer;
    
    if (showNewCustomerForm) {
      console.log('📝 Criando novo cliente no atendimento');
      // Create new customer
      customer = {
        id: 'new', // Will be created in the database
        name: newCustomer.name,
        phone: newCustomer.phone,
        company: newCustomer.company || undefined,
      };
    } else {
      const existingCustomer = customers.find(c => c.id === formData.customerId);
      if (!existingCustomer) {
        console.log('❌ Cliente não encontrado');
        alert('Por favor, selecione um cliente válido');
        return;
      }
      customer = existingCustomer;
    }

    const ticketData = {
      title: formData.title,
      description: formData.description,
      customer,
      status: formData.status,
      priority: formData.priority,
      category: formData.category,
      serviceDate: formData.serviceDate,
      assignedTo: formData.assignedTo || undefined,
      tags: formData.tags,
    };

    console.log('📤 Enviando dados do atendimento:', ticketData);
    onSave(ticketData);
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!formData.tags.includes(tagInput.trim())) {
        setFormData(prev => ({
          ...prev,
          tags: [...prev.tags, tagInput.trim()]
        }));
      }
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">
            {ticket ? 'Editar Atendimento' : 'Novo Atendimento'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Título
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 bg-white text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-500"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descrição
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 bg-white text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-500"
              required
            />
          </div>

          {/* Customer Selection */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Cliente
              </label>
              <button
                type="button"
                onClick={() => setShowNewCustomerForm(!showNewCustomerForm)}
                className="text-sm text-blue-600 hover:text-blue-500 flex items-center space-x-1"
              >
                <Plus size={16} />
                <span>Novo Cliente</span>
              </button>
            </div>

            {showNewCustomerForm ? (
              <div className="border border-gray-300 rounded-lg p-4 space-y-3 bg-gray-50">
                <h4 className="font-medium text-gray-800">Criar Novo Cliente</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Nome *"
                    value={newCustomer.name}
                    onChange={(e) => setNewCustomer(prev => ({ ...prev, name: e.target.value }))}
                    className="px-3 py-2 border border-gray-300 bg-white text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-500"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Telefone *"
                    value={newCustomer.phone}
                    onChange={(e) => setNewCustomer(prev => ({ ...prev, phone: e.target.value }))}
                    className="px-3 py-2 border border-gray-300 bg-white text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-500"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Empresa (opcional)"
                    value={newCustomer.company}
                    onChange={(e) => setNewCustomer(prev => ({ ...prev, company: e.target.value }))}
                    className="px-3 py-2 border border-gray-300 bg-white text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-500"
                  />
                </div>
              </div>
            ) : (
              <select
                value={formData.customerId}
                onChange={(e) => setFormData(prev => ({ ...prev, customerId: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 bg-white text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required={!showNewCustomerForm}
              >
                <option value="">Selecione um cliente</option>
                {customers.map(customer => (
                  <option key={customer.id} value={customer.id}>
                    {customer.name} {customer.company && `(${customer.company})`}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Service Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar size={16} className="inline mr-2" />
              Data do Atendimento
            </label>
            <input
              type="datetime-local"
              value={formData.serviceDate}
              onChange={(e) => setFormData(prev => ({ ...prev, serviceDate: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 bg-white text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Grid for Status, Priority, Category */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as any }))}
                className="w-full px-3 py-2 border border-gray-300 bg-white text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="open">Aberto</option>
                <option value="in-progress">Em Andamento</option>
                <option value="resolved">Resolvido</option>
                <option value="closed">Fechado</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prioridade
              </label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData(prev => ({ ...prev, priority: e.target.value as any }))}
                className="w-full px-3 py-2 border border-gray-300 bg-white text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="low">Baixa</option>
                <option value="medium">Média</option>
                <option value="high">Alta</option>
                <option value="urgent">Urgente</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Categoria
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value as any }))}
                className="w-full px-3 py-2 border border-gray-300 bg-white text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="technical">Técnico</option>
                <option value="billing">Faturamento</option>
                <option value="general">Geral</option>
                <option value="complaint">Reclamação</option>
              </select>
            </div>
          </div>

          {/* Assigned To */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Atribuído a
            </label>
            <input
              type="text"
              value={formData.assignedTo}
              onChange={(e) => setFormData(prev => ({ ...prev, assignedTo: e.target.value }))}
              placeholder="Nome do responsável"
              className="w-full px-3 py-2 border border-gray-300 bg-white text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-500"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tags
            </label>
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleAddTag}
              placeholder="Digite uma tag e pressione Enter"
              className="w-full px-3 py-2 border border-gray-300 bg-white text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-500"
            />
            {formData.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-blue-50 text-blue-600 border border-blue-200 rounded-full text-sm flex items-center space-x-1"
                  >
                    <span>{tag}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="text-blue-600 hover:text-blue-500"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 border border-gray-300 bg-white rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 shadow-lg shadow-blue-600/25"
            >
              <Save size={18} />
              <span>{ticket ? 'Salvar' : 'Criar'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};