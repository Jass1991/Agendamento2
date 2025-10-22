import React from 'react';
import { Divide as LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: 'blue' | 'green' | 'yellow' | 'red';
  trend?: {
    value: string;
    isUp: boolean;
  };
  onClick?: () => void;
  clickable?: boolean;
}

const colorClasses = {
  blue: 'bg-blue-50 text-blue-600 border-blue-200',
  green: 'bg-green-50 text-green-600 border-green-200',
  yellow: 'bg-yellow-50 text-yellow-600 border-yellow-200',
  red: 'bg-red-50 text-red-600 border-red-200',
};

export const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  value, 
  icon: Icon, 
  color, 
  trend,
  onClick,
  clickable = false
}) => {
  const baseClasses = "bg-white rounded-xl shadow-sm border border-gray-200 p-6 transition-all duration-200";
  const interactiveClasses = clickable 
    ? "hover:shadow-lg hover:shadow-blue-600/10 hover:scale-105 cursor-pointer transform hover:border-blue-600/50" 
    : "hover:shadow-md";

  const handleClick = () => {
    if (clickable && onClick) {
      onClick();
    }
  };

  return (
    <div 
      className={`${baseClasses} ${interactiveClasses}`}
      onClick={handleClick}
      role={clickable ? "button" : undefined}
      tabIndex={clickable ? 0 : undefined}
      onKeyDown={(e) => {
        if (clickable && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
          {trend && (
            <div className="flex items-center mt-2">
              <span className={`text-sm font-medium ${
                trend.isUp ? 'text-green-600' : 'text-red-600'
              }`}>
                {trend.isUp ? '↗' : '↘'} {trend.value}
              </span>
              <span className="text-xs text-gray-500 ml-1">vs. mês anterior</span>
            </div>
          )}
          {clickable && (
            <p className="text-xs text-blue-600 mt-2 opacity-75">Clique para ver detalhes</p>
          )}
        </div>
        <div className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center ${colorClasses[color]} ${
          clickable ? 'group-hover:scale-110 transition-transform' : ''
        }`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
};