import React from 'react';
import { Ticket, Users, Clock, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';
import { StatsCard } from './StatsCard';
import { useTickets } from '../../hooks/useTickets';

interface DashboardProps {
  onCardClick: (status: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onCardClick }) => {
  const { tickets, loading } = useTickets();

  // Calculate real stats from tickets
  const stats = {
    totalTickets: tickets.length,
    openTickets: tickets.filter(t => t.status === 'open').length,
    inProgressTickets: tickets.filter(t => t.status === 'in-progress').length,
    resolvedTickets: tickets.filter(t => t.status === 'resolved').length,
    closedTickets: tickets.filter(t => t.status === 'closed').length,
  };

  // Calculate average response time (mock calculation based on tickets)
  const avgResponseTime = tickets.length > 0 ? '2.5h' : '0h';
  
  // Calculate customer satisfaction (mock based on resolved tickets)
  const customerSatisfaction = stats.resolvedTickets > 0 ? 4.7 : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total de Atendimentos"
          value={stats.totalTickets}
          icon={Ticket}
          color="blue"
          trend={{ value: '12%', isUp: true }}
          onClick={() => onCardClick('all')}
          clickable
        />
        <StatsCard
          title="Atendimentos Abertos"
          value={stats.openTickets}
          icon={AlertCircle}
          color="red"
          trend={{ value: '5%', isUp: false }}
          onClick={() => onCardClick('open')}
          clickable
        />
        <StatsCard
          title="Em Andamento"
          value={stats.inProgressTickets}
          icon={Clock}
          color="yellow"
          trend={{ value: '8%', isUp: true }}
          onClick={() => onCardClick('in-progress')}
          clickable
        />
        <StatsCard
          title="Resolvidos"
          value={stats.resolvedTickets}
          icon={CheckCircle}
          color="green"
          trend={{ value: '15%', isUp: true }}
          onClick={() => onCardClick('resolved')}
          clickable
        />
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Tempo Médio de Resposta</h3>
          <div className="text-3xl font-bold text-blue-600 mb-2">{avgResponseTime}</div>
          <p className="text-sm text-gray-600">Média das últimas 30 dias</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Satisfação do Cliente</h3>
          <div className="flex items-center space-x-2">
            <div className="text-3xl font-bold text-blue-600">{customerSatisfaction}</div>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`text-2xl ${
                    i < Math.floor(customerSatisfaction) ? 'text-yellow-500' : 'text-gray-300'
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-2">Base de {stats.resolvedTickets} avaliações</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Atividades Recentes</h3>
        <div className="space-y-4">
          {tickets.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">Nenhuma atividade recente</p>
              <p className="text-sm text-gray-500 mt-1">Crie seu primeiro atendimento para ver as atividades</p>
            </div>
          ) : (
            tickets.slice(0, 4).map((ticket, index) => {
              const getActivityType = (status: string) => {
                switch (status) {
                  case 'open': return { text: 'Novo atendimento criado', color: 'bg-blue-500' };
                  case 'in-progress': return { text: 'Atendimento em andamento', color: 'bg-yellow-500' };
                  case 'resolved': return { text: 'Atendimento resolvido', color: 'bg-green-500' };
                  case 'closed': return { text: 'Atendimento fechado', color: 'bg-gray-400' };
                  default: return { text: 'Atendimento atualizado', color: 'bg-blue-500' };
                }
              };

              const activity = getActivityType(ticket.status);
              const timeAgo = new Date(ticket.updatedAt).toLocaleString('pt-BR', {
                day: '2-digit',
                month: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
              });

              return (
                <div key={ticket.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className={`w-2 h-2 rounded-full ${activity.color}`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">
                      {activity.text}: {ticket.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      {ticket.customer.name} • {timeAgo}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Quick Stats Summary */}
      {tickets.length > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-white rounded-xl border border-blue-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Resumo Rápido</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600">{stats.totalTickets}</div>
              <div className="text-sm text-gray-600">Total</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-500">{stats.openTickets}</div>
              <div className="text-sm text-gray-600">Abertos</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-500">{stats.inProgressTickets}</div>
              <div className="text-sm text-gray-600">Em Andamento</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-500">{stats.resolvedTickets}</div>
              <div className="text-sm text-gray-600">Resolvidos</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};