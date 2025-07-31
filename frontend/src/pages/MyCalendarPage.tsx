import styled from "styled-components";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageContainer from "../components/Layout/PageContainer";
import { useSwipeable } from "react-swipeable";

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

const CalendarIcon = styled.img`
  width: 28px;
  height: 28px;
  cursor: pointer;
`;

const IconButton = styled.img`
  width: 16px;
  height: 16px;
  cursor: pointer;
`;

// Week View
const WeekContainer = styled.div`
  background: #ffffff;
`;

const WeekDays = styled.div`
  display: flex;
  justify-content: space-between;

  width: 100%;
  border-bottom: 1px solid #8b6852;
`;

const WeekDay = styled.div<{ color?: string }>`
  width: 100%;
  text-align: center;
  font-size: 16px;
  font-weight: bold;
  color: ${(props) => props.color || "#8b6852"};
`;

const WeekRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

const DayCellText = styled.div`
  width: 100%;
  height: 49px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const DayCell = styled.div<{
  selected?: boolean;
  hasEvents?: boolean;
  isOtherMonth?: boolean;
  isLastInRow?: boolean;
  isToday?: boolean;
}>`
  width: 100%;
  height: 60px;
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
  border-right: ${(props) =>
    props.isLastInRow ? "none" : "1px solid #8b6852"};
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
  height: 60px;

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
  border-bottom: ${(props) => (props.isLastRow ? "none" : "1px solid #8b6852")};
  border-right: ${(props) =>
    props.isLastInRow ? "none" : "1px solid #8b6852"};
`;

const EventWrap = styled.div`
  display: flex;
  flex-flow: row wrap;
  flex-direction: row;
  justify-content: flex-start;
  width: 100%;
  margin-bottom: 1px;
`;

const MonthEventIndicator = styled.div<{ color: string }>`
  height: 10px;
  background: ${(props) => props.color};
  border-radius: 1px;
`;

// Schedule Section
const ScheduleSection = styled.div`
  background: #fffdf7;
  flex: 1;
`;

const ScheduleHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  height: 40px;
  border-top: 1px solid #8b6852;
  border-bottom: 1px solid #8b6852;
`;

const ScheduleTitle = styled.div`
  font-size: 20px;
  font-weight: 600;
  color: #8b6852;
`;

const AddButton = styled.img`
  width: 22px;
  height: 22px;
  cursor: pointer;
`;

const ScheduleList = styled.div`
  display: flex;
  flex-direction: column;
`;

const ScheduleItem = styled.div`
  display: flex;
  align-items: flex-start;
  background: #fffaec;
  height: 78px;
  border-bottom: 1px solid #8b6852;
  cursor: pointer;
`;

const TimeColumn = styled.div`
  display: flex;
  align-items: center;
  width: 25%;
  height: 100%;
  text-align: center;
  font-weight: 700;
  justify-content: center;
  font-size: 25px;
  color: #8b6852;
  position: relative;

  }
`;

const EventDetails = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
  width: 60%;
  gap: 4px;
  padding: 0 10px 0 20px;
  border-left: 1px dashed #8b6852;
`;

const EventTitle = styled.div`
  font-size: 15px;
  font-weight: 600;
  color: #8b6852;
  line-height: 1.4;
`;

const EventSubtitle = styled.div`
  font-size: 12px;
  font-weight: 500;
  color: #8b6852;
  line-height: 1.3;
`;

const ActionButtonWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 15%;
  padding-right: 10px;
`;

const ActionButton = styled.img`
  width: 62px;
  height: 40px;
  cursor: pointer;
`;

// Sample data based on the image
const sampleSchedules = [
  {
    id: 1,
    time: "11:00",
    title: "[뮤지컬] 멤피스 - 4차",
    subtitle: "",
    action: "티켓팅",
    actionColor: "#FF6B6B",
  },
  {
    id: 2,
    time: "18:30",
    title: "큰일레슨 저녁 식사",
    subtitle: "장소: 프레퍼스 혜화",
    action: "",
    actionColor: "",
  },
  {
    id: 3,
    time: "19:30",
    title: "[뮤지컬] 위키드 내한 공...",
    subtitle: "코트니 몬스마, 세리든 아담스, ...",
    action: "양도",
    actionColor: "#8B8B8B",
  },
  {
    id: 4,
    time: "20:00",
    title: "[뮤지컬] 와일드 그레이",
    subtitle: "주민진, 김리헌, 박준형",
    action: "관람",
    actionColor: "#A259FF",
  },
];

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

const MyCalendarPage = () => {
  const navigate = useNavigate();
  const [selectedDay, setSelectedDay] = useState(23);
  const [currentMonth, setCurrentMonth] = useState(7);
  const [currentYear, setCurrentYear] = useState(2025);
  const [isExpanded, setIsExpanded] = useState(false);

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

  // const weekDates = [20, 21, 22, 23, 24, 25, 26];

  const weekDates = [
    { date: 20, events: [] },
    { date: 21, events: [], selected: true },
    { date: 22, events: [{ color: "#FF6B6B" }] },
    {
      date: 23,
      events: [
        { color: "#FF6B6B" },
        { color: "#FFCA08" },
        { color: "#A259FF" },
      ],
    },
    { date: 24, events: [] },
    { date: 25, events: [] },
    { date: 26, events: [] },
  ];

  const handleCalendarIconClick = () => {
    setIsExpanded(!isExpanded);
  };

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

  const handleScheduleItemClick = (schedule: any) => {
    if (schedule.action === "티켓팅") {
      navigate("/ticketing/" + schedule.id);
    } else if (schedule.action === "양도") {
      navigate("/viewing/" + schedule.id);
    } else if (schedule.action === "관람") {
      navigate("/viewing/" + schedule.id);
    } else {
      // 개인일정조회
      navigate("/schedule-form/" + schedule.id);
    }
  };

  return (
    <PageContainer
      userName="OOO님"
      hasNotification={false}
      onNotificationClick={() => navigate("/notifications")}
      onInfoManagementClick={() => navigate("/info-edit")}
      onFavoriteWorksClick={() => navigate("/favorite-works")}
    >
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
        <CalendarIcon
          src="/calendar_icon.svg"
          alt="Calendar"
          onClick={handleCalendarIconClick}
        />
      </MonthNav>

      {/* Calendar View */}
      {!isExpanded ? (
        // Week View
        <WeekContainer>
          <WeekDays>
            {weekDays.map((day, index) => (
              <WeekDay key={index} color={day.color}>
                {day.day}
              </WeekDay>
            ))}
          </WeekDays>
          <WeekRow>
            {weekDates.map((dayData, index) => (
              <DayCell
                key={index}
                selected={dayData.date === selectedDay}
                isToday={
                  dayData.date === todayDate &&
                  currentMonth === todayMonth &&
                  currentYear === todayYear
                }
                isLastInRow={index === 6} // 7번째 셀 (마지막)
                onClick={() => handleDayClick(dayData.date)}
              >
                <DayCellText>{dayData.date}</DayCellText>
                <EventWrap>
                  {dayData.events.map((event, eventIndex) => (
                    <MonthEventIndicator
                      key={eventIndex}
                      color={event.color}
                      style={{
                        width: `${100 / dayData.events.length}%`,
                      }}
                    />
                  ))}
                </EventWrap>
              </DayCell>
            ))}
          </WeekRow>
        </WeekContainer>
      ) : (
        // Month View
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
                <EventWrap>
                  {dayData.events.map((event, eventIndex) => (
                    <MonthEventIndicator
                      key={eventIndex}
                      color={event.color}
                      style={{
                        width: `${100 / dayData.events.length}%`,
                      }}
                    />
                  ))}
                </EventWrap>
              </MonthDayCell>
            ))}
          </MonthGrid>
        </MonthContainer>
      )}

      {/* Schedule Section */}
      <ScheduleSection>
        <ScheduleHeader>
          <ScheduleTitle>
            {currentMonth}/{selectedDay}(수)
          </ScheduleTitle>
          <AddButton src="/plus_icon.svg" alt="Add" />
          <AddButton
            src="/plus_icon.svg"
            alt="Add"
            onClick={() => navigate("/schedule-form")}
          />
        </ScheduleHeader>

        <ScheduleList>
          {sampleSchedules.map((schedule) => (
            <ScheduleItem
              key={schedule.id}
              onClick={() => handleScheduleItemClick(schedule)}
            >
              <TimeColumn>{schedule.time}</TimeColumn>
              <EventDetails>
                <EventTitle>{schedule.title}</EventTitle>
                {schedule.subtitle && (
                  <EventSubtitle>{schedule.subtitle}</EventSubtitle>
                )}
              </EventDetails>
              {schedule.action && (
                <ActionButtonWrapper>
                  <ActionButton
                    src={
                      schedule.action === "티켓팅"
                        ? "/MyCal_Tag1.svg"
                        : schedule.action === "관람"
                        ? "/MyCal_Tag2.svg"
                        : "/MyCal_Tag3.svg"
                    }
                    alt={schedule.action}
                  />
                </ActionButtonWrapper>
              )}
            </ScheduleItem>
          ))}
        </ScheduleList>
      </ScheduleSection>
    </PageContainer>
  );
};

export default MyCalendarPage;
