import styled from "styled-components";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CalendarContainer = styled.div`
  background: #ffffff;
`;

// Month Navigation
const MonthNav = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 16px 20px;
  background: #ffffff;
`;

const MonthTitle = styled.div`
  font-size: 24px;
  font-weight: 500;
  color: #8b6852;
`;

const IconButton = styled.img`
  width: 16px;
  height: 16px;
  cursor: pointer;
`;

const WeekDays = styled.div`
  display: flex;
  justify-content: space-between;

  width: 100%;
`;

const WeekDay = styled.div<{ color?: string }>`
  width: 100%;
  text-align: center;
  font-size: 16px;
  font-weight: bold;
  color: ${(props) => props.color || "#8b6852"};
`;

const DayCellText = styled.div`
  width: 100%;
  height: 49px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

// Month View
const MonthContainer = styled.div`
  background: #ffffff;
`;

const MonthGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
`;

const MonthDayCell = styled.div<{
  selected?: boolean;
  hasEvents?: boolean;
  isOtherMonth?: boolean;
  isLastRow?: boolean;
  isLastInRow?: boolean;
  isToday?: boolean;
}>`
  width: 100%;
  height: 50px;
  font-size: 20px;
  font-weight: 500;
  color: ${(props) => (props.isOtherMonth ? "#ccc" : "#8b6852")};
  position: relative;
  background: ${(props) => {
    if (props.isToday) {
      return `url("/Ellipse 463.svg") no-repeat center 5px`;
    }
    if (props.selected) {
      return `url("/selectedDay.svg") no-repeat center 0px`;
    }
    return "transparent";
  }};
  background-size: ${(props) => {
    if (props.isToday) {
      return "40px";
    }
    if (props.selected) {
      return "52px";
    }
    return "auto";
  }};
`;

// Month data with events
const monthData = [
  // Week 1 (June 28 - July 4)
  { date: 28, isOtherMonth: true, events: [] },
  { date: 29, isOtherMonth: true, events: [] },
  { date: 30, isOtherMonth: true, events: [] },
  { date: 1, events: [{ color: "#FFCA08" }, { color: "#FF6B6B" }] },
  { date: 2, events: [] },
  { date: 3, events: [] },
  { date: 4, events: [{ color: "#FFCA08" }] },
  // Week 2 (July 5 - July 11)
  { date: 5, events: [] },
  { date: 6, events: [{ color: "#A259FF" }] },
  { date: 7, events: [] },
  { date: 8, events: [] },
  { date: 9, events: [] },
  { date: 10, events: [] },
  { date: 11, events: [] },
  // Week 3 (July 12 - July 18)
  { date: 12, events: [] },
  { date: 13, events: [] },
  { date: 14, events: [] },
  { date: 15, events: [] },
  { date: 16, events: [] },
  { date: 17, events: [] },
  { date: 18, events: [] },
  // Week 4 (July 19 - July 25)
  { date: 19, events: [{ color: "#A259FF" }, { color: "#FF6B6B" }] },
  { date: 20, events: [] },
  { date: 21, events: [], selected: true },
  { date: 22, events: [{ color: "#FF6B6B" }] },
  {
    date: 23,
    events: [{ color: "#FF6B6B" }, { color: "#FFCA08" }, { color: "#A259FF" }],
  },
  { date: 24, events: [] },
  { date: 25, events: [] },
  // Week 5 (July 26 - August 1)
  { date: 26, events: [] },
  { date: 27, events: [] },
  { date: 28, events: [{ color: "#A259FF" }, { color: "#FFCA08" }] },
  { date: 29, events: [] },
  { date: 30, events: [] },
  { date: 31, events: [] },
  { date: 1, isOtherMonth: true, events: [] },
  // Week 6 (August 2 - August 8)
  { date: 2, isOtherMonth: true, events: [] },
  { date: 3, isOtherMonth: true, events: [] },
  { date: 4, isOtherMonth: true, events: [] },
  { date: 5, isOtherMonth: true, events: [] },
  { date: 6, isOtherMonth: true, events: [] },
  { date: 7, isOtherMonth: true, events: [] },
  { date: 8, isOtherMonth: true, events: [] },
];

const Calendar = () => {
  const navigate = useNavigate();
  const [selectedDay, setSelectedDay] = useState(23);
  const [currentMonth, setCurrentMonth] = useState(7);
  const [currentYear, setCurrentYear] = useState(2025);
  // const [isExpanded, setIsExpanded] = useState(false);

  // 오늘 날짜 계산
  const today = new Date();
  const todayDate = today.getDate();
  const todayMonth = today.getMonth() + 1; // getMonth()는 0부터 시작
  const todayYear = today.getFullYear();

  const weekDays = [
    { day: "일", color: "#FF2E3F" },
    { day: "월", color: "#8b6852" },
    { day: "화", color: "#8b6852" },
    { day: "수", color: "#8b6852" },
    { day: "목", color: "#8b6852" },
    { day: "금", color: "#8b6852" },
    { day: "토", color: "#FFCA08" },
  ];

  const handleDayClick = (date: number) => {
    setSelectedDay(date);
  };

  const handlePreviousMonth = () => {
    // TODO 캘린더 날짜도 변경되도록 수정
    if (currentMonth === 1) {
      setCurrentMonth(12);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 12) {
      setCurrentMonth(1);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  return (
    <CalendarContainer>
      {/* Month Navigation */}
      <MonthNav>
        <IconButton
          src="/Vector 3.svg"
          alt="Previous"
          onClick={handlePreviousMonth}
        />
        <MonthTitle>
          {currentYear}년 {currentMonth}월
        </MonthTitle>
        <IconButton src="/Vector 2.svg" alt="Next" onClick={handleNextMonth} />
      </MonthNav>
      {/* Calendar View */}
      <MonthContainer>
        <WeekDays>
          {weekDays.map((day, index) => (
            <WeekDay key={index} color={day.color}>
              {day.day}
            </WeekDay>
          ))}
        </WeekDays>
        <MonthGrid>
          {monthData.map((dayData, index) => (
            <MonthDayCell
              key={index}
              selected={!dayData.isOtherMonth && dayData.date === selectedDay}
              isOtherMonth={dayData.isOtherMonth}
              isToday={
                !dayData.isOtherMonth &&
                dayData.date === todayDate &&
                currentMonth === todayMonth &&
                currentYear === todayYear
              }
              isLastRow={index >= 35} // 마지막 줄 (6번째 주)의 셀들
              isLastInRow={(index + 1) % 7 === 0} // 7의 배수 번째 셀 (각 줄의 마지막)
              onClick={() =>
                !dayData.isOtherMonth && handleDayClick(dayData.date)
              }
            >
              <DayCellText>{dayData.date}</DayCellText>
            </MonthDayCell>
          ))}
        </MonthGrid>
      </MonthContainer>
    </CalendarContainer>
  );
};

export default Calendar;
