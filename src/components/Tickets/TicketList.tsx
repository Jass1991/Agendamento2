import React, { useState, useEffect } from 'react';
import { Plus, Filter, Download, Search } from 'lucide-react';
import { Ticket } from '../../types';
import { TicketCard } from './TicketCard';
import { TicketModal } from './TicketModal';
import { Calendar } from './Calendar';
import { useTickets } from '../../hooks/useTickets';

interface TicketListProps {
  initialFilter?: string;
}

export const TicketList: React.FC<TicketListProps> = ({ initialFilter = 'all' }) => {
  const { tickets, loading, addTicket, updateTicket, deleteTicket } = useTickets();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>(initialFilter);
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [showCalendar, setShowCalendar] = useState(true);
  const [selectedTicketDate, setSelectedTicketDate] = useState<string | null>(null);

  // Update status filter when initialFilter changes
  useEffect(() => {
    setStatusFilter(initialFilter);
  }, [initialFilter]);

  // Helper function to check if a ticket is on the selected date
  const isOnSelectedDate = (ticketDate: string) => {
    const ticketDateOnly = new Date(ticketDate).toISOString().split('T')[0];
    return ticketDateOnly === selectedDate;
  };

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.customer.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || ticket.priority === priorityFilter;
    const matchesDate = isOnSelectedDate(ticket.serviceDate);

    return matchesSearch && matchesStatus && matchesPriority && matchesDate;
  });

  // Get all dates that have tickets for the calendar
  const ticketDates = tickets.map(ticket => ticket.serviceDate);

  const handleCreateTicket = () => {
    setSelectedTicket(null);
    setSelectedTicketDate(selectedDate);
    setIsModalOpen(true);
  };

  const handleEditTicket = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setSelectedTicketDate(null); // Don't override when editing
    setIsModalOpen(true);
  };

  const handleSaveTicket = (ticketData: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (selectedTicket) {
      updateTicket(selectedTicket.id, ticketData);
    } else {
      addTicket(ticketData);
    }
    setIsModalOpen(false);
  };

  const handleAttendTicket = (ticket: Ticket) => {
    // Change status to in-progress
    if (window.confirm('Iniciar atendimento deste ticket?')) {
      updateTicket(ticket.id, { status: 'in-progress' });
    }
  };

  const handleFinalizeTicket = (ticket: Ticket) => {
    if (window.confirm('Finalizar este atendimento como resolvido?')) {
      updateTicket(ticket.id, { status: 'resolved' });
    }
  };

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
  };

  const getFilterTitle = () => {
    const selectedDateObj = new Date(selectedDate + 'T00:00:00');
    const today = new Date();
    const isToday = selectedDateObj.toDateString() === today.toDateString();
    
    const dateStr = isToday ? 'Hoje' : selectedDateObj.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
    
    let title = `Atendimentos de ${dateStr}`;

    if (statusFilter !== 'all') {
      const statusLabels = {
        open: 'Abertos',
        'in-progress': 'em Andamento',
        resolved: 'Resolvidos',
        closed: 'Fechados',
      };
      title = `Atendimentos ${statusLabels[statusFilter as keyof typeof statusLabels]} de ${dateStr}`;
    }
    
    return title;
  };

  const getFilterDescription = () => {
    let description = `Mostrando ${filteredTickets.length} atendimento(s)`;
    const selectedDateObj = new Date(selectedDate + 'T00:00:00');
    const dateStr = selectedDateObj.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
    description += ` para ${dateStr}`;
    
    if (statusFilter !== 'all') {
      const statusLabels = {
        open: 'abertos',
        'in-progress': 'em andamento',
        resolved: 'resolvidos',
        closed: 'fechados',
      };
      description += ` com status "${statusLabels[statusFilter as keyof typeof statusLabels]}"`;
    }
    
    return description;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 bg-white rounded-2xl border border-gray-200">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Debug: Log current state
  console.log('🔍 Estado atual do TicketList:', {
    tickets: tickets.length,
    filteredTickets: filteredTickets.length,
    loading,
    selectedDate,
    statusFilter,
    searchTerm
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">{getFilterTitle()}</h2>
          <p className="text-lg text-gray-600">
            {getFilterDescription()}
          </p>
        </div>
        <button
          onClick={handleCreateTicket}
          className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center space-x-3 shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 transform hover:scale-105"
        >
          <Plus size={22} />
          <span className="font-semibold">Novo Atendimento</span>
        </button>
      </div>

      {/* Calendar and Filters */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Calendar */}
        <div className="xl:col-span-1">
          <Calendar
            selectedDate={selectedDate}
            onDateSelect={handleDateSelect}
            ticketDates={ticketDates}
          />
        </div>

        {/* Filters */}
        <div className="xl:col-span-3 bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-800">Filtros</h3>
            <button
              onClick={() => {}}
              className="xl:hidden text-sm text-blue-600 hover:text-blue-500"
            >
              Filtros
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
            <input
              type="text"
              placeholder="Buscar atendimentos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 pr-4 py-3 w-full text-sm border border-gray-300 bg-white text-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-500 transition-all duration-200"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-3 text-sm border border-gray-300 bg-white text-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          >
            <option value="all">Todos os Status</option>
            <option value="open">Aberto</option>
            <option value="in-progress">Em Andamento</option>
            <option value="resolved">Resolvido</option>
            <option value="closed">Fechado</option>
          </select>

          {/* Priority Filter */}
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="px-4 py-3 text-sm border border-gray-300 bg-white text-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          >
            <option value="all">Todas as Prioridades</option>
            <option value="low">Baixa</option>
            <option value="medium">Média</option>
            <option value="high">Alta</option>
            <option value="urgent">Urgente</option>
          </select>

          {/* Export Button */}
          <button className="flex items-center justify-center space-x-2 px-4 py-3 text-sm border border-gray-300 bg-white text-gray-800 rounded-xl hover:bg-gray-50 transition-all duration-200 hover:border-blue-500">
            <Download size={18} />
            <span>Exportar</span>
          </button>
        </div>

          {/* Active Filter Indicator */}
          {statusFilter !== 'all' && (
            <div className="mt-4 flex items-center space-x-2">
            <span className="text-base text-gray-600">Filtro ativo:</span>
              <span className="px-4 py-2 bg-blue-50 text-blue-600 border border-blue-200 rounded-full text-sm font-semibold">
                Status: {statusFilter === 'open' ? 'Aberto' : statusFilter === 'in-progress' ? 'Em Andamento' : statusFilter === 'resolved' ? 'Resolvido' : 'Fechado'}
              </span>
            <button
              onClick={() => {
                setStatusFilter('all');
              }}
              className="text-sm text-blue-600 hover:text-blue-500 underline font-medium"
            >
                Limpar filtro
            </button>
          </div>
          )}
        </div>
      </div>

      {/* Tickets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredTickets.map(ticket => (
          <TicketCard
            key={ticket.id}
            ticket={ticket}
            onEdit={handleEditTicket}
            onDelete={deleteTicket}
            onAttend={handleAttendTicket}
            onFinalize={handleFinalizeTicket}
          />
        ))}
      </div>

      {filteredTickets.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-200">
          <p className="text-gray-600 text-xl font-semibold mb-2">
            {searchTerm || statusFilter !== 'all' || priorityFilter !== 'all'
              ? 'Nenhum atendimento encontrado'
              : 'Nenhum atendimento para esta data'
            }
          </p>
          <p className="text-gray-500 text-lg mt-2 mb-6">
            {searchTerm || statusFilter !== 'all' || priorityFilter !== 'all'
              ? 'Tente ajustar os filtros, selecionar outra data ou criar um novo atendimento'
              : 'Selecione outra data no calendário ou crie um novo atendimento para esta data'
            }
          </p>
          {!searchTerm && statusFilter === 'all' && priorityFilter === 'all' && (
            <button
              onClick={handleCreateTicket}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 transform hover:scale-105 font-semibold"
            >
              Criar Atendimento para Esta Data
            </button>
          )}
        </div>
      )}

      {/* Modal */}
      <TicketModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        ticket={selectedTicket}
        onSave={handleSaveTicket}
        preselectedDate={selectedTicketDate}
      />
    </div>
  );
};