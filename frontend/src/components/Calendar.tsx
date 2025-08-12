import React from 'react';
import styled from 'styled-components';

interface CalendarProps {
  isOpen: boolean;
  onClose: () => void;
  onDateSelect: (date: Date) => void;
  currentMonth: Date;
  goToPreviousMonth: () => void;
  goToNextMonth: () => void;
  goToToday: () => void;
  clearDate: () => void;
  getDaysInMonth: (date: Date) => Array<{ date: Date; isCurrentMonth: boolean }>;
  isToday: (date: Date) => boolean;
  isSelected: (date: Date) => boolean;
}

const CalendarContainer = styled.div<{ isOpen: boolean }>`
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: -100%;
  background: #ffffff;
  border: 1px solid #8b6852;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  z-index: 1000;
  display: ${props => props.isOpen ? 'flex' : 'none'};
  flex-direction: column;
  padding: 16px;
  width: 200%;
  aspect-ratio: 0.8;
  overflow: hidden;
`;

const CalendarHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  flex-shrink: 0;
`;

const CalendarTitle = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #77513a;
`;

const CalendarNav = styled.div`
  display: flex;
  gap: 6px;
`;

const CalendarNavButton = styled.button`
  width: 28px;
  height: 28px;
  border: 1px solid #8b6852;
  border-radius: 6px;
  background: #ffffff;
  color: #77513a;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: bold;
  transition: all 0.2s ease;

  &:hover {
    background: #f8f8f8;
    border-color: #77513a;
    transform: scale(1.05);
  }
`;

const CalendarWeekdays = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
  margin-bottom: 8px;
  flex-shrink: 0;
`;

const CalendarWeekday = styled.div`
  text-align: center;
  font-size: 12px;
  font-weight: 600;
  color: #8b6852;
  padding: 6px 2px;
`;

const CalendarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
  flex: 1;
  min-height: 0;
`;

const CalendarDay = styled.button<{ isCurrentMonth: boolean; isSelected: boolean; isToday: boolean }>`
  width: 100%;
  aspect-ratio: 1;
  border: none;
  border-radius: 6px;
  background: ${props => {
    if (props.isSelected) return '#8b6852';
    if (props.isToday) return '#f0e6d9';
    return 'transparent';
  }};
  color: ${props => {
    if (props.isSelected) return '#ffffff';
    if (props.isCurrentMonth) return '#77513a';
    return '#c0c0c0';
  }};
  cursor: ${props => props.isCurrentMonth ? 'pointer' : 'default'};
  font-size: 12px;
  font-weight: ${props => props.isSelected || props.isToday ? '600' : '400'};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: ${props => props.isCurrentMonth ? '#f0e6d9' : 'transparent'};
  }
`;

const Calendar: React.FC<CalendarProps> = ({
  isOpen,
  onClose,
  onDateSelect,
  currentMonth,
  goToPreviousMonth,
  goToNextMonth,
  goToToday,
  clearDate,
  getDaysInMonth,
  isToday,
  isSelected,
}) => {
  if (!isOpen) return null;

  return (
    <CalendarContainer isOpen={isOpen}>
      <CalendarHeader>
        <CalendarTitle>
          {currentMonth.getFullYear()}년 {String(currentMonth.getMonth() + 1).padStart(2, '0')}월
        </CalendarTitle>
        <CalendarNav>
          <CalendarNavButton onClick={(e) => { e.stopPropagation(); goToPreviousMonth(); }}>
            ‹
          </CalendarNavButton>
          <CalendarNavButton onClick={(e) => { e.stopPropagation(); goToNextMonth(); }}>
            ›
          </CalendarNavButton>
        </CalendarNav>
      </CalendarHeader>
      
      <CalendarWeekdays>
        {['일', '월', '화', '수', '목', '금', '토'].map(day => (
          <CalendarWeekday key={day}>{day}</CalendarWeekday>
        ))}
      </CalendarWeekdays>
      
      <CalendarGrid>
        {getDaysInMonth(currentMonth).map((dayData, index) => (
          <CalendarDay
            key={index}
            isCurrentMonth={dayData.isCurrentMonth}
            isSelected={isSelected(dayData.date)}
            isToday={isToday(dayData.date)}
            onClick={(e) => { e.stopPropagation(); onDateSelect(dayData.date); }}
          >
            {dayData.date.getDate()}
          </CalendarDay>
        ))}
      </CalendarGrid>
    </CalendarContainer>
  );
};

export default Calendar;
