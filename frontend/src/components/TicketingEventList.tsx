import styled from "styled-components";
import { useState } from "react";
import TicketingList from "./TicketingList";
import { useNavigate } from "react-router-dom";

interface TicketingEvent {
  id: number;
  time: string;
  title: string;
  subtitle: string;
  posterUrl?: string;
  type: 'musical' | 'play' | 'concert';
}

interface TicketingEventListProps {
  selectedDate: Date;
}

const TicketingEventList = ({ selectedDate }: TicketingEventListProps) => {
  const navigate = useNavigate();

  const handleEventClick = (event: TicketingEvent) => {
    navigate(`/ticketing/${event.id}`);
  };

  // 선택된 날짜에 해당하는 이벤트를 필터링하는 로직
  const getEventsForDate = (date: Date): TicketingEvent[] => {
    // 실제로는 API 호출이나 데이터베이스에서 해당 날짜의 이벤트를 가져와야 함
    // 현재는 샘플 데이터를 반환
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    // 2025년 7월 21일인 경우에만 샘플 데이터 반환
    // 다른 모든 날짜는 빈 배열 반환 (empty message 표시)
    if (year === 2025 && month === 7 && day === 21) {
      return [
        {
          id: 1,
          time: "11:00",
          title: "멤피스",
          subtitle: "4차 - [뮤지컬] 멤피스",
          posterUrl: undefined,
          type: "musical" as const,
        },
        {
          id: 2,
          time: "14:00",
          title: "위키드",
          subtitle: "2차 - [연극] 우리 노래방...",
          posterUrl: undefined,
          type: "play" as const,
        },
        {
          id: 2,
          time: "14:00",
          title: "위키드",
          subtitle: "2차 - [연극] 우리 노래방...",
          posterUrl: undefined,
          type: "play" as const,
        }
      ];
    }
    
    // 모든 다른 날짜는 빈 배열 반환
    return [];
  };

  const formatDateString = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const events = getEventsForDate(selectedDate);
  const dateString = formatDateString(selectedDate);

  return (
    <TicketingList
      date={dateString}
      events={events}
      onEventClick={handleEventClick}
    />
  );
};

export default TicketingEventList; 