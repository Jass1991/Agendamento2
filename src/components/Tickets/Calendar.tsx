import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CalendarProps {
  selectedDate: string;
  onDateSelect: (date: string) => void;
  ticketDates: string[];
}

export const Calendar: React.FC<CalendarProps> = ({ 
  selectedDate, 
  onDateSelect, 
  ticketDates 
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const today = new Date();
  const selected = new Date(selectedDate);

  // Get first day of the month and number of days
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
  const lastDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
  const firstDayWeekday = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  // Month names in Portuguese
  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  // Day names in Portuguese
  const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev);
      if (direction === 'prev') {
        newMonth.setMonth(prev.getMonth() - 1);
      } else {
        newMonth.setMonth(prev.getMonth() + 1);
      }
      return newMonth;
    });
  };

  const handleDateClick = (day: number) => {
    const clickedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const dateString = clickedDate.toISOString().split('T')[0];
    onDateSelect(dateString);
  };

  const hasTicketsOnDate = (day: number) => {
    const dateString = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
      .toISOString().split('T')[0];
    return ticketDates.some(ticketDate => ticketDate.startsWith(dateString));
  };

  const isToday = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (day: number) => {
    const dateString = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
      .toISOString().split('T')[0];
    return dateString === selectedDate;
  };

  // Generate calendar days
  const calendarDays = [];
  
  // Empty cells for days before the first day of the month
  for (let i = 0; i < firstDayWeekday; i++) {
    calendarDays.push(null);
  }
  
  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Calendário</h3>
        
        {/* Month Navigation */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => navigateMonth('prev')}
            className="p-3 rounded-xl hover:bg-gray-100 transition-all duration-200 hover:scale-110"
          >
            <ChevronLeft size={22} className="text-gray-600 hover:text-blue-600" />
          </button>
          
          <h4 className="text-base font-bold text-gray-800 text-center">
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </h4>
          
          <button
            onClick={() => navigateMonth('next')}
            className="p-3 rounded-xl hover:bg-gray-100 transition-all duration-200 hover:scale-110"
          >
            <ChevronRight size={22} className="text-gray-600 hover:text-blue-600" />
          </button>
        </div>

        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {dayNames.map(day => (
            <div key={day} className="text-center text-sm font-semibold text-gray-600 py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {calendarDays.map((day, index) => {
            if (day === null) {
              return <div key={index} className="h-12" />;
            }

            const hasTickets = hasTicketsOnDate(day);
            const todayClass = isToday(day);
            const selectedClass = isSelected(day);

            return (
              <button
                key={day}
                onClick={() => handleDateClick(day)}
                className={`
                  h-12 w-full rounded-xl text-sm font-semibold transition-all duration-200 relative hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-500
                  ${selectedClass 
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/30 ring-2 ring-blue-400' 
                    : todayClass
                    ? 'bg-gray-100 text-gray-800 border-2 border-gray-400'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-800 hover:border hover:border-blue-400'
                  }
                `}
              >
                {day}
                {hasTickets && (
                  <div className={`
                    absolute bottom-1 right-1 w-3 h-3 rounded-full shadow-lg
                    ${selectedClass ? 'bg-white' : 'bg-blue-500 animate-pulse'}
                  `} />
                )}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-4 flex items-center justify-center space-x-3 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
            <span className="font-medium">Atendimentos</span>
          </div>
        </div>
      </div>
    </div>
  );
};