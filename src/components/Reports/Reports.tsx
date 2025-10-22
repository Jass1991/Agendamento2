import React from 'react';
import { BarChart3, TrendingUp, Clock, Users } from 'lucide-react';

export const Reports: React.FC = () => {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Relatórios</h2>
        <p className="text-lg text-gray-600">Análise detalhada dos atendimentos</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-8">
        {/* Performance Chart */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 hover:shadow-xl hover:shadow-blue-600/10 transition-all duration-300">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Performance Mensal</h3>
          <div className="h-80 flex items-center justify-center bg-gray-50 rounded-xl border border-gray-200">
            <div className="text-center">
              <BarChart3 size={64} className="text-gray-400 mx-auto mb-4" />
              <p className="text-lg text-gray-600 font-medium">Gráfico de Performance</p>
            </div>
          </div>
        </div>

        {/* Response Time */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 hover:shadow-xl hover:shadow-blue-600/10 transition-all duration-300">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Tempo de Resposta</h3>
          <div className="h-80 flex items-center justify-center bg-gray-50 rounded-xl border border-gray-200">
            <div className="text-center">
              <Clock size={64} className="text-gray-400 mx-auto mb-4" />
              <p className="text-lg text-gray-600 font-medium">Gráfico de Tempo</p>
            </div>
          </div>
        </div>

        {/* Customer Satisfaction */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 hover:shadow-xl hover:shadow-blue-600/10 transition-all duration-300">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Satisfação do Cliente</h3>
          <div className="h-80 flex items-center justify-center bg-gray-50 rounded-xl border border-gray-200">
            <div className="text-center">
              <TrendingUp size={64} className="text-gray-400 mx-auto mb-4" />
              <p className="text-lg text-gray-600 font-medium">Gráfico de Satisfação</p>
            </div>
          </div>
        </div>

        {/* Team Performance */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 hover:shadow-xl hover:shadow-blue-600/10 transition-all duration-300">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Performance da Equipe</h3>
          <div className="h-80 flex items-center justify-center bg-gray-50 rounded-xl border border-gray-200">
            <div className="text-center">
              <Users size={64} className="text-gray-400 mx-auto mb-4" />
              <p className="text-lg text-gray-600 font-medium">Gráfico da Equipe</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};