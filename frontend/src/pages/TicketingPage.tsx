import styled from "styled-components";
import React, { useState, useEffect } from "react";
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
  height: 49px;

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
      return "49px";
    }
    return "auto";
  }};
`;

// Schedule Section
const ScheduleSection = styled.div`
  background: #fffcf5;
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

const ScheduleList = styled.div`
  display: flex;
  flex-direction: column;
`;

const ScheduleItem = styled.div`
  display: flex;
  align-items: center;
  background: #fef7cf;
  height: 78px;
  cursor: pointer;
  border-bottom: 1px solid #8b6852;
  padding: 0 16px;
  gap: 12px;
`;

const PosterImage = styled.img`
  width: 44px;
  height: 59px;
  border-radius: 4px;
  object-fit: cover;
  flex-shrink: 0;
`;

const TimeColumn = styled.div`
  display: flex;
  align-items: center;
  font-weight: 700;
  font-size: 25px;
  color: #8b6852;
  min-width: 60px;
`;

const EventDetails = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
`;

const EventTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #8b6852;
  line-height: 1.3;
`;

const HeartIcon = styled.img`
  width: 20px;
  height: 20px;
  cursor: pointer;
  flex-shrink: 0;
`;

// Sample data based on the image
const sampleSchedules = [
  {
    id: 1,
    time: "11:00",
    title: "4차 - [뮤지컬] 멤피스",
    subtitle: "",
    poster: "/gatsby-poster.jpg",
    isLiked: true,
    isPreferred: true,
    roundNum: 1,
  },
  {
    id: 2,
    time: "14:00",
    title: "2차 - [연극] 우리 노래방...",
    subtitle: "",
    poster: "/gatsby-poster.jpg",
    isLiked: true,
    isPreferred: false,
    roundNum: 1,
  },
];

// 동적으로 월 데이터를 생성하는 함수
const generateMonthData = (year: number, month: number) => {
  const firstDay = new Date(year, month - 1, 1);
  const lastDay = new Date(year, month, 0);
  const startDate = new Date(firstDay);
  startDate.setDate(startDate.getDate() - firstDay.getDay());

  const monthData = [];

  for (let i = 0; i < 42; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);

    const isOtherMonth = currentDate.getMonth() !== month - 1;
    const date = currentDate.getDate();

    // 샘플 이벤트 데이터 (실제로는 API에서 가져와야 함)
    const events = [];
    if (!isOtherMonth) {
      if (date % 3 === 0) events.push({ color: "#FFCA08" });
      if (date % 5 === 0) events.push({ color: "#FF6B6B" });
      if (date % 7 === 0) events.push({ color: "#A259FF" });
    }

    monthData.push({
      date,
      isOtherMonth,
      events,
    });
  }

  return monthData;
};

const TicketingPage = () => {
  const navigate = useNavigate();

  // 오늘 날짜 계산
  const today = new Date();
  const todayDate = today.getDate();
  const todayMonth = today.getMonth() + 1; // getMonth()는 0부터 시작
  const todayYear = today.getFullYear();

  const [selectedDate, setSelectedDate] = useState(
    new Date(todayYear, todayMonth - 1, todayDate)
  );
  const [currentMonth, setCurrentMonth] = useState(todayMonth);
  const [currentYear, setCurrentYear] = useState(todayYear);
  const [schedules, setSchedules] = useState(sampleSchedules);
  const [loading, setLoading] = useState(false);
  const [monthData, setMonthData] = useState(() =>
    generateMonthData(todayYear, todayMonth)
  );
  const [viewMode, setViewMode] = useState<"month" | "week">("month");
  const [currentWeekStart, setCurrentWeekStart] = useState(() => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - dayOfWeek);
    return weekStart;
  });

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
    const newSelectedDate = new Date(currentYear, currentMonth - 1, date);
    setSelectedDate(newSelectedDate);
    fetchScheduleData(currentYear, currentMonth, date);
  };

  const handlePrevious = () => {
    if (viewMode === "month") {
      let newMonth = currentMonth - 1;
      let newYear = currentYear;

      if (newMonth === 0) {
        newMonth = 12;
        newYear = currentYear - 1;
      }

      setCurrentMonth(newMonth);
      setCurrentYear(newYear);
      setMonthData(generateMonthData(newYear, newMonth));
    } else {
      // 주별 뷰에서 이전 주로 이동
      const newWeekStart = new Date(currentWeekStart);
      newWeekStart.setDate(currentWeekStart.getDate() - 7);
      setCurrentWeekStart(newWeekStart);
    }
  };

  const handleNext = () => {
    if (viewMode === "month") {
      let newMonth = currentMonth + 1;
      let newYear = currentYear;

      if (newMonth === 13) {
        newMonth = 1;
        newYear = currentYear + 1;
      }

      setCurrentMonth(newMonth);
      setCurrentYear(newYear);
      setMonthData(generateMonthData(newYear, newMonth));
    } else {
      // 주별 뷰에서 다음 주로 이동
      const newWeekStart = new Date(currentWeekStart);
      newWeekStart.setDate(currentWeekStart.getDate() + 7);
      setCurrentWeekStart(newWeekStart);
    }
  };

  const handleScheduleItemClick = (schedule: any) => {
    navigate("/ticketing/" + schedule.id);
  };

  const handleHeartClick = async (schedule: any, e: React.MouseEvent) => {
    e.stopPropagation(); // 부모 요소의 클릭 이벤트 방지

    // TODO 선호 공연 이벤트
  };

  // TODO API에서 스케줄 데이터를 가져오는 함수
  const fetchScheduleData = async (
    year: number,
    month: number,
    day: number
  ) => {
    setLoading(true);
    try {
      //TODO API 연동
      console.log("fetchScheduleData", year, month, day);
      const data = sampleSchedules;
      setSchedules(data);
    } catch (error) {
      console.error("Error fetching schedule data:", error);
      // 에러 발생 시 기본 데이터 사용
      setSchedules(sampleSchedules);
    } finally {
      setLoading(false);
    }
  };

  // 페이지 첫 로딩 시 오늘 날짜의 스케줄 데이터를 가져옴
  useEffect(() => {
    fetchScheduleData(
      selectedDate.getFullYear(),
      selectedDate.getMonth() + 1,
      selectedDate.getDate()
    );
  }, [selectedDate]);

  // 월이 변경될 때마다 달력 데이터 업데이트
  useEffect(() => {
    setMonthData(generateMonthData(currentYear, currentMonth));
  }, [currentYear, currentMonth]);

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
          onClick={handlePrevious}
        />
        <MonthTitle>
          {viewMode === "month"
            ? `${currentYear}년 ${currentMonth}월`
            : `${currentWeekStart.getFullYear()}년 ${
                currentWeekStart.getMonth() + 1
              }월 ${currentWeekStart.getDate()}일 ~ ${
                new Date(
                  currentWeekStart.getTime() + 6 * 24 * 60 * 60 * 1000
                ).getMonth() + 1
              }월 ${new Date(
                currentWeekStart.getTime() + 6 * 24 * 60 * 60 * 1000
              ).getDate()}일`}
        </MonthTitle>
        <IconButton src="/Vector 2.svg" alt="Next" onClick={handleNext} />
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
              selected={
                !dayData.isOtherMonth &&
                currentMonth === selectedDate.getMonth() + 1 &&
                currentYear === selectedDate.getFullYear() &&
                dayData.date === selectedDate.getDate()
              }
              isOtherMonth={dayData.isOtherMonth}
              isToday={
                !dayData.isOtherMonth &&
                dayData.date === todayDate &&
                currentMonth === todayMonth &&
                currentYear === todayYear
              }
              onClick={() =>
                !dayData.isOtherMonth && handleDayClick(dayData.date)
              }
            >
              <DayCellText>{dayData.date}</DayCellText>
            </MonthDayCell>
          ))}
        </MonthGrid>
      </MonthContainer>

      {/* Schedule Section */}
      <ScheduleSection>
        <ScheduleHeader>
          <ScheduleTitle>
            {selectedDate.getMonth() + 1}/{selectedDate.getDate()}(
            {weekDays[selectedDate.getDay()].day})
          </ScheduleTitle>
        </ScheduleHeader>

        <ScheduleList>
          {loading ? (
            <div
              style={{ padding: "20px", textAlign: "center", color: "#8b6852" }}
            >
              로딩 중...
            </div>
          ) : (
            schedules.map((schedule) => (
              <ScheduleItem
                key={schedule.id}
                onClick={() => handleScheduleItemClick(schedule)}
              >
                <PosterImage src={schedule.poster} alt={schedule.title} />
                <TimeColumn>{schedule.time}</TimeColumn>
                <EventDetails>
                  <EventTitle>{schedule.title}</EventTitle>
                </EventDetails>
                <HeartIcon
                  src={
                    schedule.isPreferred
                      ? "/heart-menu2.svg"
                      : "/heart-menu.svg"
                  }
                  alt="Like"
                  onClick={(e) => handleHeartClick(schedule, e)}
                />
              </ScheduleItem>
            ))
          )}
        </ScheduleList>
      </ScheduleSection>
    </PageContainer>
  );
};

export default TicketingPage;
