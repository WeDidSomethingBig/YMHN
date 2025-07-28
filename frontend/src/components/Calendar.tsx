import styled from 'styled-components';
import { useState } from 'react';

const CalendarWrapper = styled.div`
  width: 100%;
  background: #fff;
  border-radius: 0.625rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  padding: 0;
  position: relative;
  box-sizing: border-box;
`;

const CalendarHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 3.5rem;
  border-radius: 0.625rem 0.625rem 0 0;
  background: #fff;
  border-bottom: 1px solid #8B6852;
  position: relative;
`;

const MonthNavBtn = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #8B6852;
  cursor: pointer;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  min-width: 2.75rem;
  min-height: 2.75rem;
  &:first-child { left: 1.5rem; }
  &:last-child { right: 1.5rem; }

  @media (max-width: 360px) {
    font-size: 1.25rem;
    &:first-child { left: 1rem; }
    &:last-child { right: 1rem; }
  }
`;

const MonthTitle = styled.div`
  font-family: 'Pretendard', sans-serif;
  font-weight: 700;
  font-size: 1.5rem;
  color: #8B6852;

  @media (max-width: 360px) {
    font-size: 1.25rem;
  }
`;

const WeekDays = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0 1rem;
  margin-top: 0.5rem;
`;

const WeekDay = styled.div<{ color?: string }>`
  width: calc(100% / 7);
  text-align: center;
  font-family: 'Pretendard', sans-serif;
  font-weight: 600;
  font-size: 1rem;
  color: ${props => props.color || '#8B6852'};

  @media (max-width: 360px) {
    font-size: 0.875rem;
  }
`;

const CalendarGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  padding: 0 0.5rem 1rem 0.5rem;
`;

const CalendarDay = styled.div<{
  isCurrentMonth?: boolean;
  isSelected?: boolean;
  hasEvent?: boolean;
  isToday?: boolean;
  isSunday?: boolean;
  isSaturday?: boolean;
}>`
  width: calc(100% / 7);
  height: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Pretendard', sans-serif;
  font-weight: 600;
  font-size: 1.25rem;
  color: ${({isCurrentMonth, isSunday, isSaturday}) =>
    !isCurrentMonth ? '#909090' : isSunday ? '#FF2E3F' : isSaturday ? '#FFCA08' : '#8B6852'};
  background: ${({isSelected, isToday}) =>
    isSelected ? '#FEECAA' : isToday ? '#FFF4CE' : 'transparent'};
  border-radius: 0.75rem;
  margin: 0;
  position: relative;
  letter-spacing: -0.02em;
  border: ${({isSelected}) => isSelected ? '3px solid #FEECAA' : 'none'};
  box-sizing: border-box;
  cursor: pointer;
  transition: background 0.2s, border 0.2s;
  min-height: 2.75rem;

  &::after {
    content: ${({hasEvent}) => hasEvent ? "'🐾'" : "''"};
    position: absolute;
    bottom: 0.25rem;
    right: 0.5rem;
    font-size: 0.75rem;
  }

  @media (max-width: 360px) {
    height: 2.5rem;
    font-size: 1rem;
    min-height: 2.25rem;
    &::after {
      font-size: 0.625rem;
      bottom: 0.125rem;
      right: 0.375rem;
    }
  }
`;

interface CalendarProps {
  selectedDate?: Date;
  onDateSelect?: (date: Date) => void;
  events?: { date: string; count: number }[];
}

const Calendar = ({ selectedDate, onDateSelect, events = [] }: CalendarProps) => {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 6, 15)); // 2025년 7월 15일

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    const days = [];
    const current = new Date(startDate);
    while (days.length < 42) {
      days.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    return days;
  };

  const formatDate = (date: Date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  };

  const hasEvent = (date: Date) => {
    const dateStr = formatDate(date);
    return events.some(event => event.date === dateStr);
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date: Date) => {
    return selectedDate && date.toDateString() === selectedDate.toDateString();
  };

  const handleDateClick = (date: Date) => {
    onDateSelect?.(date);
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const days = getDaysInMonth(currentDate);
  const monthYear = `${currentDate.getFullYear()}년 ${currentDate.getMonth() + 1}월`;
  const weekDayColors = ['#FF2E3F', '#7F604C', '#8B6852', '#8B6852', '#8B6852', '#8B6852', '#FFCA08'];
  const weekDayLabels = ['일', '월', '화', '수', '목', '금', '토'];

  return (
    <CalendarWrapper>
      <CalendarHeader>
        <MonthNavBtn onClick={handlePrevMonth} style={{left:0}}>&lt;</MonthNavBtn>
        <MonthTitle>{monthYear}</MonthTitle>
        <MonthNavBtn onClick={handleNextMonth} style={{right:0}}>&gt;</MonthNavBtn>
      </CalendarHeader>
      <WeekDays>
        {weekDayLabels.map((label, idx) => (
          <WeekDay key={label} color={weekDayColors[idx]}>{label}</WeekDay>
        ))}
      </WeekDays>
      <CalendarGrid>
        {days.map((day, idx) => (
          <CalendarDay
            key={idx}
            isCurrentMonth={day.getMonth() === currentDate.getMonth()}
            isSelected={isSelected(day)}
            hasEvent={hasEvent(day)}
            isToday={isToday(day)}
            isSunday={idx % 7 === 0}
            isSaturday={idx % 7 === 6}
            onClick={() => handleDateClick(day)}
          >
            {day.getDate()}
          </CalendarDay>
        ))}
      </CalendarGrid>
    </CalendarWrapper>
  );
};

export default Calendar; 