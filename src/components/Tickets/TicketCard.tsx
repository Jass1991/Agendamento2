import React from 'react';
import { Clock, User, CreditCard as Edit, Trash2, Tag, Calendar, Play, CheckCircle } from 'lucide-react';
import { Ticket } from '../../types';

interface TicketCardProps {
  ticket: Ticket;
  onEdit: (ticket: Ticket) => void;
  onDelete: (id: string) => void;
  onAttend?: (ticket: Ticket) => void;
  onFinalize?: (ticket: Ticket) => void;
}

const statusColors = {
  open: 'bg-blue-50 text-blue-600 border-blue-200',
  'in-progress': 'bg-yellow-50 text-yellow-600 border-yellow-200',
  resolved: 'bg-green-50 text-green-600 border-green-200',
  closed: 'bg-gray-50 text-gray-600 border-gray-200',
};

const priorityColors = {
  low: 'bg-blue-50 text-blue-600',
  medium: 'bg-yellow-50 text-yellow-600',
  high: 'bg-orange-50 text-orange-600',
  urgent: 'bg-red-50 text-red-600',
};

const statusLabels = {
  open: 'Aberto',
  'in-progress': 'Em Andamento',
  resolved: 'Resolvido',
  closed: 'Fechado',
};

const priorityLabels = {
  low: 'Baixa',
  medium: 'Média',
  high: 'Alta',
  urgent: 'Urgente',
};

export const TicketCard: React.FC<TicketCardProps> = ({ ticket, onEdit, onDelete, onAttend, onFinalize }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleAttend = () => {
    if (onAttend) {
      onAttend(ticket);
    }
  };

  const handleFinalize = () => {
    if (onFinalize) {
      onFinalize(ticket);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl hover:shadow-blue-600/20 hover:border-blue-600/60 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
            {ticket.title}
          </h3>
          <p className="text-base text-gray-600 mb-4 line-clamp-2">
            {ticket.description}
          </p>
        </div>
        <div className="flex items-center space-x-2 ml-4">
          <button
            onClick={() => onEdit(ticket)}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-all duration-200 hover:scale-110 opacity-0 group-hover:opacity-100"
          >
            <Edit size={16} className="text-gray-500 hover:text-blue-600" />
          </button>
          <button
            onClick={() => onDelete(ticket.id)}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-all duration-200 hover:scale-110 opacity-0 group-hover:opacity-100"
          >
            <Trash2 size={16} className="text-gray-500 hover:text-red-600" />
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mb-4 flex gap-2">
        {/* Attend Button for Open Tickets */}
        {ticket.status === 'open' && onAttend && (
          <button
            onClick={handleAttend}
            className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 transform hover:scale-105 font-medium text-sm"
          >
            <Play size={16} />
            <span>Atender</span>
          </button>
        )}
        
        {/* Finalize Button for In-Progress Tickets */}
        {ticket.status === 'in-progress' && onFinalize && (
          <button
            onClick={handleFinalize}
            className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white px-3 py-2 rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg shadow-green-600/30 hover:shadow-xl hover:shadow-green-600/40 transform hover:scale-105 font-medium text-sm"
          >
            <CheckCircle size={16} />
            <span>Finalizar</span>
          </button>
        )}
        
        {/* Edit Button for Open and In-Progress */}
        {(ticket.status === 'open' || ticket.status === 'in-progress') && (
          <button
            onClick={() => onEdit(ticket)}
            className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 flex items-center justify-center space-x-2 font-medium text-sm"
          >
            <Edit size={16} />
            <span>Editar</span>
          </button>
        )}
      </div>

      {/* Status and Priority */}
      <div className="flex items-center space-x-3 mb-5">
        <span className={`px-3 py-2 rounded-full text-sm font-semibold border ${statusColors[ticket.status]}`}>
          {statusLabels[ticket.status]}
        </span>
        <span className={`px-3 py-2 rounded-full text-sm font-semibold ${priorityColors[ticket.priority]}`}>
          {priorityLabels[ticket.priority]}
        </span>
      </div>

      {/* Customer */}
      <div className="flex items-center space-x-3 mb-4">
        <User size={18} className="text-gray-500" />
        <span className="text-base text-gray-700 font-medium">{ticket.customer.name}</span>
        {ticket.customer.company && (
          <span className="text-sm text-gray-500">• {ticket.customer.company}</span>
        )}
      </div>

      {/* Assigned To */}
      {ticket.assignedTo && (
        <div className="flex items-center space-x-3 mb-4">
          <User size={18} className="text-gray-500" />
          <span className="text-base text-gray-700">Atribuído a: <span className="font-medium">{ticket.assignedTo}</span></span>
        </div>
      )}

      {/* Service Date */}
      <div className="flex items-center space-x-3 mb-4">
        <Calendar size={18} className="text-gray-500" />
        <span className="text-base text-gray-700">
          Data do atendimento: <span className="font-medium text-blue-600">{formatDate(ticket.serviceDate)}</span>
        </span>
      </div>

      {/* Tags */}
      {ticket.tags.length > 0 && (
        <div className="flex items-start space-x-3 mb-4">
          <Tag size={18} className="text-gray-500 mt-1" />
          <div className="flex flex-wrap gap-2">
            {ticket.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm border border-gray-300 font-medium">
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-200">
        <div className="flex items-center space-x-1">
          <Clock size={14} />
          <span className="font-medium">Criado em {formatDate(ticket.createdAt)}</span>
        </div>
        {ticket.updatedAt !== ticket.createdAt && (
          <span className="font-medium">Atualizado em {formatDate(ticket.updatedAt)}</span>
        )}
      </div>
    </div>
  );
};